# PHOENIX

PHOENIX is an offline-first educational application being developed for Android.

## Development branch

Active work is on `phoenix-app-foundation`. The `main` branch is not changed by this development workflow.

## Android test build

The GitHub Actions workflow **Build PHOENIX Android APK** creates a debug APK. Open **Actions**, select the latest successful run, and download the `PHOENIX-Android-debug` artifact. A debug APK is for testing only; it is not a signed production release.

## Current implementation

- Capacitor Android packaging and automated debug APK build.
- Local IndexedDB storage for lessons and test attempts.
- TXT, MD, and JSON lesson import.
- Questions with exact accepted-answer variants, scoring, and attempt history.
- Russian, English, and Turkmen interface strings.
- JSON backup and restore, with structure validation and a single transaction.
- Best-effort browser storage persistence request.

## Not yet complete

This is not yet the originally planned full PHOENIX release. PDF viewing/import, complete course/topic navigation, richer answer evaluation and mistake explanations, personalized revision recommendations, role-based teacher/student access, Windows packaging, and real-device persistence testing remain unfinished. The current answer checker compares normalized text with the answer and accepted variants; it does not understand meaning.

## Privacy and security

The repository is public, so its source code is visible. The proprietary notice in `LICENSE` reserves rights but cannot hide source code or prevent copying of publicly visible files. For stronger source confidentiality, the repository owner must change repository visibility to private in GitHub settings.

The current offline client has no secure user authentication or server-enforced admin roles. Do not store confidential student information in this development build. Never place secrets or signing keys in client code or Git history.

See [SECURITY.md](SECURITY.md) for vulnerability reporting guidance. Dependabot is configured for npm packages and GitHub Actions.

## License

The project is proprietary. See [LICENSE](LICENSE). Third-party dependencies retain their own licenses.
