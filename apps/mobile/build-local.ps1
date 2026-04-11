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
Write-Host "Starting Gradle Build (AAB - Production Bundle)..." -ForegroundColor Yellow
cd android

# Exact same command as GitHub Actions for store-ready bundle
./gradlew bundleRelease

if ($LASTEXITCODE -eq 0) {
    Write-Host "--- Build Success! ---" -ForegroundColor Green
    $OUT_PATH = "app\build\outputs\bundle\release\"
    Write-Host "Your AAB (Bundle) is located at: android\$OUT_PATH" -ForegroundColor Cyan
    # Open folder
    explorer.exe "app\build\outputs\bundle\release\"
} else {
    Write-Host "--- Build Failed! Check the logs above. ---" -ForegroundColor Red
}

cd ..
