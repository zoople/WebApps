# Spectrum Deck

Android card deck for playing the Wavelength board game with your own spectrum cards. Landscape only.

- Card lists (Gay, Adults only, Classic, plus any you make): tick or untick single cards or whole lists, star favourites, hide, edit, move or delete cards.
- Play: shows one two-sided card at a time. Tap the screen for **Next** (card played) or **Skip**, then **Next card** (it goes to the back of the deck) or **Delete card** (hidden; restore it from Hidden).
- Everything is saved on the phone.

The app is a WebView around `app/src/main/assets/index.html`; the starter cards are in `assets/cards.js`.

## Build

Needs the Android SDK (platform 35, build-tools 35) and Gradle 8.9+.

    echo "sdk.dir=/path/to/android-sdk" > local.properties
    gradle assembleRelease

Release signing reads `keystore.properties` (not in git). Use the same keystore for every build so updates install over the old app without wiping its saved cards.
