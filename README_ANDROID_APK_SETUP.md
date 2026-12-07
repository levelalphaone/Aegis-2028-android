# Aegis 2028 — Build Android APK via GitHub Actions (No Android Studio Needed)

## Step 1: Upload to GitHub (Private Repo)
1. Go to https://github.com -> **New Repository** -> name it `aegis-2028-android` -> choose **Private** -> click **Create repository**.
2. Unzip `aegis2028-android-apk-project.zip` on your computer.
3. Upload all files & folders (make sure `.github/workflows/build-apk.yml`, `package.json`, `capacitor.config.json`, and `www/` are included).

## Step 2: Download Your Compiled APK (~3 Minutes)
1. Open the **Actions** tab in your GitHub repository.
2. Click the running **Build Aegis 2028 Android APK** workflow (or click **Run workflow**).
3. Once it turns green, scroll to the bottom under **Artifacts** and download **`aegis-2028-debug-apk`**.
4. Unzip it to get `app-debug.apk`, transfer it to your Android phone, tap it, and allow **"Install unknown apps"** when prompted.

## Step 3: Enable Samsung Health -> Health Connect & Notifications
1. When you first open **Aegis 2028**, tap **Allow** for Notifications (schedules 15-minute advance reminders for Wake Up, Cooking, Workout, Dinner, and Nightly Journal).
2. On your phone, open **Samsung Health -> Settings -> Health Connect** and toggle ON **Steps, Active Calories, Weight, and Sleep** so your Galaxy Watch 4 syncs to Android Health Connect.
3. Inside **Aegis 2028**, tap **Ask Gemini -> Key Icon** and paste your free Google AI Studio Gemini API key to activate live Gemini responses and lab-report photo analysis.
