# সিতেশ দাশ ডায়েরি — Android Studio Export & Release Guide

This `/android` folder is a complete Kotlin + Jetpack Compose + Material 3 + Room + DataStore offline Android project configured for **APK** and **signed Google Play AAB** export.

## 1. Open in Android Studio
1. Open **Android Studio** (Ladybug / Meerkat or newer with JDK 17).
2. Choose **File -> Open** and select the `android/` directory.
3. Let Gradle sync automatically.

## 2. Replace Sample Lyrics with Authorized Lyrics
All placeholder songs are clearly marked (`"isSamplePlaceholder": true`).
To add Sitesh Das's authorized lyrics and full biography:
- Edit `android/app/src/main/assets/sitesh_das_diary.json` (and `src/data/diaryData.json` for the web preview).
- Set `"isSamplePlaceholder": false` for each authorized song.
- Increment `version = 2` (or reinstall during development) if you already ran the app on a test device so Room reloads the updated asset.

## 3. Generate Debug APK
```bash
./gradlew assembleDebug
```
Output: `app/build/outputs/apk/debug/app-debug.apk`

## 4. Generate Signed Release APK & Signed AAB (Google Play)
1. Create a release keystore (once) in Android Studio (**Build -> Generate Signed App Bundle / APK**) or via `keytool`:
   ```bash
   keytool -genkey -v -keystore release-keystore.jks -keyalg RSA -keysize 2048 -validity 10000 -alias siteshdas_release
   ```
2. Copy `keystore.properties.example` to `keystore.properties` in `android/` and enter your keystore path, alias, and passwords. Never commit `keystore.properties` or `.jks` files.
3. Build the signed release APK:
   ```bash
   ./gradlew assembleRelease
   ```
   Output: `app/build/outputs/apk/release/app-release.apk`
4. Build the signed Android App Bundle (`.aab`) for Google Play Console:
   ```bash
   ./gradlew bundleRelease
   ```
   Output: `app/build/outputs/bundle/release/app-release.aab`

## Offline Verification
- `AndroidManifest.xml` declares **no `INTERNET` permission**.
- All categories, songs, lyrics, and lyricist profile are bundled locally in `assets/sitesh_das_diary.json` and seeded into local Room SQLite (`sitesh_das_diary.db`).
- Favorites persist in Room; Light/Dark mode and Bengali font size persist in Jetpack DataStore.
