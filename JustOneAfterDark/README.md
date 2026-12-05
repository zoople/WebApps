# After Dark: extra words for Just One

Adults-only and gay-themed words for Just One, as a phone app. Works fully offline.

- **Adults only** (114 words) and **Gay & queer** (122 words): every word was tested blind. A separate reader saw only
  three one-word clues and had to guess the word; anything they missed or called unfair or dull was cut.
- **Draw a card**: 5 numbered words for your real box. The guesser says 1-5. Hide the card to pass it round.
- **Hint icons** (switch on the front screen): a 💡 on each word shows three one-word clue ideas.
- **My words**: add your own (no hints for those). **Rude ones** switch: starred words are hidden when off.

Live web version: `https://zoople.github.io/WebApps/JustOneAfterDark/`
APK: `https://zoople.github.io/WebApps/JustOneAfterDark/after-dark.apk`

## Editing the words

The two decks are the `DECKS` object near the top of `index.html`. One word per line as `Word|hint1,hint2,hint3`;
a trailing `*` on the word marks it vulgar (hidden when "Include the rude ones" is off).

## Build the APK

```
export ANDROID_HOME=/path/to/android-sdk   # platforms;android-34, build-tools;34.0.0
cd JustOneAfterDark/android && gradle assembleRelease
cp app/build/outputs/apk/release/app-release.apk ../after-dark.apk
```

The web files are copied into the APK on every build. Bump `VERSION` in `index.html`, `versionCode`/`versionName`
in `android/app/build.gradle` and the cache name in `sw.js` together. Signed with `after-dark.keystore`
(a personal sideload key, password `afterdark`) so each new APK installs over the last one.
