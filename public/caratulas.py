#!/usr/bin/env python3
"""Descarga las imágenes de Libretro con los nombres y carpetas que espera ES-DE.
Downloads Libretro artwork with the names and folders that ES-DE expects.

Uso:  python caratulas.py CARPETA_ROMS CARPETA_MEDIOS sistema [sistema ...]
Ej.:  python caratulas.py G:\\Roms downloaded_media snes megadrive gba

Solo lee los nombres de tus juegos: no los modifica ni los envía.
No reemplaza las imágenes que ya existan. Necesita Python 3.8 o posterior.

Usage:    python caratulas.py ROMS_FOLDER MEDIA_FOLDER system [system ...]
Example:  python caratulas.py G:\\Roms downloaded_media snes megadrive gba

It only reads the names of your games: it does not change or send them.
Existing images are kept. Needs Python 3.8 or later. Messages are in Spanish
if your computer is in Spanish, and in English otherwise.
"""
import json, locale, re, sys, unicodedata, urllib.error, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

REPOS = {
    'nes': 'Nintendo_-_Nintendo_Entertainment_System', 'fds': 'Nintendo_-_Family_Computer_Disk_System',
    'snes': 'Nintendo_-_Super_Nintendo_Entertainment_System', 'n64': 'Nintendo_-_Nintendo_64',
    'gb': 'Nintendo_-_Game_Boy', 'gbc': 'Nintendo_-_Game_Boy_Color', 'gba': 'Nintendo_-_Game_Boy_Advance',
    'nds': 'Nintendo_-_Nintendo_DS', 'n3ds': 'Nintendo_-_Nintendo_3DS', 'gc': 'Nintendo_-_GameCube',
    'wii': 'Nintendo_-_Wii', 'wiiu': 'Nintendo_-_Wii_U', 'mastersystem': 'Sega_-_Master_System_-_Mark_III',
    'megadrive': 'Sega_-_Mega_Drive_-_Genesis', 'genesis': 'Sega_-_Mega_Drive_-_Genesis',
    'segacd': 'Sega_-_Mega-CD_-_Sega_CD', 'megacd': 'Sega_-_Mega-CD_-_Sega_CD', 'sega32x': 'Sega_-_32X',
    'saturn': 'Sega_-_Saturn', 'dreamcast': 'Sega_-_Dreamcast', 'gamegear': 'Sega_-_Game_Gear',
    'psx': 'Sony_-_PlayStation', 'ps2': 'Sony_-_PlayStation_2', 'psp': 'Sony_-_PlayStation_Portable',
    'psvita': 'Sony_-_PlayStation_Vita', 'ngp': 'SNK_-_Neo_Geo_Pocket', 'ngpc': 'SNK_-_Neo_Geo_Pocket_Color',
    'pcengine': 'NEC_-_PC_Engine_-_TurboGrafx_16', 'pcenginecd': 'NEC_-_PC_Engine_CD_-_TurboGrafx-CD',
}
TIPOS = {'Named_Boxarts': 'covers', 'Named_Snaps': 'screenshots', 'Named_Titles': 'titlescreens', 'Named_Logos': 'marquees'}
NO_JUEGO = set('.txt .xml .json .nfo .pdf .png .jpg .jpeg .webp .gif .mp4 .sav .srm .state .sbi .ccd .sub .img .db .dat .ini .cfg .bak'.split())
REGIONES = ['europe', 'spain', 'world', 'usa', 'japan']
MALAS = re.compile(r'\b(beta|proto|demo|sample|hack|pirate|unl|aftermarket|kiosk)\b', re.I)


def en_espanol():
    try:
        locale.setlocale(locale.LC_ALL, '')
        idioma = locale.setlocale(locale.LC_CTYPE)
    except locale.Error:
        return False
    return idioma.lower().startswith(('es', 'spanish'))


ES = en_espanol()


def pedir(url):
    for intento in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'caratulas.py'}), timeout=60) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code < 500 or intento == 2:
                raise
        except OSError:
            if intento == 2:
                raise


def titulo(nombre):
    """Título sin región ni signos, para comparar: 'Zelda, The - X (USA)' -> 'thezeldax'."""
    t = re.split(r'\s*[(\[]', nombre, maxsplit=1)[0]
    t = re.sub(r'^(.*?), (The|A|An|La|El|Los|Las|Le|Les|Die|Der|Das)\b', r'\2 \1', t)
    t = unicodedata.normalize('NFKD', t).encode('ascii', 'ignore').decode().lower().replace('&', ' and ')
    return re.sub(r'[^a-z0-9]', '', t.replace('_', ' and ') if ' _ ' in t else t)


def elegir(juego, exactos, por_titulo):
    limpio = re.sub(r'[&*/:`<>?\\|"]', '_', juego)
    if limpio in exactos:
        return exactos[limpio]
    candidatos = por_titulo.get(titulo(juego)) or []
    marcas = re.findall(r'[(\[]([^)\]]*)', juego.lower())

    def orden(c):
        n = c[0].lower()
        propia = any(r in m and r in n for m in marcas for r in REGIONES)
        return (bool(MALAS.search(n)), not propia, next((i for i, r in enumerate(REGIONES) if r in n), 9), len(n), n)
    return min(candidatos, key=orden)[1] if candidatos else None


def juegos(carpeta):
    """Rutas relativas sin extensión. Omite los discos de los juegos que tienen .m3u."""
    vistos = set()

    def recorrer(d):
        hijos = sorted(d.iterdir())
        listas = {h.stem for h in hijos if h.suffix.lower() == '.m3u'}
        for h in hijos:
            if h.name.startswith('.') or h.name.lower() in ('images', 'videos', 'manuals', 'media'):
                continue
            if h.is_dir():
                if h.suffix.lower() in ('.m3u', '.cue', '.psvita'):
                    vistos.add((h.relative_to(carpeta), h.stem))  # carpeta que ES-DE trata como un juego
                elif h.name not in listas:
                    recorrer(h)
            elif h.suffix.lower() not in NO_JUEGO:
                if h.suffix.lower() == '.bin' and any(x.suffix.lower() in ('.cue', '.gdi') for x in hijos):
                    continue
                vistos.add((h.relative_to(carpeta).with_name(h.stem), h.stem))
    recorrer(carpeta)
    return sorted(vistos)


def sistema(roms, medios, s):
    if s not in REPOS:
        return print(f'{s}: este sistema no está incluido. Usa ScreenScraper.' if ES else f'{s}: this system is not included. Use ScreenScraper.')
    if not (roms / s).is_dir():
        return print(f'{s}: no existe la carpeta {roms / s}' if ES else f'{s}: there is no folder {roms / s}')
    lista = juegos(roms / s)
    print(f'{s}: {len(lista)} juegos. Buscando imágenes...' if ES else f'{s}: {len(lista)} games. Looking for images...')
    arbol = json.loads(pedir(f'https://api.github.com/repos/libretro-thumbnails/{REPOS[s]}/git/trees/HEAD?recursive=1'))
    if arbol.get('truncated'):
        print('  Aviso: GitHub no ha dado la lista completa; pueden faltar imágenes.' if ES else '  Warning: GitHub did not return the full list; some images may be missing.')
    enlaces = {x['path'] for x in arbol['tree'] if x['mode'] == '120000'}
    tareas, sin = [], set()
    for origen, destino in TIPOS.items():
        exactos, por_titulo = {}, {}
        for x in arbol['tree']:
            carpeta, _, f = x['path'].partition('/')
            if carpeta == origen and f.endswith('.png') and '/' not in f:
                exactos[f[:-4]] = x['path']
                por_titulo.setdefault(titulo(f[:-4]), []).append((f[:-4], x['path']))
        for rel, nombre in lista:
            base = medios / s / destino / rel
            if any(base.with_name(base.name + e).exists() for e in ('.png', '.jpg', '.webp')):
                continue
            ruta = elegir(nombre, exactos, por_titulo)
            if ruta:
                tareas.append((ruta, base.with_name(base.name + '.png')))
            elif destino == 'covers':
                sin.add(str(rel))

    def bajar(t):
        ruta, fichero = t
        try:
            for _ in range(5):
                datos = pedir(f'https://raw.githubusercontent.com/libretro-thumbnails/{REPOS[s]}/HEAD/{urllib.parse.quote(ruta)}')
                if ruta not in enlaces and datos[:4] == b'\x89PNG':
                    break
                if len(datos) > 400:
                    return False
                ruta = ruta.split('/')[0] + '/' + datos.decode().strip().split('/')[-1]  # enlace a otra imagen
            else:
                return False
            fichero.parent.mkdir(parents=True, exist_ok=True)
            temporal = fichero.with_name(fichero.name + '.tmp')
            temporal.write_bytes(datos)
            temporal.replace(fichero)
            return True
        except (OSError, UnicodeDecodeError):
            return False
    with ThreadPoolExecutor(8) as grupo:
        bien = sum(grupo.map(bajar, tareas))
    mal = len(tareas) - bien
    print(f'  {bien} imágenes descargadas, {mal} con error, {len(sin)} juegos sin carátula.' if ES
          else f'  {bien} images downloaded, {mal} failed, {len(sin)} games without a cover.')
    if sin:
        medios.mkdir(parents=True, exist_ok=True)
        (medios / f"{'sin-caratula' if ES else 'no-cover'}-{s}.txt").write_text('\n'.join(sorted(sin)) + '\n', encoding='utf-8')


if __name__ == '__main__':
    if len(sys.argv) < 4:
        sys.exit(__doc__)
    for nombre in sys.argv[3:]:
        try:
            sistema(Path(sys.argv[1]), Path(sys.argv[2]), nombre)
        except OSError as e:
            print(f'{nombre}: no se ha podido completar ({e}). Vuelve a ejecutarlo: sigue donde lo dejó.' if ES
                  else f'{nombre}: could not finish ({e}). Run it again: it continues where it stopped.')
