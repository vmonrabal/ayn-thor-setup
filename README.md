# AYN Thor desde cero

Guía en español e inglés para poner a punto una AYN Thor. Hecha con [Astro Starlight](https://starlight.astro.build).

*A guide in Spanish and English to setting up an AYN Thor. [Read it in English](https://vmonrabal.github.io/ayn-thor-setup/en/).*

- Ver en local: `npm install` y `npm run dev`
- Generar la web: `npm run build`
- Las páginas están en `src/content/docs/`, en español, y en `src/content/docs/en/`, en inglés
- Los sistemas, sus emuladores y los juegos recomendados están en `src/data/sistemas.ts`
- El origen de logos e imágenes está en la página de créditos
- La lista de apps está en `public/ayn-thor-obtainium.json`, extraída del [Obtainium Emulation Pack](https://github.com/RJNY/Obtainium-Emulation-Pack) (Unlicense)

## Añadir un idioma

1. Copia `src/idiomas/en.json` con el código del idioma, por ejemplo `fr.json`, y traduce los textos.
2. Crea la carpeta `src/content/docs/fr/` con las páginas traducidas. Deben llamarse igual que las originales.

El idioma aparece solo en el menú. Las páginas que falten se muestran en español, con un aviso. Si falta un texto de los sistemas, la web no compila y dice cuál es.

Al cambiar una página, cambia también sus traducciones.

Este proyecto no contiene ni enlaza juegos, BIOS, firmware ni claves.
