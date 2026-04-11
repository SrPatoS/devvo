# Build Local Script for Devvo App
# This script replicates the GitHub Actions workflow locally

$STAGE = "Production"
Write-Host "--- Starting Local Android Build ($STAGE) ---" -ForegroundColor Cyan

# 1. Install dependencies if needed
# Write-Host "Checking dependencies..." -ForegroundColor Yellow
# npm install

# 2. Expo Prebuild
Write-Host "Running Expo Prebuild..." -ForegroundColor Yellow
npx expo prebuild --platform android --no-install

# 3. Ensure native folders and config files are correct
if (Test-Path "google-services.json") {
    Write-Host "Copying google-services.json to android/app..." -ForegroundColor Yellow
    Copy-Item "google-services.json" "android/app/google-services.json" -Force
}

# 4. Run Gradle Build
Write-Host "Starting Gradle Build (APK)..." -ForegroundColor Yellow
cd android

# If you have the environment variables set, you can use them. 
# Otherwise, this will attempt a release build.
# Note: Ensure you have ANDROID_HOME and JAVA_HOME set in your system.

./gradlew assembleRelease

if ($LASTEXITCODE -eq 0) {
    Write-Host "--- Build Success! ---" -ForegroundColor Green
    $OUT_PATH = "app/build/outputs/apk/release/"
    Write-Host "Your APK is located at: android/$OUT_PATH" -ForegroundColor Cyan
    # Open folder
    explorer.exe "app\build\outputs\apk\release\"
} else {
    Write-Host "--- Build Failed! Check the logs above. ---" -ForegroundColor Red
}

cd ..
