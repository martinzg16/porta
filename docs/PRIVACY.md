# Privacy and storage

Porta has no networking, analytics or sync. It classifies locally.

## Encrypted history (since 1.4)

`~/Library/Application Support/Porta/history.porta` holds a non-secret version
header followed by the AES-256-GCM nonce, ciphertext and tag. The whole history
JSON is encrypted: text, images, file references, metadata, titles and
categories. Every save uses a fresh random nonce.

The random 256-bit key is stored as a generic password in the macOS login
Keychain, service `local.martin.porta.history-key.v1`, account `aes256`. It is
not stored in Porta's files, not sent to any server, and iCloud sync is not
enabled. The Keychain's per-app access controls are respected; access is not
granted to all apps. The Data Protection Keychain is not used, since it needs a
different signing setup: no ThisDeviceOnly protection or revocation on screen
lock is promised.

The key and the decrypted history stay in memory while Porta is open.
Encryption protects the stored file, not a compromised process, an unlocked
session, the system clipboard or data pasted into another app.

## Migration and failures

The old `history.json` is encrypted, flushed to disk, read back, authenticated
and compared before the old file is deleted. A failure keeps the existing data
and stops capture. If an interruption leaves both files, the old one is removed
only if the full contents match; if they diverge, Porta locks without merging or
discarding either.

No new key is generated if `history.porta` exists and its key is missing. There
is no fallback to plain text either. After unlocking/authorising the Keychain,
use "Reintentar historial cifrado" (Retry encrypted history). If the file is damaged or the key is lost, keep
the files and the Keychain; there is no recovery without the key.

Don't downgrade to an older version: it could create another unencrypted
history. Deleting the original file doesn't erase snapshots, backups or SSD
sectors. Moving only the file to another Mac is not guaranteed to recover the
history.

## Other data and permissions

The folder has 0700 permissions and the files 0600. `history.lock` coordinates
instances; `status.json` holds the PID, shortcut state, pause state and
Accessibility status, with no copied content. These permissions don't block
processes running as your user. Ad hoc signing may require re-authorising
Keychain access after an update.

Accessibility is optional, only for automatic paste. History holds up to
100 items, 32 MiB of data and 12 MiB per capture. Content flagged as secret or
transient by the source app is excluded, but not every app sets those flags:
Porta is not a password manager. Clearing history saves an encrypted empty
list; it doesn't delete the key, the active clipboard or backups. Physical
erasure is not guaranteed.
