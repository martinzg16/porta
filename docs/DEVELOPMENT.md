# Development

## Structure

```text
Source/main.swift        Model, capture, categories, interface and tests
Resources/Info.plist      macOS bundle metadata
build.sh                 Local build and signing
Porta.app/               Generated output; excluded from Git
```

Requirements: macOS 14 or later, Intel or Apple Silicon, and the Xcode command line tools. The build uses Swift in language mode 5 and the AppKit, ApplicationServices, CryptoKit and Carbon frameworks.

```sh
zsh build.sh
```

The script copies Info.plist, compiles the ARM64 and Intel executables, merges them with lipo and applies an ad hoc signature. It does not produce a notarized distribution. `SWIFT_MODULECACHE_PATH` changes where the compiler cache lives.

## Tests

```sh
# Classification and model compatibility only; no clipboard access:
Porta.app/Contents/MacOS/Porta --category-self-test

# Adds tests on a uniquely named pasteboard:
Porta.app/Contents/MacOS/Porta --self-test

# Real shortcut registration; quit the normal Porta instance first:
Porta.app/Contents/MacOS/Porta --shortcut-self-test
```

Tests use synthetic examples. The full test leaves the general clipboard untouched and checks text, images, file references, persistence, deduplication, exclusions and maximum size. It needs a macOS session that allows AppKit and pasteboard services.

The shortcut test registers and releases Command + Option + V. It can fail if another app or Porta instance already holds the combination. On its own it doesn't test keyboard interaction or compatibility with Wispr.

## Manual check

1. Copy several texts and open the picker with Command + Option + V.
2. Search, switch filters and correct a category.
3. Copy the same content again and check the override is kept.
4. Quit and reopen Porta to check persistence.
5. Paste into a target app with Accessibility granted.
6. Try Command + V and a real dictation with Wispr.
7. Pause and resume; check the shortcut is released and registered again.

## Local updates

Building doesn't replace the running process: quit Porta from its menu and open the new app. Ad hoc signing may require renewing Accessibility after rebuilding. Opening the history must keep working without that permission.

Don't add histories, local diagnostics or screenshots containing real data to the repository. For bug reports, use synthetic examples and describe reproducible steps.

## Distribution

```sh
zsh scripts/package.sh
zsh scripts/verify-package.sh dist/Porta-1.4-universal-beta.dmg
```

Produces a DMG with Porta, an Applications shortcut and a SHA-256.
The verifier copies the app out of the DMG, validates its signature and runs
the tests on that copy. It doesn't use the history or the general clipboard.

GitHub Actions builds a single DMG on macOS 14 and tests that same file
on macOS 14 ARM, 15 Intel and 26 ARM. A `v1.4-beta.1` tag publishes a prerelease
only when every check passes. Other pushes only run tests.
Before creating a new tag, update the version, build number and release notes.

### Signing and notarization

Never commit certificates, passwords or keys. Set up a Developer ID
Application certificate in the keychain and credentials with
`xcrun notarytool store-credentials`. Then:

```sh
SIGNING_IDENTITY="Developer ID Application: NAME (TEAMID)" \
NOTARY_PROFILE="porta-notary" zsh scripts/package.sh
```

The signed variant requires an accepted notarization, staples the ticket and checks
Gatekeeper before creating the DMG without the beta suffix. This path needs a
real certificate and is not validated by the ad hoc beta tests.
Reference: https://developer.apple.com/documentation/security/notarizing-macos-software-before-distribution

### Manual validation before recommending general use

On a clean Mac, download from GitHub with Safari, install into Applications
and check Gatekeeper, welcome, capture, search, copy without permission,
paste with permission, restart, update and shortcut conflicts.
Test at least TextEdit, Finder, a browser and your usual target apps.
CI doesn't grant Accessibility or verify cross-app paste.

## Encryption and Keychain tests

`Source/EncryptedHistory.swift` handles AES-GCM, the Keychain key and migration. `Source/EncryptionTests.swift` holds tests with in-memory keys and temporary folders. `--keychain-self-test` creates and deletes an entry with a random service `local.martin.porta.test.UUID` and recovers it from another process; it never reads Porta's real key. It runs during packaging and when verifying the DMG.

Manually test the first Keychain authorisation and updating across different signatures. Automated tests can't guarantee macOS won't prompt the user. The legacy file is only removed after the migration is verified.
