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
Write-Host "--- Signing Configuration ---" -ForegroundColor Cyan
$KEYSTORE_PATH = "../../@vinicius.aviz__rocket-code.jks"
$KEY_ALIAS = "rocket-code" # Altere se o alias for diferente

# Ask for passwords securely if not provided via env
$STORE_PASS = Read-Host "Digite a SENHA da Keystore" -AsSecureString
$KEY_PASS = Read-Host "Digite a SENHA da Chave (Alias)" -AsSecureString

# Convert SecureString to plain text for Gradle injection (local only)
$BSTR = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($STORE_PASS)
$PLAIN_STORE_PASS = [System.Runtime.InteropServices.Marshal]::PtrToStringAuto($BSTR)

$BSTR2 = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($KEY_PASS)
$PLAIN_KEY_PASS = [System.Runtime.InteropServices.Marshal]::PtrToStringAuto($BSTR2)

Write-Host "Starting Gradle Build (AAB - Production Bundle with Official Key)..." -ForegroundColor Yellow
cd android

# Exact same command as GitHub Actions for store-ready bundle with manual injection
./gradlew bundleRelease `
    "-PMYAPP_RELEASE_STORE_FILE=$KEYSTORE_PATH" `
    "-PMYAPP_RELEASE_STORE_PASSWORD=$PLAIN_STORE_PASS" `
    "-PMYAPP_RELEASE_KEY_ALIAS=$KEY_ALIAS" `
    "-PMYAPP_RELEASE_KEY_PASSWORD=$PLAIN_KEY_PASS"

if ($LASTEXITCODE -eq 0) {
    Write-Host "--- Build Success! ---" -ForegroundColor Green
    $OUT_PATH = "app\build\outputs\bundle\release\"
    Write-Host "Your AAB (Bundle) is located at: android\$OUT_PATH" -ForegroundColor Cyan
    # Open folder
    explorer.exe "app\build\outputs\bundle\release\"
} else {
    Write-Host "--- Build Failed! Verifique se as senhas estão corretas. ---" -ForegroundColor Red
}

cd ..
