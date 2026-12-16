---
title: Common problems
description: What to check when a game does not show up, does not start or has no picture.
---

## The game does not show up

- **The folder does not have the right name.** See the [table of names](/ayn-thor-setup/en/carpetas/#folder-names).
- **The format is not supported.** In ES-DE, look at the `systeminfo.txt` in the folder. For example, it does not show 3DS `.cia` files.
- **It is only missing in Cocoon.** It may not recognise the folder: [add it by hand](/ayn-thor-setup/en/cocoon/#add-folders-it-does-not-recognise).

## The game does not start

First, open it **directly from the emulator**.

- **It fails there too:** the BIOS is missing, the file is damaged or the format is not supported.
- **It works there:** the problem is in the frontend. Check which emulator it is set to use and whether that emulator is allowed to read the folder.

## Flycast says "Storage access failed"

It does not have access to that folder. Even if it can already read `Roms`, you need to [add each system separately](/ayn-thor-setup/en/bios/emuladores/#access-to-each-game-folder).

## Black screen when opening a game

**Wait a little.** On our console, MAME takes about half a minute to start, and Naomi almost a whole one.

If it does not start and you are using RetroArch, the **core** or the **BIOS** is almost always missing. Check that the core is installed and that **Settings → Directory → System/BIOS** points to your folder.

## A 3DS game does not open in Azahar

It is probably encrypted. The extension does not tell you: a `.3ds` file can be encrypted or decrypted.

## An arcade game does not work

- Your game must match the version of the emulator.
- Some depend on another `.zip`: the original game they are a version of, or a BIOS.
- Model 2 games often have missing files: the two we tried did not start with MAME - Current.
- Try the other emulator, FinalBurn Neo or MAME. Not every game works in both.

## PlayStation games do not open from ES-DE

See the [note about DuckStation](/ayn-thor-setup/en/es-de/#choose-the-emulator-for-each-system).

## A game with several discs is listed more than once or does not change disc

Put the discs in a subfolder and use a [`.m3u` file](/ayn-thor-setup/en/carpetas/#games-with-several-discs). If you moved or renamed the discs, update the paths.

## Covers do not show up

The name of the image must be **identical** to the name of the game, apart from the extension, and the image must be in `ES-DE/downloaded_media/<system>/covers`. If you rename the game, rename the image too.

If you have never downloaded them, follow the steps in [Download covers and videos](/ayn-thor-setup/en/imagenes/).

## The buttons do not respond in GameCube games

Dolphin may come with no buttons mapped. [Map them in its settings](/ayn-thor-setup/en/bios/emuladores/#map-the-buttons).

## The buttons do not respond in Wii U games

Cemu may come with no controller configured. [Set it up in its settings](/ayn-thor-setup/en/bios/emuladores/#set-up-the-controller-in-cemu).

## Switch games close at the start

The console's stock graphics driver may be the cause. On ours, every game we tried closed, and several now start with **Turnip**, a free alternative driver:

1. Download a Turnip package compatible with Adreno 740, the graphics chip of the AYN Thor with Snapdragon 8 Gen 2.
2. In Eden's settings, open the **GPU driver manager**.
3. Install the `.zip` file without unzipping it, and select it.

It only changes Eden, not the rest of the console, and you can go back to the original driver from the same menu. Some games may still close, for example if they run out of memory.

## Eden shows a key error

The keys are older than the firmware. They must be from the same version or later.
