# Slingshot Courier

One-thumb swinging delivery game. Open index.html in a browser.

•	Hold (or Space) to hook, release to fly
•	Esc pauses
•	Built with AI assistance (Claude)


## Android app

The Android app is the same `index.html`, wrapped with Capacitor. You need Node 24, Java 21 and the Android SDK.

    npm install
    npm run apk

The test app ends up in `android/app/build/outputs/apk/debug/`. Edit `index.html`, never the copies in `www/` or `android/`.
