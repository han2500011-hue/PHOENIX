# PHOENIX

Offline-first educational application. The project is being upgraded from its original browser demo into an installable Android application.

## Current development branch
`phoenix-app-foundation`

## Android build
The repository includes a Capacitor configuration and a GitHub Actions workflow that can produce a debug APK. After pushing the branch, open **Actions → Build PHOENIX Android APK**, wait for the workflow to finish, then download the `PHOENIX-Android-debug` artifact.

## Important status
The APK pipeline is a build foundation, not a finished release. The current learning screens still need the complete course/material workflow, file import, topic-based exercises, answer checking, durable local database/storage, backup/restore, and device testing. A debug APK is for testing; a signed release APK is required for a polished distribution.

## Offline behavior
The service worker caches the application shell for browser/PWA use. Native Android packaging is prepared with Capacitor. Offline course data and imported files must be implemented in app-managed local storage before claiming full offline readiness.
