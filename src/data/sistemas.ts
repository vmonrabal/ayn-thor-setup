// Única fuente de datos para la portada, las tablas y la página de juegos.
// Aquí va en español. Si añades un sistema, traduce su nota en src/idiomas/ (la web no compila si falta).
export const apps = {
	retroarch: { nombre: 'RetroArch', img: 'retroarch.webp' },
	duckstation: { nombre: 'DuckStation', img: 'duckstation.webp' },
	nethersx2: { nombre: 'NetherSX2', img: 'nethersx2.webp' },
	ppsspp: { nombre: 'PPSSPP', img: 'ppsspp.webp' },
	vita3k: { nombre: 'Vita3K', img: 'vita3k.webp' },
	watermelonds: { nombre: 'WatermelonDS', img: 'watermelonds.webp' },
	azahar: { nombre: 'Azahar', img: 'azahar.webp' },
	dolphin: { nombre: 'Dolphin', img: 'dolphin.webp' },
	cemu: { nombre: 'Cemu', img: 'cemu.webp' },
	eden: { nombre: 'Eden', img: 'eden.webp' },
	flycast: { nombre: 'Flycast', img: 'flycast.webp' },
	cocoon: { nombre: 'Cocoon', img: 'cocoon.svg' },
	'es-de': { nombre: 'ES-DE', img: 'es-de.webp' },
	companion: { nombre: 'ES-DE Companion', img: 'companion.webp' },
	obtainium: { nombre: 'Obtainium', img: 'obtainium.webp' },
} as const;
export type AppId = keyof typeof apps;

export interface Sistema {
	id: string;
	nombre: string;
	familia: 'Nintendo' | 'Sega' | 'PlayStation' | 'SNK y NEC' | 'Arcade';
	app: AppId;
	core?: string;
	/** Nombre del emulador en ES-DE, si hay que cambiar el que trae por defecto. */
	esde?: string;
	bios: string;
	/** Por qué empezar por el primero de la lista. */
	nota?: string;
	juegos: string[];
	/** Juegos de la lista que hemos visto arrancar en la consola. */
	vistos?: string[];
}

export const sistemas: Sistema[] = [
	{ id: 'nes', nombre: 'NES', familia: 'Nintendo', app: 'retroarch', core: 'Mesen', bios: 'No necesita',
		nota: 'El plataformas que fijó las reglas del género, y sigue siendo divertidísimo.',
		juegos: ['Super Mario Bros. 3', 'The Legend of Zelda', 'Mega Man 2', 'Castlevania III: Dracula’s Curse', 'Kirby’s Adventure', 'Punch-Out!!', 'Contra', 'Metroid'] },
	{ id: 'snes', nombre: 'Super Nintendo', familia: 'Nintendo', app: 'retroarch', core: 'Snes9x - Current', bios: 'No necesita',
		nota: 'Partidas cortas, un mundo lleno de secretos y un control perfecto con cruceta.',
		juegos: ['Super Mario World', 'The Legend of Zelda: A Link to the Past', 'Super Metroid', 'Chrono Trigger', 'Donkey Kong Country 2', 'Final Fantasy VI', 'Super Castlevania IV', 'Super Mario RPG'], vistos: ['Super Mario World', 'Super Castlevania IV'] },
	{ id: 'n64', nombre: 'Nintendo 64', familia: 'Nintendo', app: 'retroarch', core: 'Mupen64Plus-Next', bios: 'No necesita',
		nota: 'La aventura en 3D con la que todavía se comparan las demás.',
		juegos: ['The Legend of Zelda: Ocarina of Time', 'Super Mario 64', 'The Legend of Zelda: Majora’s Mask', 'Banjo-Kazooie', 'Mario Kart 64', 'GoldenEye 007', 'Paper Mario', 'Star Fox 64'], vistos: ['The Legend of Zelda: Ocarina of Time'] },
	{ id: 'gb', nombre: 'Game Boy', familia: 'Nintendo', app: 'retroarch', core: 'Gambatte', bios: 'No necesita',
		nota: 'Una aventura de Zelda completa, pensada para jugar a ratos.',
		juegos: ['The Legend of Zelda: Link’s Awakening', 'Tetris', 'Pokémon Rojo y Azul', 'Super Mario Land 2', 'Donkey Kong', 'Metroid II', 'Kirby’s Dream Land 2'] },
	{ id: 'gbc', nombre: 'Game Boy Color', familia: 'Nintendo', app: 'retroarch', core: 'Gambatte', bios: 'No necesita',
		nota: 'Dos regiones completas en un solo cartucho.',
		juegos: ['Pokémon Cristal', 'Zelda: Oracle of Ages', 'Zelda: Oracle of Seasons', 'Metal Gear Solid', 'Wario Land 3', 'Shantae', 'Mario Tennis'] },
	{ id: 'gba', nombre: 'Game Boy Advance', familia: 'Nintendo', app: 'retroarch', core: 'mGBA', bios: 'Opcional',
		nota: 'Corto, intenso y perfecto para descubrir la saga.',
		juegos: ['Metroid Fusion', 'Metroid: Zero Mission', 'Castlevania: Aria of Sorrow', 'Zelda: The Minish Cap', 'Advance Wars', 'Golden Sun', 'Pokémon Esmeralda', 'WarioWare, Inc.'] },
	{ id: 'nds', nombre: 'Nintendo DS', familia: 'Nintendo', app: 'watermelonds', esde: 'WatermelonDS (Standalone)', bios: 'Opcional',
		nota: 'Usa las dos pantallas todo el tiempo: en la Thor se juega como en la original.',
		juegos: ['Castlevania: Dawn of Sorrow', 'New Super Mario Bros.', 'Mario Kart DS', 'The World Ends with You', 'Pokémon Platino', 'Professor Layton y la villa misteriosa', 'Zelda: Phantom Hourglass', 'Ghost Trick'] },
	{ id: 'n3ds', nombre: 'Nintendo 3DS', familia: 'Nintendo', app: 'azahar', esde: 'Azahar (Standalone)', bios: 'No, pero los juegos deben estar descifrados',
		nota: 'Mapa e inventario en la pantalla de abajo, sin pausar la aventura.',
		juegos: ['Zelda: A Link Between Worlds', 'Super Mario 3D Land', 'Zelda: Ocarina of Time 3D', 'Fire Emblem: Awakening', 'Metroid: Samus Returns', 'Mario Kart 7', 'Bravely Default', 'Animal Crossing: New Leaf'], vistos: ['Mario Kart 7'] },
	{ id: 'gc', nombre: 'GameCube', familia: 'Nintendo', app: 'dolphin', esde: 'Dolphin (Standalone)', bios: 'Opcional',
		nota: 'Su dibujo de animación no ha envejecido y luce muchísimo en la pantalla de la Thor.',
		juegos: ['Zelda: The Wind Waker', 'Metroid Prime', 'Super Smash Bros. Melee', 'Resident Evil 4', 'F-Zero GX', 'Paper Mario: La puerta milenaria', 'Luigi’s Mansion', 'Mario Kart: Double Dash!!'], vistos: ['Metroid Prime', 'Super Smash Bros. Melee', 'F-Zero GX'] },
	{ id: 'wii', nombre: 'Wii', familia: 'Nintendo', app: 'dolphin', esde: 'Dolphin (Standalone)', bios: 'Opcional',
		nota: 'Una idea nueva en cada nivel. Reserva un rato para ajustar el puntero en los controles.',
		juegos: ['Super Mario Galaxy 2', 'Super Mario Galaxy', 'Donkey Kong Country Returns', 'Xenoblade Chronicles', 'Metroid Prime Trilogy', 'Kirby’s Adventure Wii', 'Punch-Out!!'], vistos: ['Super Mario Galaxy 2', 'Super Mario Galaxy'] },
	{ id: 'wiiu', nombre: 'Wii U', familia: 'Nintendo', app: 'cemu', bios: 'Claves, si el juego está cifrado',
		nota: 'El juego arriba y el GamePad abajo, como en la consola original.',
		juegos: ['Zelda: The Wind Waker HD', 'Donkey Kong Country: Tropical Freeze', 'Mario Kart 8', 'Zelda: Twilight Princess HD', 'New Super Mario Bros. U', 'New Super Luigi U', 'Super Mario 3D World', 'Pikmin 3', 'Super Mario Maker'],
		vistos: ['Zelda: The Wind Waker HD', 'Donkey Kong Country: Tropical Freeze', 'Mario Kart 8', 'Zelda: Twilight Princess HD', 'New Super Mario Bros. U', 'New Super Luigi U', 'Super Mario 3D World'] },
	{ id: 'switch', nombre: 'Switch', familia: 'Nintendo', app: 'eden', bios: 'Claves y firmware',
		nota: 'Fue el primero que nos arrancó tras cambiar el controlador gráfico.',
		juegos: ['Super Mario Bros. Wonder', 'Metroid Prime Remastered', 'Mario Kart 8 Deluxe', 'TMNT: Shredder’s Revenge', 'Signalis', 'Super Mario RPG', 'Super Mario 3D World + Bowser’s Fury', 'Mario Tennis Aces', 'Captain Toad: Treasure Tracker'],
		vistos: ['Super Mario Bros. Wonder', 'Metroid Prime Remastered', 'Mario Kart 8 Deluxe', 'TMNT: Shredder’s Revenge', 'Signalis', 'Super Mario RPG', 'Super Mario 3D World + Bowser’s Fury', 'Mario Tennis Aces', 'Captain Toad: Treasure Tracker'] },
	{ id: 'gameandwatch', nombre: 'Game & Watch', familia: 'Nintendo', app: 'retroarch', core: 'Handheld Electronic (GW)', esde: 'Handheld Electronic (GW)', bios: 'No necesita',
		nota: 'Una sola pantalla y un solo objetivo: no dejar caer a nadie.',
		juegos: ['Fire', 'Donkey Kong', 'Octopus', 'Parachute', 'Oil Panic', 'Mario’s Cement Factory'] },

	{ id: 'mastersystem', nombre: 'Master System', familia: 'Sega', app: 'retroarch', core: 'Genesis Plus GX', bios: 'No necesita',
		nota: 'El rol más ambicioso de los 8 bits de Sega.',
		juegos: ['Phantasy Star', 'Alex Kidd in Miracle World', 'Wonder Boy III: The Dragon’s Trap', 'Sonic the Hedgehog', 'Castle of Illusion', 'R-Type', 'Golvellius'] },
	{ id: 'megadrive', nombre: 'Mega Drive', familia: 'Sega', app: 'retroarch', core: 'Genesis Plus GX', bios: 'No necesita',
		nota: 'Velocidad, música y niveles con muchos caminos.',
		juegos: ['Sonic the Hedgehog 2', 'Streets of Rage 2', 'Gunstar Heroes', 'Phantasy Star IV', 'Shinobi III', 'Castlevania: Bloodlines', 'Comix Zone', 'Sonic 3 & Knuckles'] },
	{ id: 'segacd', nombre: 'Mega-CD', familia: 'Sega', app: 'retroarch', core: 'Genesis Plus GX', bios: 'Sí',
		nota: 'Sonic con viajes en el tiempo y una banda sonora memorable.',
		juegos: ['Sonic CD', 'Snatcher', 'Lunar: Eternal Blue', 'Shining Force CD', 'Final Fight CD', 'Popful Mail', 'Silpheed'], vistos: ['Sonic CD', 'Snatcher'] },
	{ id: 'sega32x', nombre: '32X', familia: 'Sega', app: 'retroarch', core: 'PicoDrive', bios: 'No necesita',
		nota: 'Un Sonic distinto, con dos personajes unidos por un anillo.',
		juegos: ['Knuckles’ Chaotix', 'Virtua Racing Deluxe', 'Star Wars Arcade', 'Space Harrier', 'After Burner', 'Kolibri', 'Virtua Fighter'] },
	{ id: 'saturn', nombre: 'Saturn', familia: 'Sega', app: 'retroarch', core: 'Beetle Saturn', bios: 'Sí',
		nota: 'Vuelo libre, sueños y un control analógico que encaja con el stick.',
		juegos: ['NiGHTS into Dreams', 'Panzer Dragoon Saga', 'Radiant Silvergun', 'Saturn Bomberman', 'Burning Rangers', 'Shining Force III', 'Virtua Fighter 2', 'Sega Rally Championship'] },
	{ id: 'dreamcast', nombre: 'Dreamcast', familia: 'Sega', app: 'flycast', esde: 'Flycast (Standalone)', bios: 'Recomendable',
		nota: 'Arcade puro: partidas de cinco minutos que acaban durando una hora.',
		juegos: ['Crazy Taxi 2', 'Shenmue', 'Soulcalibur', 'Skies of Arcadia', 'Jet Set Radio', 'Sonic Adventure 2', 'Street Fighter III: 3rd Strike', 'Capcom vs. SNK 2'], vistos: ['Crazy Taxi 2', 'Shenmue', 'Skies of Arcadia', 'Capcom vs. SNK 2'] },
	{ id: 'gamegear', nombre: 'Game Gear', familia: 'Sega', app: 'retroarch', core: 'Genesis Plus GX', bios: 'No necesita',
		nota: 'Un Shinobi portátil en el que cada ninja tiene su habilidad.',
		juegos: ['The GG Shinobi', 'Sonic Triple Trouble', 'Shining Force: Sword of Hajya', 'Defenders of Oasis', 'Columns', 'Gunstar Heroes'] },

	{ id: 'psx', nombre: 'PlayStation', familia: 'PlayStation', app: 'duckstation', esde: 'DuckStation (Standalone)', bios: 'Sí',
		nota: 'Un castillo enorme que siempre esconde algo más.',
		juegos: ['Castlevania: Symphony of the Night', 'Final Fantasy VII', 'Metal Gear Solid', 'Resident Evil 2', 'Silent Hill', 'Crash Bandicoot 2', 'Tekken 3', 'Dino Crisis'], vistos: ['Dino Crisis'] },
	{ id: 'ps2', nombre: 'PlayStation 2', familia: 'PlayStation', app: 'nethersx2', esde: 'NetherSX2 (Standalone)', bios: 'Sí',
		nota: 'Dieciséis colosos y nada más. No hace falta nada más.',
		juegos: ['Shadow of the Colossus', 'Metal Gear Solid 3: Snake Eater', 'Silent Hill 3', 'Okami', 'Devil May Cry 3', 'Final Fantasy X', 'God of War II', 'Burnout 3: Takedown'], vistos: ['Silent Hill 3', 'Okami'] },
	{ id: 'psp', nombre: 'PSP', familia: 'PlayStation', app: 'ppsspp', esde: 'PPSSPP (Standalone)', bios: 'No necesita',
		nota: 'Ritmo y estrategia a la vez. Imposible quitarse la música de la cabeza.',
		juegos: ['Patapon', 'God of War: Chains of Olympus', 'Metal Gear Solid: Peace Walker', 'Crisis Core: Final Fantasy VII', 'LocoRoco', 'Lumines', 'Daxter', 'Persona 3 Portable'] },
	{ id: 'psvita', nombre: 'PS Vita', familia: 'PlayStation', app: 'vita3k', bios: 'Firmware',
		nota: 'No todos los juegos funcionan en Vita3K. Consulta antes su lista de compatibilidad.',
		juegos: ['Persona 4 Golden', 'Gravity Rush', 'Tearaway', 'Muramasa Rebirth', 'Odin Sphere Leifthrasir'] },

	{ id: 'neogeo', nombre: 'Neo Geo', familia: 'SNK y NEC', app: 'retroarch', core: 'FinalBurn Neo', bios: 'Sí: neogeo.zip',
		nota: 'Disparos, humor y unas animaciones dibujadas con mimo.',
		juegos: ['Metal Slug', 'Metal Slug 3', 'Garou: Mark of the Wolves', 'The King of Fighters ’98', 'Samurai Shodown II', 'Windjammers', 'The Last Blade 2', 'Blazing Star'], vistos: ['Metal Slug'] },
	{ id: 'ngpc', nombre: 'Neo Geo Pocket Color', familia: 'SNK y NEC', app: 'retroarch', core: 'Beetle NeoPop', bios: 'No necesita',
		nota: 'Uno de los mejores juegos de lucha portátiles, con solo dos botones.',
		juegos: ['SNK vs. Capcom: The Match of the Millennium', 'Sonic the Hedgehog Pocket Adventure', 'Metal Slug: 2nd Mission', 'Card Fighters’ Clash', 'Samurai Shodown! 2', 'Neo Turf Masters'] },
	{ id: 'pcengine', nombre: 'PC Engine', familia: 'SNK y NEC', app: 'retroarch', core: 'Beetle PCE', bios: 'Solo los juegos en CD',
		nota: 'Está en CD, así que necesita la BIOS. Merece la pena ponerla solo por él.',
		juegos: ['Castlevania: Rondo of Blood (CD)', 'Ys I & II (CD)', 'Bonk’s Adventure', 'Blazing Lazers', 'Soldier Blade', 'Bomberman ’94', 'Devil’s Crush', 'R-Type'], vistos: ['Bonk’s Adventure'] },

	{ id: 'cps', nombre: 'Capcom CPS', familia: 'Arcade', app: 'retroarch', core: 'FinalBurn Neo', esde: 'FinalBurn Neo', bios: 'Según el juego',
		nota: 'El que llenó los salones recreativos.',
		juegos: ['Street Fighter II', 'Final Fight', 'Alien vs. Predator', 'Dungeons & Dragons: Shadow over Mystara', 'Marvel vs. Capcom', 'Cadillacs and Dinosaurs', 'Strider', 'Street Fighter III: 3rd Strike'], vistos: ['Street Fighter II'] },
	{ id: 'fbneo', nombre: 'FinalBurn Neo', familia: 'Arcade', app: 'retroarch', core: 'FinalBurn Neo', bios: 'Según el juego',
		nota: 'Cien pantallas para dos jugadores y cero explicaciones.',
		juegos: ['Bubble Bobble', 'Teenage Mutant Ninja Turtles: Turtles in Time', 'The Simpsons', 'Sunset Riders', 'OutRun', 'Golden Axe', 'R-Type', 'DoDonPachi'], vistos: ['Bubble Bobble'] },
	{ id: 'mame', nombre: 'MAME', familia: 'Arcade', app: 'retroarch', core: 'MAME - Current', bios: 'Según el juego',
		nota: 'Tarda medio minuto en cargar y otro medio en engancharte.',
		juegos: ['Pac-Man', 'Galaga', 'Donkey Kong', 'Space Invaders', 'Mortal Kombat II', 'NBA Jam', 'Frogger', 'Dig Dug'] },
	{ id: 'naomi', nombre: 'Naomi', familia: 'Arcade', app: 'flycast', esde: 'Flycast (Standalone)', bios: 'Sí: naomi.zip',
		nota: 'Equipos de tres, combos enormes y 56 personajes.',
		juegos: ['Marvel vs. Capcom 2', 'Ikaruga', 'Crazy Taxi', 'Virtua Tennis', 'Guilty Gear X', 'Power Stone 2', '18 Wheeler', 'Zero Gunner 2'], vistos: ['18 Wheeler'] },
	{ id: 'naomi2', nombre: 'Naomi 2', familia: 'Arcade', app: 'flycast', esde: 'Flycast (Standalone)', bios: 'Sí: naomi2.zip',
		nota: 'Voley playa de Sega, tan sencillo de aprender como difícil de soltar.',
		juegos: ['Beach Spikers', 'Virtua Fighter 4: Evolution', 'Initial D Arcade Stage Ver. 3', 'Virtua Striker 3', 'The King of Route 66', 'Wild Riders'], vistos: ['Beach Spikers'] },
	{ id: 'atomiswave', nombre: 'Atomiswave', familia: 'Arcade', app: 'flycast', esde: 'Flycast (Standalone)', bios: 'Sí: awbios.zip',
		nota: 'La saga de siempre, con más disparos por pantalla.',
		juegos: ['Metal Slug 6', 'The King of Fighters XI', 'Dolphin Blue', 'Samurai Shodown VI', 'Fist of the North Star', 'Animal Basket'], vistos: ['Animal Basket'] },
	{ id: 'model3', nombre: 'Model 3', familia: 'Arcade', app: 'retroarch', core: 'Supermodel', bios: 'No necesita',
		nota: 'Conducción de salón que nunca tuvo una versión doméstica.',
		juegos: ['Scud Race', 'Daytona USA 2', 'Sega Rally 2', 'Virtua Fighter 3', 'Spikeout', 'Star Wars Trilogy Arcade'], vistos: ['Scud Race'] },
	{ id: 'triforce', nombre: 'Triforce', familia: 'Arcade', app: 'dolphin', esde: 'Dolphin (Standalone)', bios: 'Algunos juegos piden firmware',
		nota: 'Fútbol de recreativa. Exige una puesta a punto, pero llegamos a jugar un partido.',
		juegos: ['Virtua Striker 4 Ver. 2006', 'F-Zero AX', 'Mario Kart Arcade GP', 'Mario Kart Arcade GP 2'], vistos: ['Virtua Striker 4 Ver. 2006'] },
];

export const familias = ['Nintendo', 'Sega', 'PlayStation', 'SNK y NEC', 'Arcade'] as const;
export const sistema = (id: string) => {
	const s = sistemas.find((x) => x.id === id);
	if (!s) throw new Error(`Sistema desconocido: ${id}`);
	return s;
};
export const ruta = (p: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p}`;
