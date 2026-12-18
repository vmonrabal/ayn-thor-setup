// @ts-check
import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Cada fichero de src/idiomas es un idioma de la web. El español va en la raíz
// y los demás en su carpeta, con los mismos nombres de página: /en/resumen/.
const carpeta = new URL('./src/idiomas/', import.meta.url);
const idiomas = Object.fromEntries(
	readdirSync(carpeta)
		.filter((f) => f.endsWith('.json'))
		.map((f) => [f.slice(0, -5), JSON.parse(readFileSync(new URL(f, carpeta), 'utf8'))]),
);
const { es, ...otros } = idiomas;
/** @param {string} clave */
const menu = (clave) => ({
	label: es.menu[clave],
	translations: Object.fromEntries(Object.entries(otros).map(([lang, t]) => [lang, t.menu[clave]])),
});

export default defineConfig({
	site: 'https://vmonrabal.github.io',
	base: '/ayn-thor-setup',
	devToolbar: { enabled: false },
	integrations: [
		starlight({
			title: Object.fromEntries(Object.entries(idiomas).map(([lang, t]) => [lang, t.titulo])),
			locales: {
				root: { label: es.idioma, lang: 'es' },
				...Object.fromEntries(Object.entries(otros).map(([lang, t]) => [lang, { label: t.idioma, lang }])),
			},
			logo: { src: './public/favicon.svg' },
			components: { Hero: './src/components/Hero.astro' },
			customCss: ['@fontsource-variable/unbounded', '@fontsource-variable/atkinson-hyperlegible-next', './src/styles/custom.css'],
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/vmonrabal/ayn-thor-setup' }],
			sidebar: [
				{ ...menu('resumen'), slug: 'resumen' },
				{ ...menu('pasos'), items: ['preparar', 'obtainium', 'carpetas'] },
				{ ...menu('bios'), items: ['bios/general', 'bios/retroarch', 'bios/emuladores'] },
				{ label: 'Frontends', items: ['es-de', 'imagenes', 'companion', 'cocoon'] },
				{ ...menu('juegos'), slug: 'juegos' },
				'dusklight',
				'claude',
				{ ...menu('ayuda'), items: ['problemas', 'creditos'] },
			],
		}),
	],
});
