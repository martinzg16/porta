# Porta security

To report a problem, use **Report a vulnerability** in this repository's
Security tab. Don't post histories, passwords or personal data in Issues.

## Scope and limits

Porta is a local macOS app with clipboard access. It has no server, telemetry,
login, remote updater or third-party runtime dependencies. Accessibility is
only needed to simulate paste.

- Since 1.4, history is encrypted with AES-256-GCM and a Keychain key, with
  0700/0600 permissions. The encrypted file needs the key to be recovered;
  memory, the active clipboard, malware with access to the process and old
  plain-text copies are outside this protection. See
  [privacy and migration](docs/PRIVACY.md).
- Secret-content markers depend on the source app. There's no guarantee that
  every copied password or token is excluded.
- The beta uses ad hoc signing with hardened runtime, without Developer ID or
  notarization. It is not an Apple verification of the publisher's identity.
- The website has a CSP in the HTML and loads no third-party resources. GitHub
  Pages doesn't allow setting headers such as frame-ancestors or
  Permissions-Policy here. A meta CSP gives no protection against framing.
- Access to the repository and the GitHub account remains part of distribution
  security. 2FA/passkeys are recommended; the owner's private authentication
  setup has not been audited.

## Review of 26 October 2026

Swift code, scripts, workflows, landing page code, HTTP headers, GitHub alert
settings and secret patterns in the Git history were reviewed. This is a code
and configuration review, not an independent audit or a guarantee that no
vulnerabilities exist.

Changes in 1.3.1 beta:

- Fixed the diagnostics creating the data folder before private permissions
  were applied; pre-existing permissions are also corrected.
- Loading rejects symbolic/non-regular paths and files over 64 MiB, and keeps
  at most 100 items, 12 MiB per item and 32 MiB of data.
- Atomic writes inside a private folder with 0600 permissions.
- Hardened runtime in the beta, with no entitlement exceptions.
- Web scripts and styles kept outside the HTML; CSP without unsafe-inline and
  with no external connections, objects, forms or base URL. no-referrer policy.
- Actions pinned to SHA and checkout without persisted credentials. Weekly
  Dependabot, and security alerts/fixes enabled.

Regression tests use only synthetic data and temporary folders: permissions,
symbolic links, atomic replacement, oversized/corrupt history and item limits,
plus the functional tests. CI verifies the DMG on macOS 14 ARM, 15 Intel and
26 ARM.

Open priorities: Developer ID signing/notarization; manual validation of
Keychain continuity across ad hoc updates, and of permissions and paste with
hardened runtime on a clean Mac. Clearing history doesn't guarantee physical
erasure from SSDs, snapshots or backups.

## Encryption in 1.4

AES-256-GCM, authenticated header, random nonce per save and key in the login Keychain. Migration is verified before the original is deleted; key, authentication or write failures block later saves. Synthetic tests cover interrupted migration, conflicts, lost key, tampering, restart and recovering a test key from another process. Keychain ACLs are not relaxed and no shared-access entitlements are added.
