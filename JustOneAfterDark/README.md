# After Dark: extra words for Just One

Adults-only and gay-themed words for Just One, as a phone app. Works fully offline.

- **Adults only** (150 words): cheeky, boozy, bedroom-adjacent.
- **Gay & queer** (185 words): pop culture, Pride, drag, lesbian and bi life, cruising, apps, destinations.
- **My words**: add your own inside jokes. Tick or untick any of them.
- **Rude ones** switch (about 1 in 10 words are starred as vulgar): turn off for a cheekier-only game.
- **Play the game**: pass-the-phone Just One. Guesser looks away, others type one-word clues, matching or
  too-close clues are struck out (tap to override), guesser guesses out loud. 13 cards by default.
- **Draw cards for the board**: a card of 5 numbered words for your real box. Tap a word to swap it.

Live web version: `https://zoople.github.io/WebApps/JustOneAfterDark/`
APK: `https://zoople.github.io/WebApps/JustOneAfterDark/after-dark.apk`

## Editing the words

The two decks are the `DECKS` object near the top of `index.html`. Words are separated by `|`;
a trailing `*` marks a vulgar word (hidden when "Include the rude ones" is off).

## Build the APK

```
export ANDROID_HOME=/path/to/android-sdk   # platforms;android-34, build-tools;34.0.0
cd JustOneAfterDark/android && gradle assembleRelease
cp app/build/outputs/apk/release/app-release.apk ../after-dark.apk
```

The web files are copied into the APK on every build. Bump `VERSION` in `index.html`, `versionCode`/`versionName`
in `android/app/build.gradle` and the cache name in `sw.js` together. Signed with `after-dark.keystore`
(a personal sideload key, password `afterdark`) so each new APK installs over the last one.
