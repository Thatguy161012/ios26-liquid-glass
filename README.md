# iOS 26 Liquid Glass Simulator

A local visual simulator inspired by iOS 26. It is **not Apple's iOS**, does not run iPhone apps, and does not control Android system settings, calls, or messages. It runs as a normal Android app and requires no root.

## Build an APK with GitHub Actions from a phone

1. Extract this ZIP on your phone.
2. Open your GitHub repository and upload the **contents** of this folder to the repository root. Include the hidden `.github` folder and its `workflows/build-apk.yml` file.
3. Commit the upload to the `main` branch.
4. Open the repository's **Actions** tab. Select **Build Android APK** and tap **Run workflow**. A push to `main` also triggers a build.
5. When the run completes, open it and download the artifact named `iOS26-Liquid-Glass-Simulator-debug-apk`.
6. Extract the artifact ZIP and install `app-debug.apk`.

## Build configuration

- Android Gradle Plugin 8.7.3
- Gradle 8.9
- Java 17
- Compile SDK 35
- Minimum Android API 26
