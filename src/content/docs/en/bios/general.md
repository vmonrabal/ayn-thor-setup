---
title: What BIOS files are and how to check them
description: The basics, and how to verify a BIOS file.
---

The BIOS is the program that starts the original console. Some emulators imitate it and others need a copy of the real one. On modern consoles, people talk about **firmware** and **keys**.

:::caution[Where they come from]
These files are protected by copyright. You must extract them from your own consoles. This guide does not include them or say where to download them.
:::

## Three ways to install them

| Method | Emulators |
|---|---|
| You choose a folder in the settings | RetroArch, DuckStation, NetherSX2, WatermelonDS, Flycast |
| You install them from a menu | Eden, Vita3K |
| They go in the app's data folder | Cemu, Dolphin |

## Check that a file is correct

A correct name does not guarantee correct contents. The **MD5** is a fingerprint of the file: if it matches the one in the table, it is the same version.

On Windows, open PowerShell in the folder and type:

```powershell
Get-FileHash .\scph5502.bin -Algorithm MD5
```

On Linux or macOS:

```bash
md5sum scph5502.bin   # Linux
md5 scph5502.bin      # macOS
```

Upper or lower case makes no difference. A mismatch does not always mean the file is bad: it may be another revision of the same console.

## Common mistakes

- Names must match in **upper and lower case**.
- Check that Windows is not hiding a double extension, such as `scph5502.bin.bin`.
- Arcade BIOS files stay as `.zip`, **without unzipping them**.
