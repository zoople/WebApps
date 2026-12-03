package com.zoople.braintraining;

import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.List;
import java.util.Locale;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/** Pure text logic (no Android classes) so it can be unit-run on a laptop. */
final class NoteLogic {
    private NoteLogic() { }

    /** Lower-case letters and digits only: "Brain-Training!" -> "braintraining". */
    static String norm(String s) {
        return s.toLowerCase(Locale.ROOT).replaceAll("[^a-z0-9]", "");
    }

    private static final Pattern BOX = Pattern.compile("\\[([ xX/\\-])\\]");

    /**
     * Ticks the first open checkbox on any line that contains the habit words (ignoring case, spaces and punctuation).
     * Returns {status, text, found}: status is ticked / already / added, found is "1" when a matching task line existed.
     */
    static String[] tickText(String text, String habit, String date) {
        String key = norm(habit);
        if (key.isEmpty()) key = "braintraining";
        String[] lines = text.split("\n", -1);
        boolean alreadyDone = false;
        for (int i = 0; i < lines.length; i++) {
            String raw = lines[i];
            boolean cr = raw.endsWith("\r");
            String line = cr ? raw.substring(0, raw.length() - 1) : raw;
            if (!norm(line).contains(key)) continue;
            Matcher m = BOX.matcher(line);
            if (!m.find()) continue;
            String st = m.group(1);
            if (st.equals("x") || st.equals("X")) { alreadyDone = true; continue; }
            String done = line.substring(0, m.start(1)) + "x" + line.substring(m.end(1));
            if (!done.contains("✅")) done += " ✅ " + date;
            lines[i] = done + (cr ? "\r" : "");
            return new String[]{"ticked", String.join("\n", lines), "1"};
        }
        if (alreadyDone) return new String[]{"already", text, "1"};
        String label = habit.trim().isEmpty() ? "Brain training"
                : Character.toUpperCase(habit.trim().charAt(0)) + habit.trim().substring(1);
        String sep = text.isEmpty() || text.endsWith("\n") ? "" : "\n";
        return new String[]{"added", text + sep + "- [x] " + label + " ✅ " + date + "\n", "0"};
    }

    private static String ordinal(int d) {
        if (d % 100 >= 11 && d % 100 <= 13) return d + "th";
        switch (d % 10) { case 1: return d + "st"; case 2: return d + "nd"; case 3: return d + "rd"; default: return d + "th"; }
    }

    private static String fmt(String pattern, Calendar c) {
        SimpleDateFormat f = new SimpleDateFormat(pattern, Locale.ENGLISH);
        f.setTimeZone(c.getTimeZone());
        return f.format(c.getTime());
    }

    /** Converts an Obsidian (moment.js) date format such as "YYYY-MM-DD (ddd Do MMM)" to text for that day. */
    static String momentFormat(String f, Calendar c) {
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < f.length(); ) {
            char ch = f.charAt(i);
            if (ch == '[') {
                int e = f.indexOf(']', i);
                if (e < 0) e = f.length() - 1;
                out.append(f, i + 1, e);
                i = e + 1;
                continue;
            }
            int n = 1;
            while (i + n < f.length() && f.charAt(i + n) == ch) n++;
            String run = f.substring(i, i + n);
            if (ch == 'D' && n == 1 && i + 1 < f.length() && f.charAt(i + 1) == 'o') {
                out.append(ordinal(c.get(Calendar.DAY_OF_MONTH))); i += 2; continue;
            }
            switch (ch) {
                case 'Y': out.append(n >= 4 ? fmt("yyyy", c) : fmt("yy", c)); break;
                case 'M': out.append(fmt(n >= 4 ? "MMMM" : n == 3 ? "MMM" : n == 2 ? "MM" : "M", c)); break;
                case 'D': out.append(n >= 2 ? fmt("dd", c) : fmt("d", c)); break;
                case 'd': out.append(fmt(n >= 4 ? "EEEE" : n == 3 ? "EEE" : "EEE", c)); break;
                default: out.append(run);
            }
            i += n;
        }
        return out.toString();
    }

    /** All the ways today's date may appear in a note's file name. */
    static List<String> dateVariants(String date, String momentFmt) {
        List<String> v = new ArrayList<>();
        Calendar c = Calendar.getInstance();
        try {
            String[] p = date.split("-");
            c.clear();
            c.set(Integer.parseInt(p[0]), Integer.parseInt(p[1]) - 1, Integer.parseInt(p[2]));
        } catch (Exception e) { v.add(date); return v; }
        if (momentFmt != null && !momentFmt.trim().isEmpty()) v.add(momentFormat(momentFmt.trim(), c));
        for (String f : new String[]{"yyyy-MM-dd", "yyyyMMdd", "yyyy_MM_dd", "yyyy.MM.dd", "yyyy-M-d", "dd-MM-yyyy", "dd.MM.yyyy",
                "dd_MM_yyyy", "ddMMyyyy", "MM-dd-yyyy", "d MMM yyyy", "d MMMM yyyy", "dd MMM yyyy", "dd MMMM yyyy",
                "MMM d, yyyy", "MMMM d, yyyy", "MMM d yyyy", "MMMM d yyyy"}) {
            String s = fmt(f, c);
            if (!v.contains(s)) v.add(s);
        }
        return v;
    }

    /** True if the file name holds one of the date strings, not as part of a longer number (3 Dec vs 13 Dec). */
    static boolean nameHasDate(String name, List<String> variants) {
        String n = name.toLowerCase(Locale.ROOT);
        for (String var : variants) {
            String t = var.toLowerCase(Locale.ROOT);
            if (t.isEmpty()) continue;
            for (int at = n.indexOf(t); at >= 0; at = n.indexOf(t, at + 1)) {
                boolean before = at > 0 && Character.isDigit(n.charAt(at - 1));
                int e = at + t.length();
                boolean after = e < n.length() && Character.isDigit(n.charAt(e));
                if (!before && !after) return true;
            }
        }
        return false;
    }
}
