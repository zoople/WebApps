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

    private static class Found { Child c; String path; }

    private boolean isDir(Child c) { return DocumentsContract.Document.MIME_TYPE_DIR.equals(c.mime); }

    private String descend(Uri t, String id, String folder) {
        for (String seg : folder.split("/")) {
            if (seg.trim().isEmpty()) continue;
            String next = null;
            for (Child c : children(t, id)) if (isDir(c) && c.name.equalsIgnoreCase(seg.trim())) next = c.id;
            if (next == null) return null;
            id = next;
        }
        return id;
    }

    /** Looks for a note for today in this folder, then in its sub-folders (up to depth levels). */
    private Found search(Uri t, String id, String path, java.util.List<String> variants, int depth, int[] budget) {
        if (budget[0]-- <= 0) return null;
        Found best = null;
        java.util.List<Child> kids = children(t, id);
        for (Child c : kids) {
            if (isDir(c) || !c.name.toLowerCase(Locale.ROOT).endsWith(".md")) continue;
            if (!NoteLogic.nameHasDate(c.name, variants)) continue;
            if (best == null || c.name.length() < best.c.name.length()) { best = new Found(); best.c = c; best.path = path; }
        }
        if (best != null || depth <= 0) return best;
        for (Child c : kids) {
            if (!isDir(c) || c.name.startsWith(".")) continue;
            Found f = search(t, c.id, path.isEmpty() ? c.name : path + "/" + c.name, variants, depth - 1, budget);
            if (f != null) return f;
        }
        return null;
    }

    /** Reads Obsidian's own daily-notes settings: {folder, format}. */
    private String[] dailyConfig(Uri t, String rootId) {
        try {
            String obs = descend(t, rootId, ".obsidian");
            if (obs == null) return new String[]{"", ""};
            for (Child c : children(t, obs)) {
                if (c.name.equals("daily-notes.json")) {
                    JSONObject j = new JSONObject(readAll(DocumentsContract.buildDocumentUriUsingTree(t, c.id)));
                    return new String[]{j.optString("folder", ""), j.optString("format", "")};
                }
            }
        } catch (Exception ignored) { }
        return new String[]{"", ""};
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

        /**
         * Finds today's daily note and ticks the habit. Returns JSON:
         * {status: ticked|already|added|no_note|no_vault|error, noteFound, taskFound, file, path}.
         */
        @JavascriptInterface
        public String tickHabit(String folder, String habit, String date) {
            JSONObject out = new JSONObject();
            try {
                out.put("noteFound", false);
                out.put("taskFound", false);
                Uri t = tree();
                if (t == null) return out.put("status", "no_vault").toString();
                String root = DocumentsContract.getTreeDocumentId(t);
                String[] cfg = dailyConfig(t, root);
                java.util.List<String> variants = NoteLogic.dateVariants(date, cfg[1]);
                // where to look: the folder typed in settings, Obsidian's own daily-notes folder, then the whole vault
                java.util.LinkedHashMap<String, String> starts = new java.util.LinkedHashMap<>();
                for (String f : new String[]{folder == null ? "" : folder, cfg[0]}) {
                    f = f.trim().replaceAll("^/+|/+$", "");
                    if (f.isEmpty() || starts.containsKey(f)) continue;
                    String id = descend(t, root, f);
                    if (id != null) starts.put(f, id);
                }
                starts.put("", root);
                Found best = null;
                for (java.util.Map.Entry<String, String> e : starts.entrySet()) {
                    best = search(t, e.getValue(), e.getKey(), variants, e.getKey().isEmpty() ? 6 : 3, new int[]{400});
                    if (best != null) break;
                }
                if (best == null) return out.put("status", "no_note").toString();
                out.put("noteFound", true);
                out.put("file", best.c.name);
                out.put("path", best.path);
                Uri doc = DocumentsContract.buildDocumentUriUsingTree(t, best.c.id);
                String text = readAll(doc);
                try { // keep a private copy before touching the note
                    File dir = new File(getFilesDir(), "backup");
                    dir.mkdirs();
                    try (FileOutputStream fo = new FileOutputStream(new File(dir, date + ".md"))) {
                        fo.write(text.getBytes(StandardCharsets.UTF_8));
                    }
                } catch (Exception ignored) { }
                String[] r = NoteLogic.tickText(text, habit.trim(), date);
                out.put("taskFound", "1".equals(r[2]));
                if (!r[0].equals("already")) {
                    byte[] bytes = r[1].getBytes(StandardCharsets.UTF_8);
                    try (OutputStream os = getContentResolver().openOutputStream(doc, "wt")) {
                        os.write(bytes);
                        os.flush();
                    }
                }
                out.put("status", r[0]);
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
