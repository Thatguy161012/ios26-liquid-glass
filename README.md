# iOS 26 Liquid Glass Simulator (Android project)

This is a visual simulator, not Apple's iOS and not an iOS virtual machine. It does not run iPhone apps or control Android system settings.

## Build the APK using GitHub Actions (phone-friendly)

1. Create a GitHub repository and upload the contents of this folder (including the hidden `.github` folder).
2. Open the repository on GitHub.
3. Tap **Actions**. If asked, enable workflows.
4. Choose **Build Android APK** in the left sidebar.
5. Tap **Run workflow**, then **Run workflow** again.
6. Wait for the run to finish successfully.
7. Open the completed run and scroll to **Artifacts**.
8. Download `iOS26-Liquid-Glass-Simulator-debug-apk`.
9. Extract the ZIP and install `app-debug.apk` on your Galaxy A23.

If GitHub shows a workflow permission warning, open Settings > Actions > General and allow actions as appropriate for your repository.

## Build locally
Open this project in Android Studio with Java 17 and Android SDK Platform 35, then run `gradle assembleDebug`.

The app targets Android-compatible devices (minSdk 26), uses a local WebView and does not require root access.
