#!/bin/bash
# Builds NameWheel.apk with no Gradle: aapt2 + javac + d8 + apksigner. Needs ANDROID_HOME (platform 34, build-tools 35.0.0) and a JDK.
set -eo pipefail
cd "$(dirname "$0")"
SDK=${ANDROID_HOME:-/opt/android-sdk}; BT=$SDK/build-tools/35.0.0; JAR=$SDK/platforms/android-34/android.jar
OUT=$(mktemp -d); trap 'rm -rf "$OUT"' EXIT
mkdir -p $OUT/assets $OUT/classes
cp ../name-wheel.html $OUT/assets/
$BT/aapt2 compile --dir res -o $OUT/res.zip
$BT/aapt2 link -o $OUT/base.apk -I $JAR --manifest AndroidManifest.xml -A $OUT/assets $OUT/res.zip --java $OUT/gen
javac -nowarn -source 8 -target 8 -bootclasspath $JAR:$BT/core-lambda-stubs.jar -d $OUT/classes $(find src $OUT/gen -name '*.java') 2>&1 | { grep -v "^Picked up\|warning" || true; }
$BT/d8 --lib $JAR --output $OUT $(find $OUT/classes -name '*.class') 2>&1 | grep -v "^Picked up" || true
(cd $OUT && zip -q -j base.apk classes.dex)
$BT/zipalign -f 4 $OUT/base.apk $OUT/aligned.apk
[ -f debug.keystore ] || keytool -genkeypair -keystore debug.keystore -storepass android -keypass android -alias key -keyalg RSA -keysize 2048 -validity 36500 -dname "CN=Name Wheel" 2>/dev/null
$BT/apksigner sign --ks debug.keystore --ks-pass pass:android --key-pass pass:android --out ../NameWheel.apk $OUT/aligned.apk
echo built ../NameWheel.apk
