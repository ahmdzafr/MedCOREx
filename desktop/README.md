# MedCORE for macOS

A lightweight native Cocoa/WebKit app that bundles the MedCoreX study library and complete question bank. It requires macOS 13 or later and builds for the current Mac architecture.

## Build

With Apple's Command Line Tools installed:

```sh
python3 desktop/build.py
open desktop/build/MedCORE.app
```

The build copies only public study resources and the generated complete bank. It excludes credentials, user databases, canonical authoring files, and server administration code. The original website files are unchanged. The resulting app is locally ad-hoc signed, not notarized for distribution.

## Use

- **Offline Library:** All bundled study resources, question practice, and statistics. Progress is stored in the app's persistent WebKit browser storage on this Mac.
- **Online Site:** Connects to https://medcorex.pages.dev for normal login and account-based syncing. Requires internet access.
- Offline and online progress are separate. Rebuilding the app refreshes bundled content; the offline library does not automatically download updates.

A static server runs only while the app is open, bound to `127.0.0.1:18764`. It serves the bundled study content to WebKit. Other local processes can access that port while the app runs. If the port is occupied, the app reports an error; online mode remains available. Only one app instance should run at a time.

## Install

Copy `desktop/build/MedCORE.app` into `/Applications`. Replacing an existing installation should be done only after quitting it. Browser progress is stored outside the application bundle.
