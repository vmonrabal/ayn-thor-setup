// Textos cortos de cada idioma. Los de las páginas están en src/content/docs/.
// Un idioma nuevo = un fichero aquí (fr.json) y una carpeta con sus páginas (docs/fr/).
import { ruta, sistemas, type Sistema } from '../data/sistemas';
import es from './es.json';

type Textos = typeof es & {
	bios?: Record<string, string>;
	notas?: Record<string, string>;
	titulos?: Record<string, string>;
};
const ficheros = import.meta.glob<Textos>('./*.json', { eager: true, import: 'default' });
const ORIGINAL = 'es';

/** Detiene la compilación si falta un texto, en vez de mezclar idiomas en la web. */
function traducir(tabla: Record<string, string> | undefined, clave: string, idioma: string): string {
	const texto = tabla?.[clave];
	if (!texto) throw new Error(`Falta en src/idiomas/${idioma}.json la traducción de: ${clave}`);
	return texto;
}

function preparar(idioma: string) {
	const t = ficheros[`./${idioma}.json`];
	if (!t) throw new Error(`No existe src/idiomas/${idioma}.json`);
	if (idioma === ORIGINAL) return { ...t, sistemas, pagina: ruta };
	const titulo = (j: string) => t.titulos?.[j] ?? j;
	return {
		...t,
		sistemas: sistemas.map((s): Sistema => ({
			...s,
			bios: traducir(t.bios, s.bios, idioma),
			nota: s.nota && traducir(t.notas, s.id, idioma),
			juegos: s.juegos.map(titulo),
			vistos: s.vistos?.map(titulo),
		})),
		pagina: (p: string) => ruta(`${idioma}/${p}`),
	};
}

export const textos = (idioma = ORIGINAL) => preparar(idioma);

/** Los demás idiomas de la web, para enlazar su portada. */
export const otrosIdiomas = (idioma = ORIGINAL) =>
	Object.entries(ficheros)
		.map(([f, t]) => ({ codigo: f.slice(2, -5), nombre: t.idioma }))
		.filter((i) => i.codigo !== idioma)
		.map((i) => ({ ...i, href: ruta(i.codigo === ORIGINAL ? '' : `${i.codigo}/`) }));
