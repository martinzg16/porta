# Porta

**Copy it. Keep it.**

Your Mac's clipboard remembers exactly one thing. Porta remembers the rest.

Porta is a fast, private clipboard history for macOS. Everything you copy (text, images, files) is one shortcut away, searchable and neatly sorted, while ⌘V keeps working exactly the way it always has. Local-first, encrypted at rest, no account, no cloud.

![Porta: copy, recall, keep going. Command + Option + V opens your history; Command + V pastes as usual.](docs/cover.svg)

**[Download Porta for Mac — free beta 1.4](https://github.com/martinzg16/porta/releases/download/v1.4-beta.1/Porta-1.4-universal-beta.dmg)** · [Website and visual guide](https://martinzg16.github.io/porta/) · [Design decisions](docs/DECISIONS.md)

## Why Porta

- **Never lose a copy again.** Grab something you copied a minute ago, even after copying three other things since.
- **One shortcut, zero habits broken.** ⌘⌥V opens your history; ⌘V still pastes instantly. Dictation tools like Wispr Flow keep working untouched.
- **Find it in a keystroke.** Search, move with ↑/↓, paste with Enter.
- **Sorted for you.** Clips are filed into **Personal info**, **Work** and **Other** by on-device rules, and you can override any category by hand.
- **Private by design.** No account, no server, no telemetry. Your history is encrypted with **AES-256-GCM**, and the key stays in your macOS Keychain.
- **Native and tiny.** Swift + AppKit, no third-party dependencies, a universal app for Apple Silicon and Intel.

## The story

I wanted to get back something I had copied a moment ago, even after copying something else: an address, a reply for a client, a snippet I was about to reuse. A one-item clipboard wasn't enough.

I built Porta with Codex and shaped it around my own daily use. The first version opened a picker on **⌘V**. Handy for choosing from history, but it got in the way of a tool I use constantly: **Wispr** dictation.

That friction changed the design. **⌘V goes back to pasting directly, and ⌘⌥V opens the history.** Then came the next need: not having to scan every clip in one long list. So I added local categories and a way to correct them by hand.

## In my day-to-day

| Situation | What Porta gives me |
| --- | --- |
| I copy several things and need an earlier one | I pull it from history without going back to the source document. |
| I dictate with Wispr | Porta leaves normal paste alone, so dictated text lands without interruption. |
| I reuse addresses or ID numbers | The **Personal info** filter surfaces them. |
| I switch between project and client texts | The **Work** filter narrows down what I have to scan. |
| A category doesn't fit | I change it by hand; the choice sticks while the item stays in history. |

The impact I'm after is everyday: less going back, fewer repeated searches, fewer interruptions while writing. **I haven't measured the time saved yet**; this project exists to remove those small frictions from my own workflow.

## What it does today

- Lives in the macOS menu bar.
- Saves text, images and file references copied while it's running.
- Lets you search, pick with ↑/↓ and paste with Enter.
- Filters by **All**, **Personal info**, **Work** and **Other**.

Porta's interface is in Spanish for now: the filters read *Todos*, *Datos personales*, *Trabajo* and *Otros*.
- Classifies text with local rules, with manual overrides and a way back to automatic.
- Keeps history across sessions, and lets you pause or clear it.

Classification **does not use an AI model**. It detects Spanish ID patterns (DNI/NIE), addresses and work-related terms. Ambiguous clips go to Other; when it finds personal data inside a work text, Personal info wins. It doesn't validate ID documents or understand every context.

## Try it

### Download the app

**[Download Porta for Mac — beta 1.4](https://github.com/martinzg16/porta/releases/download/v1.4-beta.1/Porta-1.4-universal-beta.dmg)**

You can also browse [all releases](https://github.com/martinzg16/porta/releases). Download the `.dmg` from Assets (not "Source code").

1. Open the DMG and drag **Porta** into **Applications**.
2. Eject the disk and open Porta from Applications.
3. Look for the clipboard icon in the menu bar. Copy something and press **⌘⌥V**.

Requires **macOS 14 or later**, on **Intel or Apple Silicon**. No Xcode or Terminal needed. Not available for Windows or Linux.

**The beta is not notarized by Apple.** macOS may block the first launch. If you trust the download from the official repository, try to open it, then go to **System Settings → Privacy & Security → Open Anyway**, following [Apple's guide](https://support.apple.com/en-us/102445). Don't disable your Mac's general protections. On managed Macs this exception may be blocked.

[Visual install guide](https://martinzg16.github.io/porta/#instalar).

### Build from source

For development only: you need the Xcode command line tools. The build produces a universal app (ARM64 and Intel).

```sh
# If you don't have Apple's developer tools:
xcode-select --install

git clone https://github.com/martinzg16/porta.git
cd porta
zsh build.sh
open Porta.app
```

1. Copy something with **⌘C**.
2. In the target app, press **⌘⌥V** (Command + Option + V).
3. Search or filter, select an item and press **Enter**.
4. To correct its classification, use the **Category** picker.

Opening the history doesn't need Accessibility. Without that permission, Enter copies the selected item: press Esc and ⌘V to paste it. To paste automatically into another app, enable **Porta** under **System Settings → Privacy & Security → Accessibility**.

| Key | Action |
| --- | --- |
| ⌘V | The target app's normal paste |
| ⌘⌥V | Open Porta's history |
| ↑ / ↓ | Pick an item |
| Enter | Paste the selection |
| Esc | Close the picker |

**The shortcut is global while Porta is running and not paused.** In Finder it replaces the combination used to move copied files. It isn't configurable yet.

## Privacy and limits

Porta runs locally: **no account, no server, and your clipboard is never sent to external services**. The repository holds code and synthetic examples, never my personal history.

History is stored in `~/Library/Application Support/Porta/history.porta`, **encrypted with AES-256-GCM**, with the key kept in the macOS Keychain. Migration from the old `history.json` is verified before the old file is removed. If the key is unavailable or decryption fails, Porta stops capturing and keeps the files. Don't delete the Keychain key: without it the history can't be recovered. Content marked as secret or transient by the source app is excluded, but not every app marks it: this is not a password manager.

- Up to **100 items**, **32 MiB in total** and **12 MiB per copy**.
- Checks for changes every **0.4 seconds**; faster copies may be missed.
- Files are stored as references; they must stay in their original location.
- Clearing history doesn't empty the current macOS clipboard.
- Category overrides are lost when the item leaves the history.
- The app doesn't set itself to launch at login.

More in [privacy and storage](docs/PRIVACY.md).

## What I learned building it

**Respecting habits matters as much as adding features.** Reusing ⌘V looked like a good idea until I tried it with dictation.

**Permissions are part of the experience.** I split registering the shortcut from the permission needed to simulate paste, so opening the history never depends on Accessibility.

**Automation needs a manual way out.** Rules can organise a lot of text, but the user must be able to correct them. An address can belong to a work context; the text alone doesn't always tell.

## Project status

A personal tool that keeps evolving, not an app distributed and notarized by Apple. Signing is local; rebuilding may make macOS ask you to renew the Accessibility permission. Pasting can depend on the target app's restrictions.

Automated tests cover classification, legacy history, category persistence, and recovery of text, images and file references. Compatibility with third-party apps also needs real use; there is no exhaustive compatibility matrix.

Possible next steps, **not implemented yet**: custom categories, a configurable shortcut, automatic updates, and signed, Apple-notarized distribution.

## For those who want to read the code

A native **Swift + AppKit** app with no third-party dependencies. [Source/main.swift](Source/main.swift) holds the model, history, classification rules and interface. The current scope fits in a small implementation that's easy to walk through.

- [Decisions and evolution](docs/DECISIONS.md)
- [Building, testing and structure](docs/DEVELOPMENT.md)
- [Privacy and storage](docs/PRIVACY.md)

A personal project by [@martinzg16](https://github.com/martinzg16), built iteratively with Codex.
