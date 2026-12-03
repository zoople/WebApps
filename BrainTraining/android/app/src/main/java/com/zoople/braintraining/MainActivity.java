package com.zoople.braintraining;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.SharedPreferences;
import android.database.Cursor;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.DocumentsContract;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.Locale;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/** Full-screen WebView around the Brain Training web app, plus a small bridge to the Obsidian vault. */
public class MainActivity extends Activity {
    private static final int REQ_VAULT = 42;
    private WebView web;
    private SharedPreferences prefs;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        prefs = getSharedPreferences("bt", MODE_PRIVATE);
        web = new WebView(this);
        web.setBackgroundColor(0xFF0F0C29);
        setContentView(web);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        web.addJavascriptInterface(new Bridge(), "AndroidBT");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if ("file".equals(u.getScheme())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) { }
                return true;
            }
        });
        web.loadUrl("file:///android_asset/index.html");
        immersive();
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) immersive();
    }

    @SuppressWarnings("deprecation")
    private void immersive() {
        Window w = getWindow();
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = w.getInsetsController();
            if (c != null) {
                c.hide(WindowInsets.Type.systemBars());
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            w.getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                    | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                    | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                    | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        }
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        web.evaluateJavascript("(window.btBack?window.btBack():false)", v -> {
            if (!"true".equals(v)) finish();
        });
    }

    @Override
    protected void onPause() { super.onPause(); web.onPause(); }

    @Override
    protected void onResume() { super.onResume(); web.onResume(); }

    @Override
    @SuppressWarnings("deprecation")
    protected void onActivityResult(int req, int res, Intent data) {
        super.onActivityResult(req, res, data);
        if (req != REQ_VAULT || res != RESULT_OK || data == null || data.getData() == null) return;
        Uri u = data.getData();
        try {
            getContentResolver().takePersistableUriPermission(u,
                    Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION);
        } catch (Exception ignored) { }
        prefs.edit().putString("tree", u.toString()).apply();
        final String json = new Bridge().vaultInfo();
        web.post(() -> web.evaluateJavascript("window.onVaultPicked&&window.onVaultPicked(" + JSONObject.quote(json) + ")", null));
    }

    /* ---------------- SAF helpers ---------------- */

    private Uri tree() {
        String s = prefs.getString("tree", null);
        return s == null ? null : Uri.parse(s);
    }

    private static class Child { String id, name, mime; }

    private java.util.List<Child> children(Uri tree, String parentId) {
        java.util.List<Child> out = new java.util.ArrayList<>();
        Uri uri = DocumentsContract.buildChildDocumentsUriUsingTree(tree, parentId);
        try (Cursor c = getContentResolver().query(uri, new String[]{
                DocumentsContract.Document.COLUMN_DOCUMENT_ID,
                DocumentsContract.Document.COLUMN_DISPLAY_NAME,
                DocumentsContract.Document.COLUMN_MIME_TYPE}, null, null, null)) {
            while (c != null && c.moveToNext()) {
                Child ch = new Child();
                ch.id = c.getString(0); ch.name = c.getString(1); ch.mime = c.getString(2);
                out.add(ch);
            }
        }
        return out;
    }

    private String readAll(Uri doc) throws Exception {
        try (InputStream in = getContentResolver().openInputStream(doc);
             ByteArrayOutputStream bo = new ByteArrayOutputStream()) {
            byte[] buf = new byte[8192];
            int n;
            while ((n = in.read(buf)) > 0) bo.write(buf, 0, n);
            return new String(bo.toByteArray(), StandardCharsets.UTF_8);
        }
    }

    /** Pure text step: tick the first open task containing the habit text. Returns {status, text}. */
    static String[] tickText(String text, String habit, String date) {
        String key = habit.toLowerCase(Locale.ROOT);
        Pattern task = Pattern.compile("^(\\s*(?:[-*+]|\\d+[.)])\\s+\\[)([ xX/\\-])(\\]\\s.*)$");
        String[] lines = text.split("\n", -1);
        boolean alreadyDone = false;
        for (int i = 0; i < lines.length; i++) {
            String raw = lines[i];
            boolean cr = raw.endsWith("\r");
            String line = cr ? raw.substring(0, raw.length() - 1) : raw;
            Matcher m = task.matcher(line);
            if (!m.matches() || !line.toLowerCase(Locale.ROOT).contains(key)) continue;
            String st = m.group(2);
            if (st.equals("x") || st.equals("X")) { alreadyDone = true; continue; }
            String done = m.group(1) + "x" + m.group(3);
            if (!done.contains("✅")) done += " ✅ " + date;
            lines[i] = done + (cr ? "\r" : "");
            return new String[]{"ticked", String.join("\n", lines)};
        }
        if (alreadyDone) return new String[]{"already", text};
        String label = habit.isEmpty() ? "Brain training" : Character.toUpperCase(habit.charAt(0)) + habit.substring(1);
        String sep = text.isEmpty() || text.endsWith("\n") ? "" : "\n";
        return new String[]{"added", text + sep + "- [x] " + label + " ✅ " + date + "\n"};
    }

    /* ---------------- JS bridge ---------------- */

    public class Bridge {
        @JavascriptInterface
        public String vaultInfo() {
            JSONObject o = new JSONObject();
            try {
                Uri t = tree();
                boolean linked = false;
                String name = "";
                if (t != null) {
                    for (android.content.UriPermission p : getContentResolver().getPersistedUriPermissions())
                        if (p.getUri().equals(t) && p.isWritePermission()) linked = true;
                    String id = DocumentsContract.getTreeDocumentId(t);
                    try (Cursor c = getContentResolver().query(DocumentsContract.buildDocumentUriUsingTree(t, id),
                            new String[]{DocumentsContract.Document.COLUMN_DISPLAY_NAME}, null, null, null)) {
                        if (c != null && c.moveToFirst()) name = c.getString(0);
                    } catch (Exception ignored) { }
                    if (name == null || name.isEmpty()) {
                        name = id.substring(Math.max(id.lastIndexOf('/'), id.lastIndexOf(':')) + 1);
                    }
                }
                o.put("linked", linked);
                o.put("name", name);
            } catch (Exception ignored) { }
            return o.toString();
        }

        @JavascriptInterface
        public void pickVault() {
            runOnUiThread(() -> {
                Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT_TREE);
                i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION
                        | Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION | Intent.FLAG_GRANT_PREFIX_URI_PERMISSION);
                startActivityForResult(i, REQ_VAULT);
            });
        }

        /** Finds today's daily note and ticks the habit. Returns JSON {status, file}. */
        @JavascriptInterface
        public String tickHabit(String folder, String habit, String date) {
            JSONObject out = new JSONObject();
            try {
                Uri t = tree();
                if (t == null) return out.put("status", "no_vault").toString();
                String id = DocumentsContract.getTreeDocumentId(t);
                for (String seg : folder.split("/")) {
                    if (seg.trim().isEmpty()) continue;
                    String next = null;
                    for (Child c : children(t, id))
                        if (c.name.equalsIgnoreCase(seg.trim()) && DocumentsContract.Document.MIME_TYPE_DIR.equals(c.mime)) next = c.id;
                    if (next == null) return out.put("status", "no_folder").toString();
                    id = next;
                }
                Child best = null;
                for (Child c : children(t, id)) {
                    if (DocumentsContract.Document.MIME_TYPE_DIR.equals(c.mime)) continue;
                    if (!c.name.toLowerCase(Locale.ROOT).endsWith(".md") || !c.name.startsWith(date)) continue;
                    if (best == null || c.name.length() < best.name.length()) best = c;
                }
                if (best == null) return out.put("status", "no_note").toString();
                Uri doc = DocumentsContract.buildDocumentUriUsingTree(t, best.id);
                String text = readAll(doc);
                // keep a private copy before touching the note
                try {
                    File dir = new File(getFilesDir(), "backup");
                    dir.mkdirs();
                    try (FileOutputStream fo = new FileOutputStream(new File(dir, date + ".md"))) {
                        fo.write(text.getBytes(StandardCharsets.UTF_8));
                    }
                } catch (Exception ignored) { }
                String[] r = tickText(text, habit.trim(), date);
                if (!r[0].equals("already")) {
                    byte[] bytes = r[1].getBytes(StandardCharsets.UTF_8);
                    try (OutputStream os = getContentResolver().openOutputStream(doc, "wt")) {
                        os.write(bytes);
                        os.flush();
                    }
                }
                out.put("status", r[0]);
                out.put("file", best.name);
            } catch (Exception e) {
                try { out.put("status", "error"); out.put("detail", String.valueOf(e)); } catch (Exception ignored) { }
            }
            return out.toString();
        }

        @JavascriptInterface
        public boolean openObsidian(String vaultName, String file) {
            try {
                String uri = "obsidian://open?vault=" + Uri.encode(vaultName)
                        + (file == null || file.isEmpty() ? "" : "&file=" + Uri.encode(file));
                Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse(uri));
                i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                if (i.resolveActivity(getPackageManager()) == null) return false;
                startActivity(i);
                return true;
            } catch (ActivityNotFoundException e) {
                return false;
            }
        }

        @JavascriptInterface
        public void openUrl(String url) {
            try {
                Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse(url));
                i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(i);
            } catch (Exception ignored) { }
        }
    }
}
