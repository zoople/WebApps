# Name Wheel

Spin-the-wheel name picker that can be shown on a TV. https://zoople.github.io/WebApps/NameWheel/name-wheel.html

- `name-wheel.html` is both the controller and (with `?tv`) the TV screen.
- TV link: Google Cast (custom receiver, app ID in Settings or `DEFAULT_APP_ID`) or the Presentation API (desktop Chrome).
- To register: cast.google.com/publish → Custom Receiver → URL `.../NameWheel/name-wheel.html?tv`.
- On release: bump `VERSION` in the HTML and the cache name in `sw.js`.
- Android app: `NameWheel.apk` (page bundled inside, no internet permission; sideload it). Casting is screen mirroring.
  Rebuild on every release: `ANDROID_HOME=<sdk> NameWheel/android/build.sh`, and bump the version in `android/AndroidManifest.xml`.
