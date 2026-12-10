# Drink Counter

UK-units drink tracker: big buttons for beer, wine, cocktail, spirit, non-alcoholic and water.

- Web app: `drink-counter.html` (works offline, installable)
- Android app: `DrinkCounter.apk` (WebView wrapper with the page bundled inside; sideload it)
- Rebuild the APK after any change to the page: `ANDROID_HOME=/opt/android-sdk DrinkCounter/android/build.sh`
  (needs JDK + Android platform 34 + build-tools 34.0.0). `android/debug.keystore` signs it, so updates install over old copies.
- Bump `VERSION` in the page on every release.
