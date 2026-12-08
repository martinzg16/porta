**[Download Porta-1.4-universal-beta.dmg](https://github.com/martinzg16/porta/releases/download/v1.4-beta.1/Porta-1.4-universal-beta.dmg)** · [Visual guide](https://martinzg16.github.io/porta/#instalar)

Intel or Apple Silicon Mac, macOS 14 or later. Open the DMG and drag Porta into Applications. Quit the previous version before replacing it.

### Encrypted history

- AES-256-GCM for the whole history, including titles, categories, text, and image and file representations. Every save uses a fresh nonce.
- Random 256-bit key in the macOS Keychain, with no server and no Porta-specific password.
- Automatic migration: encrypts, reads back, authenticates and compares before removing the old file.
- If the key is missing, Keychain access is denied or the file can't be decrypted, Porta stops capturing and never saves data in clear text or overwrites the file with an empty history.
- If two instances of the new version run, only one can open the history.

**macOS may ask for permission to access the Keychain key**, especially when switching versions of this locally signed beta. Unlock the Keychain and use "Reintentar historial cifrado" (Retry encrypted history) from the menu. If that doesn't solve it, keep the files and the Keychain; don't delete or replace the key. There is no recovery without the key. Moving the history to another Mac is not guaranteed. Avoid going back to older versions: they may save unencrypted data again.

Encryption protects the file at rest, not data in memory or the active clipboard. It doesn't remove old copies in backups or snapshots and doesn't turn Porta into a password manager.

**Beta not notarized by Apple.** After trying to open it, if you trust the official download, you may need System Settings → Privacy & Security → Open Anyway. Don't disable your Mac's protections. Accessibility remains optional, only for automatic paste.

Tests: encryption/decryption, unique nonce per save, tampering, wrong or lost key, interrupted migration, conflicts with an old history, write failure, instance exclusion, and a temporary Keychain key recovered from another process. No personal histories or credentials are used. Authorisation after updating an ad hoc signature and cross-app pasting also need manual validation in each environment.
