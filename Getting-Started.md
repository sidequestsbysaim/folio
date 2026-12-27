# Your first board

[← Folio for Mac](README.md)

## Install or update

1. Check **Apple menu → About This Mac** for an Apple silicon chip and macOS 14 or later. Intel Macs are unsupported.
2. If updating, [back up your boards](#back-up-your-boards), then quit Folio Native.
3. Download [Folio-4.0.0-arm64.zip](https://github.com/sidequestsbysaim/folio/releases/download/v4.0.0/Folio-4.0.0-arm64.zip) and verify it below.
4. Double-click the ZIP in Finder. Drag **Folio Native.app** to Applications, replacing the previous app if updating. Open it from Applications.
5. Check **Settings** for version 4.0.0. Open an existing board and check its images before retiring your backup.

The app is ad hoc signed and has no Apple notarization. If macOS blocks it, keep your security settings intact. Check the hash, then report any issue with the macOS version and warning text.

## Verify the download

Download [SHA256SUMS.txt](https://github.com/sidequestsbysaim/folio/releases/download/v4.0.0/SHA256SUMS.txt) alongside the ZIP. With both files in Downloads, open Terminal and run

```sh
cd ~/Downloads
shasum -a 256 -c SHA256SUMS.txt
```

Expect **Folio-4.0.0-arm64.zip** followed by **OK**. If the check fails, discard the download. The checksum checks file integrity. It cannot establish developer identity.

## Try a three-shot storyboard

1. Choose **New board**. Click the board name and enter a working title.
2. Add three headings for the opening, detail and closing shots. Drag a reference image from Finder under each heading.
3. Add a note for each shot and double-click to edit it. Use **Connect** to mark the sequence.
4. Shift-click the cards to select more than one. Use the inspector to align or group them.
5. Press **F** to fit the board. Press **⌘1** to go Home, then reopen the board to check your layout.

## Back up your boards

Open **Settings → Backup & restore → Create Backup…**. Choose a local destination outside your workspace and wait for verification. Keep a separate copy on another drive. Use the same settings page to configure automatic backups.

To test recovery, choose **Restore a Copy…**, select the backup and a separate destination, then **Open Restored Copy**. Check the boards and assets. A restored copy is independent of the original.

For older builds without this menu, wait for **Saved**, quit Folio, press **⇧⌘G** in Finder and enter `~/Library/Application Support/Folio Native/`. Copy the entire folder, including assets and SQLite sidecars. Leave the original in place.

If saving fails, keep the app open, preserve any unsaved text separately and check available disk space. Version history describes app updates. Board history is available from the board toolbar.

## Everyday shortcuts

| Action | Keys |
| --- | --- |
| Search the workspace from the canvas | ⌘F |
| Move between cards | [ or ] |
| Edit selection | Return |
| Pan | Space and drag |
| Fit the board | F |
| Toggle focus mode | ⇧⌘F |
| Open Settings | ⌘, |
| Import or export | ⇧⌘I or ⇧⌘E |

## Share a board safely

Use **⇧⌘E** for PNG, JPEG, PDF, Markdown, CSV, JSON or an editable Folio project. Text formats cover visible notes and checklists. A **.folio** project can contain hidden cards, linked boards and original files. Review the board list before sharing. Projects and backups are unencrypted. For a visual excerpt, right-click a frame and export its bounds.
