---
title: Problemas frecuentes
description: Qué mirar cuando un juego no aparece, no arranca o sale sin imagen.
---

## El juego no aparece

- **La carpeta no tiene el nombre correcto.** Consulta la [tabla de nombres](/ayn-thor-setup/carpetas/#nombres-de-las-carpetas).
- **El formato no está admitido.** En ES-DE, mira el `systeminfo.txt` de la carpeta. Por ejemplo, no muestra los `.cia` de 3DS.
- **Solo falta en Cocoon.** Puede que no reconozca la carpeta: [añádela a mano](/ayn-thor-setup/cocoon/#añadir-carpetas-que-no-reconoce).

## El juego no arranca

Ábrelo primero **directamente desde el emulador**.

- **Tampoco funciona ahí:** falta la BIOS, el fichero está dañado o el formato no sirve.
- **Ahí sí funciona:** el problema está en el frontend. Comprueba qué emulador tiene asignado y si este tiene permiso para leer la carpeta.

## Flycast dice «Storage access failed»

Le falta permiso para esa carpeta. Aunque ya tenga acceso a `Roms`, hay que [añadir cada sistema por separado](/ayn-thor-setup/bios/emuladores/#permiso-para-cada-carpeta-de-juegos).

## Pantalla negra al abrir un juego

**Espera un poco.** En nuestra consola, MAME tarda cerca de medio minuto en arrancar y Naomi, casi uno.

Si no arranca y usas RetroArch, casi siempre falta el **core** o la **BIOS**. Comprueba que el core esté instalado y que **Ajustes → Directorio → Sistema/BIOS** apunte a tu carpeta.

## Un juego de 3DS no abre en Azahar

Probablemente esté cifrado. La extensión no lo indica: un `.3ds` puede estar cifrado o descifrado.

## Un juego arcade no funciona

- Tu juego debe corresponder a la versión del emulador.
- Algunos dependen de otro `.zip`: el juego original del que son una versión, o una BIOS.
- En Model 2 es fácil que falten ficheros: los dos juegos que probamos no arrancaron con MAME - Current.
- Prueba con el otro emulador, FinalBurn Neo o MAME. No todos los juegos funcionan en los dos.

## Los juegos de PlayStation no se abren desde ES-DE

Consulta la [nota sobre DuckStation](/ayn-thor-setup/es-de/#elegir-el-emulador-de-cada-sistema).

## Un juego de varios discos sale repetido o no cambia de disco

Mete los discos en una subcarpeta y usa un [fichero `.m3u`](/ayn-thor-setup/carpetas/#juegos-de-varios-discos). Si moviste o renombraste los discos, actualiza las rutas.

## No salen las carátulas

El nombre de la imagen debe ser **idéntico** al del juego, salvo la extensión, y estar en `ES-DE/downloaded_media/<sistema>/covers`. Si cambias el nombre del juego, cambia también el de la imagen.

Si nunca las has descargado, sigue los pasos de [Descargar carátulas y vídeos](/ayn-thor-setup/imagenes/).

## Los botones no responden en GameCube

Dolphin puede venir sin los botones asignados. [Asígnalos en sus ajustes](/ayn-thor-setup/bios/emuladores/#asigna-los-botones).

## Los botones no responden en Wii U

Cemu puede venir sin mando configurado. [Asígnalo en sus ajustes](/ayn-thor-setup/bios/emuladores/#asigna-el-mando-en-cemu).

## Los juegos de Switch se cierran al empezar

Puede fallar el controlador gráfico de fábrica de la consola. En la nuestra se cerraban todos los juegos que probamos, y varios arrancan ya con **Turnip**, un controlador alternativo y gratuito:

1. Descarga un paquete de Turnip compatible con Adreno 740, la gráfica de la AYN Thor con Snapdragon 8 Gen 2.
2. En los ajustes de Eden, abre **Gestor de controladores de la GPU**.
3. Instala el fichero `.zip` sin descomprimirlo y selecciónalo.

Solo cambia Eden, no el resto de la consola, y puedes volver al controlador original desde el mismo menú. Aun así, algún juego puede seguir cerrándose, por ejemplo si agota la memoria.

## Eden da error de claves

Las claves son más antiguas que el firmware. Deben ser de la misma versión o posterior.
