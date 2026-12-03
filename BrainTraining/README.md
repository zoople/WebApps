# Brain Training

Six short brain games in one app, with a daily goal that ticks your Obsidian habit.

- **Triple Memory**, **Lights Out**, **Twisted Time**: the three original games.
- **Random Maths**: random + − × ÷, with your own number ranges (⚙ on its start screen).
- **Countdown**: random start (101–999) and step (1–20). Type the new number after each subtraction.
- **Twisted Time** has an hour-marks setting on its start screen: a "12" number, or 12 strokes with no numbers (long stroke = 12, double stroke = 3).
- **Dual N-Back**: a square lights up in a position and colour; tap when either matches N steps back (N = 2–5).
- Finish **2 modules a day** (changeable in ⚙) and the app ticks `brain training` in today's daily note, then opens it in Obsidian.

Live web version: `https://zoople.github.io/WebApps/BrainTraining/` (everything except the Obsidian part).
APK: `https://zoople.github.io/WebApps/BrainTraining/brain-training.apk`

## What counts as "finished"

| Module | Counts when |
|---|---|
| Triple Memory | all 6 trios matched |
| Lights Out | board cleared |
| Twisted Time | 3 correct before running out of lives |
| Random Maths | whole set answered (default 10) |
| Countdown | run ends with 10+ correct (or you reach the bottom) |
| Dual N-Back | session score 70%+ (average of position and colour; tapping nothing scores 50%) |

## Obsidian setup (Android APK)

1. Install `brain-training.apk` (allow "install unknown apps" for your browser/files app).
2. Open ⚙ → **Choose vault folder** → pick the vault's top folder → **Use this folder** → Allow.
3. Check the **Vault name** (as Obsidian shows it) and **Daily notes folder** (blank = auto-find).
4. Tap **Tick today now** to test, then **Open today's note**.

How the tick works:

- Today's note = a `.md` file whose name contains today's date, found in the folder you set, Obsidian's own daily-notes folder, or anywhere in the vault.
- Any checkbox line containing the words `brain training` (any case or punctuation) is ticked and gets `✅ date`.
- No such line: `- [x] Brain training ✅ date` is added at the end.
- No note yet: nothing is created. Open today's note once in Obsidian, then tap **Tick today now**.
- A private copy of the note is saved in the app before each edit.
- The vault must be somewhere Android lets apps pick (e.g. `Documents/`), not `Android/data/…`.

## Build the APK

```
export ANDROID_HOME=/path/to/android-sdk   # platforms;android-34, build-tools;34.0.0
cd BrainTraining/android && gradle assembleRelease
cp app/build/outputs/apk/release/app-release.apk ../brain-training.apk
```

The web files are copied into the APK on every build. Signed with `brain-training.keystore` (a personal sideload
key, password `braintraining`) so each new APK installs over the last one.

## Files

- `index.html`: menu, daily goal, settings, Obsidian flow.
- `modules/*.html`: one file per game; each posts a `complete` message to the menu when finished.
- `android/`: WebView wrapper + bridge (`MainActivity.java`).
- `sw.js`, `brain-training.webmanifest`, `icons/`: offline + install support.
