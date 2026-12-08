# Product and technical decisions

## 1. Recover content instead of searching for it again

The first need was a history reachable at paste time. Porta captures the public representations of the clipboard, keeps a bounded number of items and lets you search by text or type. It doesn't try to recover copies made before it was running.

## 2. Leave Command + V alone

The first picker intercepted Command + V. With Wispr, that interfered with how dictated text is inserted. The fix was to give the history its own shortcut, Command + Option + V, and leave normal paste to the target app.

The chosen shortcut has a known trade-off: it matches moving copied files in Finder. Pausing or quitting Porta frees the combination. Making it configurable is still pending.

## 3. Split opening from pasting

The original capture with `CGEvent.tapCreate` depended on Accessibility. After an update, the app stayed open but the shortcut was no longer registered.

The current implementation uses `RegisterEventHotKey` to open the picker. Accessibility is requested only to simulate Command + V when pasting into another app. That way the history can be browsed even without that permission.

## 4. Local, correctable categories

Personal info, Work and Other are added. Regular expressions detect patterns and words; they don't interpret meaning. It's a deliberately simple first version: transparent and with no external services.

`categoryOverride` is optional: older histories decode without a destructive migration. Without an override, the category is computed from the text. If the user changes it, the override is saved and kept when an item with the same identifier is captured again.

Identifiers are SHA-256 hashes of the content's representations. If two copies come in different formats, they may get different identifiers even when their visible text matches.

## 5. A small project with explicit limits

A single Swift file makes it easy to follow the whole flow. If the project grows, splitting storage, classification and presentation will be a natural next step. For now there is no sync, telemetry, accounts, external dependencies or AI model.

Since 1.4 the stored history is encrypted (see [privacy and storage](PRIVACY.md)). Encryption at rest still doesn't make Porta a secret store: size limits and exclusion markers narrow what's kept, but they don't turn Porta into a password manager.
