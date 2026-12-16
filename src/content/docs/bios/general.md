---
title: Qué son las BIOS y cómo comprobarlas
description: Conceptos básicos y cómo verificar un fichero de BIOS.
---

La BIOS es el programa que arranca la consola original. Algunos emuladores la imitan y otros necesitan una copia de la auténtica. En consolas modernas se habla de **firmware** y de **claves**.

:::caution[De dónde salen]
Estos ficheros tienen derechos de autor. Debes extraerlos de tus propias consolas. Esta guía no los incluye ni indica dónde descargarlos.
:::

## Tres formas de instalarlas

| Forma | Emuladores |
|---|---|
| Eliges una carpeta en los ajustes | RetroArch, DuckStation, NetherSX2, WatermelonDS, Flycast |
| Las instalas desde un menú | Eden, Vita3K |
| Van en la carpeta de datos de la app | Cemu, Dolphin |

## Comprobar que un fichero es correcto

Un nombre correcto no garantiza que el contenido lo sea. El **MD5** es una huella del fichero: si coincide con el de la tabla, es la misma versión.

En Windows, abre PowerShell en la carpeta y escribe:

```powershell
Get-FileHash .\scph5502.bin -Algorithm MD5
```

En Linux o macOS:

```bash
md5sum scph5502.bin   # Linux
md5 scph5502.bin      # macOS
```

Da igual que salga en mayúsculas o minúsculas. Que no coincida no siempre significa que esté mal: puede ser otra revisión de la misma consola.

## Detalles que suelen fallar

- Respeta **mayúsculas y minúsculas** en el nombre.
- Comprueba que Windows no esconda una extensión doble, como `scph5502.bin.bin`.
- Las BIOS arcade van en `.zip`, **sin descomprimir**.
