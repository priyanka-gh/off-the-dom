# Device runs

One Expo app (Expo SDK 58, React Native 0.88.2) for every chapter's device run.
Copy a chapter's sample over App.tsx, then start it in Expo Go on a running
emulator or simulator:

    cp ../basics/view-and-text/native/BareText.tsx App.tsx
    npx expo start --android

Screenshots: adb exec-out screencap -p > shot.png
