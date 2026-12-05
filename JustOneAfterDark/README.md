# After Dark: extra words for Just One

Adults-only and gay-themed words for Just One, as a phone app. Works fully offline.

- **Card rule:** every card is a noun, a name or a verb (no adjectives, sayings or sentences).
- **Adults only** (135 words) and **Gay & queer** (165 words), each with 5 hints. Every word was tested blind: a
  separate reader saw only the five clues and got four guesses; words they couldn't get, or called unfair or dull, were cut.
- Hints are one word, or a title or name of up to 3 words (like King Kong for gorilla).
- **Draw a card**: 5 numbered words for your real box. The guesser says 1-5. Hide the card to pass it round.
- **Pick a word**: tap the word the guesser chose. It lights up and the others dim; tap again to undo. Picked words come up less often.
- **Your words first**: words you add yourself get 4x the chance, and every card has at least one until each has been picked.
- **Hint icons** (switch on the front screen): a 💡 on each word shows five clue ideas.
- **Edit cards**: every card listed A–Z; tap a card to change its word or hints (Reset restores the original), remove any you don't want (restore later), search, and add your own. Removals and edits are saved on the device and survive updates
  to any deck with optional hints. **Rude ones** switch: starred words are hidden when off.

Live web version: `https://zoople.github.io/WebApps/JustOneAfterDark/`
APK: `https://zoople.github.io/WebApps/JustOneAfterDark/after-dark.apk`

## Editing the words

The two decks are the `DECKS` object near the top of `index.html`. One word per line as `Word|hint1,hint2,hint3,hint4,hint5`;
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
