// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://vmonrabal.github.io',
	base: '/ayn-thor-setup',
	devToolbar: { enabled: false },
	integrations: [
		starlight({
			title: 'AYN Thor desde cero',
			description: 'Guía en español para poner a punto una AYN Thor: Obtainium, emuladores, BIOS, ES-DE y Cocoon.',
			locales: { root: { label: 'Español', lang: 'es' } },
			logo: { src: './public/favicon.svg' },
			components: { Hero: './src/components/Hero.astro' },
			customCss: ['@fontsource-variable/unbounded', '@fontsource-variable/atkinson-hyperlegible-next', './src/styles/custom.css'],
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/vmonrabal/ayn-thor-setup' }],
			sidebar: [
				{ label: 'Resumen rápido', slug: 'resumen' },
				{
					label: 'Paso a paso',
					items: ['preparar', 'obtainium', 'carpetas'],
				},
				{
					label: 'BIOS y firmware',
					items: ['bios/general', 'bios/retroarch', 'bios/emuladores'],
				},
				{ label: 'Frontends', items: ['es-de', 'imagenes', 'companion', 'cocoon'] },
				{ label: 'Juegos recomendados', slug: 'juegos' },
				{ label: 'Ayuda', items: ['problemas', 'creditos'] },
			],
		}),
	],
});
