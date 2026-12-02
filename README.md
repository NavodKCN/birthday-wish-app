# Birthday Wish App (Expo SDK 58, no backend)

Create a birthday card, pick a style and colour, share it as image or text.

## Run locally
    npm install
    npx expo start
Open with Expo Go (must support SDK 58) or build a dev build.

## Change the package name
Edit `app.json` -> `android.package` (currently com.yourname.birthdaywish).
Use the same name when you add the Android app in Firebase.

## Auto-distribute on merge to main
`.github/workflows/distribute.yml` builds an APK and uploads it to Firebase App Distribution.
Add these GitHub secrets (Settings > Secrets and variables > Actions):
- FIREBASE_APP_ID            e.g. 1:123456789:android:abcdef
- FIREBASE_SERVICE_ACCOUNT   full contents of the service-account JSON key
Create a tester group named `testers` in Firebase App Distribution.
