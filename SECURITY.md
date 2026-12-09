# Security Policy

## Supported versions

Security fixes are currently intended for the active development branch:
`phoenix-app-foundation`. No production release has been declared yet.

## Reporting a vulnerability

Please do not publish exploitable details in a public issue. Use GitHub's
private vulnerability reporting / Security Advisories feature for this
repository if it is enabled. Otherwise, contact the repository owner through
their GitHub profile and request a private reporting channel.

Include the affected version or commit, the impact, and concise reproduction
steps. Do not include real student data, passwords, access tokens, or other
personal information.

## Security limitations

PHOENIX is currently a client-side offline application. Content stored on a
device is not protected by server-side accounts or role-based access control.
Do not store confidential student records in this development build.

A public repository exposes its source code. A client-side APK can also be
inspected or reverse engineered. Do not embed API keys, passwords, signing
keys, or other secrets in the application or repository.
