// Base de datos de videojuegos
const gamesDatabase = [
  {
    "id": 1,
    "name": "South Park: La Vara de la Verdad",
    "category": "rpg",
    "platform": ["pc", "ps4", "xbox"],
    "price": 79.99,
    "originalPrice": 89.99,
    "image": "./imagenes/juegos/SouthPark.jpg",
    "description": "Aventúrate en South Park como el héroe más exagerado. Pelea trolls, monstruos y vecinos tóxicos con humor irreverente que te hará reír sin parar.",
    "rating": 4.3,
    "isOffer": true,
    "discount": 10
  },
  {
    "id": 2,
    "name": "God of War",
    "category": "acción",
    "platform": ["ps4", "pc"],
    "price": 99.99,
    "originalPrice": 119.99,
    "image": "./imagenes/juegos/GodOfWarPS4.jpg",
    "description": "Kratos y Atreus en peleas brutales que te harán sentir la mitología nórdica en tus manos. Historia épica, momentos impactantes y combates que quitan el aliento.",
    "rating": 4.8,
    "isOffer": true,
    "discount": 15
  },
  {
    "id": 3,
    "name": "God of War Ragnarok",
    "category": "acción",
    "platform": ["ps5", "ps4", "pc"],
    "price": 129.99,
    "originalPrice": 149.99,
    "image": "./imagenes/juegos/GodOfWarRagnarok.jpg",
    "description": "Kratos y Atreus vuelven con más bosses gigantes y cutscenes cinematográficas. Acción épica y aventuras que te harán sentir en un blockbuster interactivo.",
    "rating": 4.7,
    "isOffer": true,
    "discount": 12
  },
  {
    "id": 4,
    "name": "Final Fantasy XV",
    "category": "rol",
    "platform": ["ps4", "xbox", "pc"],
    "price": 69.99,
    "originalPrice": 79.99,
    "image": "./imagenes/juegos/FFXV.jpg",
    "description": "Un viaje épico con paisajes hermosos, chocobos geniales y un grupo de amigos que parecen más boyband que guerreros. Peleas enormes, emociones intensas y exploración sin fin.",
    "rating": 4.6,
    "isOffer": true,
    "discount": 12
  },
  {
    "id": 5,
    "name": "Sonic Frontiers",
    "category": "aventura",
    "platform": ["pc", "ps5", "xbox", "switch"],
    "price": 79.99,
    "originalPrice": 87.99,
    "image": "./imagenes/juegos/SonicFrontiers.jpg",
    "description": "Corre a toda velocidad explorando mundos abiertos, secretos escondidos y desafíos imposibles. Ideal para quienes aman la acción rápida y divertida.",
    "rating": 4.1,
    "isOffer": true,
    "discount": 8
  },
  {
    "id": 6,
    "name": "Starcraft II",
    "category": "estrategia",
    "platform": ["pc"],
    "price": 49.99,
    "originalPrice": 62.99,
    "image": "./imagenes/juegos/StarcraftII.jpg",
    "description": "RTS clásico con Terran, Zerg y Protoss. Construye bases, planifica ataques y compite en partidas que ponen a prueba tu mente estratégica.",
    "rating": 4.5,
    "isOffer": true,
    "discount": 20
  },
  {
    "id": 7,
    "name": "Diablo IV",
    "category": "rol",
    "platform": ["pc", "ps5", "xbox"],
    "price": 89.99,
    "originalPrice": 99.99,
    "image": "./imagenes/juegos/Diablo4.jpg",
    "description": "Oscuro, brutal y con más demonios que ex tóxicos. Explora mazmorras, farmea loot legendario y enfréntate a bosses que te recordarán que eres mortal.",
    "rating": 4.7,
    "isOffer": true,
    "discount": 10
  },
  {
    "id": 8,
    "name": "Call of Duty: Modern Warfare III",
    "category": "acción",
    "platform": ["pc", "ps5", "xbox"],
    "price": 69.99,
    "originalPrice": 69.99,
    "image": "./imagenes/juegos/CODMWIII.jpg",
    "description": "Campaña intensa y multijugador explosivo. Estrategia, acción sin parar y momentos que harán que tus reflejos se pongan a prueba.",
    "rating": 4.3,
    "isOffer": false,
    "discount": 0
  },
  {
    "id": 9,
    "name": "Ghost of Tsushima",
    "category": "acción",
    "platform": ["ps4", "ps5"],
    "price": 89.99,
    "originalPrice": 109.99,
    "image": "./imagenes/juegos/GhostOfTsushima.jpg",
    "description": "Sé un samurái en una isla hermosa y peligrosa. Combates fluidos, historia épica y decisiones que cambian tu camino en cada misión.",
    "rating": 4.6,
    "isOffer": true,
    "discount": 15
  },
  {
    "id": 10,
    "name": "GTA V",
    "category": "mundo abierto",
    "platform": ["pc", "ps5", "xbox"],
    "price": 39.99,
    "originalPrice": 48.99,
    "image": "./imagenes/juegos/GTAV.jpg",
    "description": "Explora Los Santos, misiones alocadas y caos total. Personaliza autos, haz locuras y vive la vida de criminal de manera épica.",
    "rating": 4.6,
    "isOffer": true,
    "discount": 18
  },
  {
    "id": 11,
    "name": "Mortal Kombat 11",
    "category": "lucha",
    "platform": ["pc", "ps5", "xbox", "switch"],
    "price": 79.99,
    "originalPrice": 89.99,
    "image": "./imagenes/juegos/MortalKombat11.jpg",
    "description": "Peleas brutales con fatalities impresionantes. Combo tras combo y rivalidades que te harán vibrar de emoción.",
    "rating": 4.4,
    "isOffer": true,
    "discount": 12
  },
  {
    "id": 12,
    "name": "Prototype",
    "category": "acción",
    "platform": ["pc", "ps4", "xbox"],
    "price": 69.99,
    "originalPrice": 82.99,
    "image": "./imagenes/juegos/Prototype.jpg",
    "description": "Sé Alex Mercer y destruye todo a tu paso. Escala edificios, aplasta enemigos y genera caos como buen anti-héroe.",
    "rating": 4.2,
    "isOffer": true,
    "discount": 15
  },
  {
    "id": 13,
    "name": "Sun Wukong",
    "category": "aventura",
    "platform": ["pc", "ps5", "xbox"],
    "price": 59.99,
    "originalPrice": 69.99,
    "image": "./imagenes/juegos/SunWukong.jpg",
    "description": "Conviértete en el Rey Mono y causa caos por donde vayas. Saltos imposibles, enemigos impredecibles y toneladas de diversión.",
    "rating": 4.3,
    "isOffer": true,
    "discount": 10
  },
  {
    "id": 14,
    "name": "Age of Empires IV",
    "category": "estrategia",
    "platform": ["pc"],
    "price": 99.99,
    "originalPrice": 119.99,
    "image": "./imagenes/juegos/AgeOfEmpiresIV.jpg",
    "description": "Construye imperios, conquista enemigos y planea estrategias. Ideal para quienes aman pensar cada movimiento al detalle.",
    "rating": 4.5,
    "isOffer": true,
    "discount": 15
  },
  {
    "id": 15,
    "name": "Assassin's Creed Mirage",
    "category": "acción",
    "platform": ["pc", "ps5", "xbox"],
    "price": 109.99,
    "originalPrice": 125.99,
    "image": "./imagenes/juegos/AssassinsCreedMirage.jpg",
    "description": "Sé el asesino más sigiloso y domina parkour mientras completas misiones épicas. Historia intensa y retos constantes.",
    "rating": 4.4,
    "isOffer": true,
    "discount": 12
  },
  {
    "id": 16,
    "name": "Baldur's Gate 3",
    "category": "rol",
    "platform": ["pc"],
    "price": 129.99,
    "originalPrice": 145.99,
    "image": "./imagenes/juegos/BaldursGate3.jpg",
    "description": "Dragones, magos y aventuras épicas. Toma decisiones que cambian el mundo y disfruta de combates tácticos intensos.",
    "rating": 4.6,
    "isOffer": true,
    "discount": 10
  },
  {
    "id": 17,
    "name": "Civilization VI",
    "category": "estrategia",
    "platform": ["pc", "switch"],
    "price": 99.99,
    "originalPrice": 114.99,
    "image": "./imagenes/juegos/CivilizationVI.jpg",
    "description": "Construye imperios y conquista rivales. Cada decisión cuenta, y un movimiento mal calculado puede cambiar tu historia.",
    "rating": 4.5,
    "isOffer": true,
    "discount": 15
  },
  {
    "id": 18,
    "name": "Cyberpunk 2077",
    "category": "rol",
    "platform": ["pc", "ps5", "xbox"],
    "price": 129.99,
    "originalPrice": 149.99,
    "image": "./imagenes/juegos/Cyberpunk2077.jpg",
    "description": "Bienvenido a Night City, donde la acción, decisiones y hackeos se mezclan. Explora, lucha y sobrevive en un mundo futurista lleno de caos.",
    "rating": 4.2,
    "isOffer": true,
    "discount": 13
  },
  {
    "id": 19,
    "name": "FIFA 24",
    "category": "deportes",
    "platform": ["pc", "ps5", "xbox"],
    "price": 249.99,
    "originalPrice": 279.99,
    "image": "./imagenes/juegos/FIFA24.jpg",
    "description": "Goles, dribbles imposibles y rivalidades entre amigos. Perfecto para quienes aman fútbol competitivo y acción rápida.",
    "rating": 4.3,
    "isOffer": true,
    "discount": 10
  },
  {
    "id": 20,
    "name": "Hades",
    "category": "rol",
    "platform": ["pc", "switch"],
    "price": 79.99,
    "originalPrice": 92.99,
    "image": "./imagenes/juegos/Hades.jpg",
    "description": "Escapa del inframundo, derrota enemigos poderosos y consigue loot épico. Cada intento es divertido y desafiante.",
    "rating": 4.7,
    "isOffer": true,
    "discount": 15
  },
  {
    "id": 21,
    "name": "Hollow Knight",
    "category": "aventura",
    "platform": ["pc", "switch", "ps4", "xbox"],
    "price": 49.99,
    "originalPrice": 59.99,
    "image": "./imagenes/juegos/HollowKnight.jpg",
    "description": "Explora un mundo subterráneo lleno de insectos, secretos y combates desafiantes. Acción y misterio a cada paso.",
    "rating": 4.8,
    "isOffer": true,
    "discount": 15
  },
  {
    "id": 22,
    "name": "The Witcher 3",
    "category": "rol",
    "platform": ["pc", "ps4", "ps5", "xbox"],
    "price": 99.99,
    "originalPrice": 119.99,
    "image": "./imagenes/juegos/TheWitcher3.jpg",
    "description": "Geralt de Rivia enfrenta monstruos, política y decisiones que cambian todo. Historia profunda y mundo gigantesco para explorar.",
    "rating": 4.9,
    "isOffer": true,
    "discount": 17
  },
  {
    "id": 23,
    "name": "Resident Evil 4 Remake",
    "category": "terror",
    "platform": ["pc", "ps5", "xbox"],
    "price": 89.99,
    "originalPrice": 99.99,
    "image": "./imagenes/juegos/ResidentEvil4Remake.jpg",
    "description": "Acción y terror se mezclan en esta clásica historia de supervivencia. Zombies, tensión y gráficos impresionantes.",
    "rating": 4.7,
    "isOffer": true,
    "discount": 10
  },
  {
    "id": 24,
    "name": "Forza Horizon 5",
    "category": "carreras",
    "platform": ["pc", "xbox"],
    "price": 129.99,
    "originalPrice": 149.99,
    "image": "./imagenes/juegos/ForzaHorizon5.jpg",
    "description": "Corre a toda velocidad por paisajes hermosos de México. Autos increíbles y desafíos que te engancharán por horas.",
    "rating": 4.8,
    "isOffer": true,
    "discount": 13
  },
  {
    "id": 25,
    "name": "Minecraft",
    "category": "sandbox",
    "platform": ["pc", "ps4", "ps5", "xbox", "switch"],
    "price": 29.99,
    "originalPrice": 39.99,
    "image": "./imagenes/juegos/Minecraft.jpg",
    "description": "Construye, explora y sobrevive en un mundo infinito de bloques. Creatividad y aventuras sin límites.",
    "rating": 4.9,
    "isOffer": true,
    "discount": 25
  },
  {
    "id": 26,
    "name": "Overwatch 2",
    "category": "shooter",
    "platform": ["pc", "ps5", "xbox", "switch"],
    "price": 69.99,
    "originalPrice": 79.99,
    "image": "./imagenes/juegos/Overwatch2.jpg",
    "description": "Multijugador dinámico con héroes únicos. Estrategia, coordinación y acción intensa en cada partida.",
    "rating": 4.4,
    "isOffer": true,
    "discount": 12
  },
  {
    "id": 27,
    "name": "Pokémon Scarlet",
    "category": "aventura",
    "platform": ["switch"],
    "price": 79.99,
    "originalPrice": 89.99,
    "image": "./imagenes/juegos/PokemonScarlet.jpg",
    "description": "Explora regiones nuevas, captura Pokémon y enfréntate a entrenadores fuertes. Diversión y nostalgia aseguradas.",
    "rating": 4.5,
    "isOffer": true,
    "discount": 11
  },
  {
    "id": 28,
    "name": "Pokémon Violet",
    "category": "aventura",
    "platform": ["switch"],
    "price": 79.99,
    "originalPrice": 89.99,
    "image": "./imagenes/juegos/PokemonViolet.jpg",
    "description": "Captura Pokémon, explora mundos únicos y reta a entrenadores rivales. Aventura épica para todos los fans.",
    "rating": 4.5,
    "isOffer": true,
    "discount": 11
  },
  {
    "id": 29,
    "name": "Cuphead",
    "category": "plataformas",
    "platform": ["pc", "ps4", "xbox", "switch"],
    "price": 49.99,
    "originalPrice": 59.99,
    "image": "./imagenes/juegos/Cuphead.jpg",
    "description": "Plataformas y jefes imposibles con estilo cartoon clásico. Dificultad desafiante y diversión retro garantizada.",
    "rating": 4.6,
    "isOffer": true,
    "discount": 15
  },
  {
    "id": 30,
    "name": "The Legend of Zelda: Tears of the Kingdom",
    "category": "aventura",
    "platform": ["switch"],
    "price": 129.99,
    "originalPrice": 149.99,
    "image": "./imagenes/juegos/ZeldaTearsOfTheKingdom.jpg",
    "description": "Explora Hyrule, resuelve puzles, y combate enemigos épicos. Aventura inolvidable para fans de Zelda y nuevos jugadores.",
    "rating": 4.9,
    "isOffer": true,
    "discount": 13
  },
  {
    "id": 31,
    "name": "Elden Ring",
    "category": "rol",
    "platform": ["pc", "ps5", "xbox"],
    "price": 119.99,
    "originalPrice": 139.99,
    "image": "./imagenes/juegos/EldenRing.jpg",
    "description": "Mundo abierto brutal y desafiante. Jefes enormes y exploración profunda para quienes aman retos épicos.",
    "rating": 4.9,
    "isOffer": true,
    "discount": 14
  },
  {
    "id": 32,
    "name": "Horizon Forbidden West",
    "category": "acción",
    "platform": ["ps5", "ps4"],
    "price": 129.99,
    "originalPrice": 149.99,
    "image": "./imagenes/juegos/HorizonForbiddenWest.jpg",
    "description": "Aloy regresa con combates espectaculares y robots gigantes. Historia emocionante y exploración impresionante.",
    "rating": 4.8,
    "isOffer": true,
    "discount": 12
  },
  {
    "id": 33,
    "name": "Dead Space Remake",
    "category": "terror",
    "platform": ["pc", "ps5", "xbox"],
    "price": 79.99,
    "originalPrice": 89.99,
    "image": "./imagenes/juegos/DeadSpaceRemake.jpg",
    "description": "Sobrevive en la nave espacial infestada de Necromorfos. Suspense, miedo y acción intensa a cada momento.",
    "rating": 4.7,
    "isOffer": true,
    "discount": 10
  },
  {
    "id": 34,
    "name": "Metroid Dread",
    "category": "aventura",
    "platform": ["switch"],
    "price": 79.99,
    "originalPrice": 89.99,
    "image": "./imagenes/juegos/MetroidDread.jpg",
    "description": "Metroid clásico con acción y exploración. Enfrenta enemigos alienígenas y descubre secretos ocultos.",
    "rating": 4.6,
    "isOffer": true,
    "discount": 11
  },
  {
    "id": 35,
    "name": "Tekken 8",
    "category": "lucha",
    "platform": ["pc", "ps5", "xbox"],
    "price": 89.99,
    "originalPrice": 99.99,
    "image": "./imagenes/juegos/Tekken8.jpg",
    "description": "Lucha uno a uno con gráficos impresionantes y combos devastadores. Rivalidad y emoción en cada round.",
    "rating": 4.5,
    "isOffer": true,
    "discount": 10
  },
  {
    "id": 36,
    "name": "Street Fighter 6",
    "category": "lucha",
    "platform": ["pc", "ps5", "xbox"],
    "price": 79.99,
    "originalPrice": 89.99,
    "image": "./imagenes/juegos/StreetFighter6.jpg",
    "description": "Clásico de pelea actualizado. Nuevos personajes, combos y movimientos especiales que te atraparán.",
    "rating": 4.4,
    "isOffer": true,
    "discount": 11
  },
  {
    "id": 37,
    "name": "NBA 2K24",
    "category": "deportes",
    "platform": ["pc", "ps5", "xbox"],
    "price": 229.99,
    "originalPrice": 249.99,
    "image": "./imagenes/juegos/NBA2K24.jpg",
    "description": "Simulación realista de baloncesto. Dribles, mates y estrategia para los amantes del basket.",
    "rating": 4.3,
    "isOffer": true,
    "discount": 8
  },
  {
    "id": 38,
    "name": "F1 23",
    "category": "carreras",
    "platform": ["pc", "ps5", "xbox"],
    "price": 119.99,
    "originalPrice": 139.99,
    "image": "./imagenes/juegos/F123.jpg",
    "description": "Velocidad, adrenalina y circuitos reales. Conduce como un profesional y compite por el podio.",
    "rating": 4.6,
    "isOffer": true,
    "discount": 14
  },
  {
    "id": 39,
    "name": "The Sims 4",
    "category": "simulación",
    "platform": ["pc", "ps5", "xbox"],
    "price": 69.99,
    "originalPrice": 79.99,
    "image": "./imagenes/juegos/TheSims4.jpg",
    "description": "Crea vidas, casas y historias únicas. Simulación divertida e infinita creatividad.",
    "rating": 4.5,
    "isOffer": true,
    "discount": 12
  },
  {
    "id": 40,
    "name": "Among Us",
    "category": "multijugador",
    "platform": ["pc", "switch", "mobile"],
    "price": 4.99,
    "originalPrice": 9.99,
    "image": "./imagenes/juegos/AmongUs.jpg",
    "description": "Descubre al impostor y sobrevive con tus amigos. Juego social divertido y lleno de tensión.",
    "rating": 4.2,
    "isOffer": true,
    "discount": 50
  },
  {
    "id": 41,
    "name": "Dying Light 2",
    "category": "acción",
    "platform": ["pc", "ps5", "xbox"],
    "price": 99.99,
    "originalPrice": 119.99,
    "image": "./imagenes/juegos/DyingLight2.jpg",
    "description": "Parkour, zombies y decisiones que cambian la historia. Acción intensa y exploración urbana.",
    "rating": 4.3,
    "isOffer": true,
    "discount": 17
  },
  {
    "id": 42,
    "name": "Control",
    "category": "acción",
    "platform": ["pc", "ps5", "xbox"],
    "price": 79.99,
    "originalPrice": 89.99,
    "image": "./imagenes/juegos/Control.jpg",
    "description": "Poderes psíquicos y combates extraños en un mundo surrealista. Historia intrigante y jugabilidad única.",
    "rating": 4.5,
    "isOffer": true,
    "discount": 11
  },
  {
    "id": 43,
    "name": "Death Stranding",
    "category": "aventura",
    "platform": ["pc", "ps5"],
    "price": 99.99,
    "originalPrice": 119.99,
    "image": "./imagenes/juegos/DeathStranding.jpg",
    "description": "Conecta un mundo fracturado mientras transportas cargas peligrosas. Experiencia única y visual impresionante.",
    "rating": 4.4,
    "isOffer": true,
    "discount": 16
  },
  {
    "id": 44,
    "name": "Little Nightmares II",
    "category": "terror",
    "platform": ["pc", "ps5", "xbox", "switch"],
    "price": 49.99,
    "originalPrice": 59.99,
    "image": "./imagenes/juegos/LittleNightmaresII.jpg",
    "description": "Sustos y puzzles en un mundo oscuro y perturbador. Perfecto para quienes disfrutan del terror con estilo.",
    "rating": 4.5,
    "isOffer": true,
    "discount": 15
  },
  {
    "id": 45,
    "name": "Dead by Daylight",
    "category": "terror",
    "platform": ["pc", "ps5", "xbox", "switch"],
    "price": 29.99,
    "originalPrice": 39.99,
    "image": "./imagenes/juegos/DeadByDaylight.jpg",
    "description": "Asesinos y sobrevivientes en partidas llenas de tensión. Estrategia y miedo garantizados.",
    "rating": 4.3,
    "isOffer": true,
    "discount": 25
  },
  {
    "id": 46,
    "name": "Terraria",
    "category": "sandbox",
    "platform": ["pc", "ps5", "xbox", "switch"],
    "price": 24.99,
    "originalPrice": 34.99,
    "image": "./imagenes/juegos/Terraria.jpg",
    "description": "Construye, explora y lucha en un mundo 2D lleno de secretos. Creatividad y aventuras infinitas.",
    "rating": 4.7,
    "isOffer": true,
    "discount": 28
  },
  {
    "id": 47,
    "name": "Valorant",
    "category": "shooter",
    "platform": ["pc"],
    "price": 0,
    "originalPrice": 0,
    "image": "./imagenes/juegos/Valorant.jpg",
    "description": "Shooter táctico en equipo con héroes únicos. Estrategia y puntería precisa en cada ronda.",
    "rating": 4.5,
    "isOffer": false,
    "discount": 0
  },
  {
    "id": 48,
    "name": "League of Legends",
    "category": "multijugador",
    "platform": ["pc"],
    "price": 0,
    "originalPrice": 0,
    "image": "./imagenes/juegos/LoL.jpg",
    "description": "Moba clásico con cientos de campeones. Estrategia, coordinación y partidas llenas de acción.",
    "rating": 4.6,
    "isOffer": false,
    "discount": 0
  },
  {
    "id": 49,
    "name": "Rocket League",
    "category": "deportes",
    "platform": ["pc", "ps5", "xbox", "switch"],
    "price": 19.99,
    "originalPrice": 29.99,
    "image": "./imagenes/juegos/RocketLeague.jpg",
    "description": "Fútbol con autos, velocidad y acrobacias. Competitivo, divertido y fácil de engancharse.",
    "rating": 4.5,
    "isOffer": true,
    "discount": 33
  },
  {
    "id": 50,
    "name": "Splatoon 3",
    "category": "multijugador",
    "platform": ["switch"],
    "price": 79.99,
    "originalPrice": 89.99,
    "image": "./imagenes/juegos/Splatoon3.jpg",
    "description": "Batallas de tinta y acción frenética en equipo. Colorido, rápido y adictivo para todas las edades.",
    "rating": 4.4,
    "isOffer": true,
    "discount": 11
  },
{
    id: 51,
    name: "Dragon Age: Inquisition",
    category: "rpg",
    platform: ["pc", "ps5", "xbox"],
    price: 99.99,
    originalPrice: 119.99,
    image: "./imagenes/juegos/DragonAgeInquisition.jpg",
    description: "Embárcate en una aventura épica donde dragones, traiciones y decisiones que cambian el mundo son el pan de cada día. Ideal para perderse y descubrir que salvar el mundo no es tan fácil como parece.",
    rating: 4.7,
    isOffer: false,
    discount: 0
},
{
    id: 52,
    name: "Persona 5 Royal",
    category: "rpg",
    platform: ["ps5", "ps4"],
    price: 89.99,
    originalPrice: 99.99,
    image: "./imagenes/juegos/Persona5Royal.jpg",
    description: "Lleva una doble vida como estudiante y ladrón de corazones. Historia profunda, batallas por turnos y momentos que te harán reír y llorar al mismo tiempo. Perfecto para los amantes del estilo y el drama.",
    rating: 4.8,
    isOffer: false,
    discount: 0
},
{
    id: 53,
    name: "Octopath Traveler",
    category: "rpg",
    platform: ["switch", "pc"],
    price: 79.99,
    originalPrice: 89.99,
    image: "./imagenes/juegos/OctopathTraveler.jpg",
    description: "Ocho historias, ocho héroes y toneladas de pixel art hermoso. Prepárate para turnos estratégicos y giros argumentales que te mantendrán pegado a la pantalla.",
    rating: 4.6,
    isOffer: false,
    discount: 0
},
{
    id: 54,
    name: "Tales of Arise",
    category: "rpg",
    platform: ["pc", "ps5", "xbox"],
    price: 109.99,
    originalPrice: 129.99,
    image: "./imagenes/juegos/TalesOfArise.jpg",
    description: "Un mundo vibrante, combates dinámicos y personajes que se roban tu corazón. Aventuras y emociones al máximo para quienes aman la acción y la narrativa.",
    rating: 4.7,
    isOffer: false,
    discount: 0
},
{
    id: 55,
    name: "Ni no Kuni II: Revenant Kingdom",
    category: "rpg",
    platform: ["pc", "ps5", "switch"],
    price: 89.99,
    originalPrice: 99.99,
    image: "./imagenes/juegos/NiNoKuniII.jpg",
    description: "Un reino encantador lleno de magia, criaturas adorables y un viaje que te hará sentir niño otra vez. Para RPG lovers que aman historia y aventuras coloridas.",
    rating: 4.5,
    isOffer: false,
    discount: 0
},

{
    id: 56,
    name: "Devil May Cry 5",
    category: "accion",
    platform: ["pc", "ps5", "xbox"],
    price: 99.99,
    originalPrice: 119.99,
    image: "./imagenes/juegos/DevilMayCry5.jpg",
    description: "Combos locos, demonios gigantes y estilo puro. Prepárate para sentirte el rey del hack and slash mientras luces tus mejores jugadas.",
    rating: 4.8,
    isOffer: false,
    discount: 0
},
{
    id: 57,
    name: "Bayonetta 3",
    category: "accion",
    platform: ["switch"],
    price: 119.99,
    originalPrice: 139.99,
    image: "./imagenes/juegos/Bayonetta3.jpg",
    description: "Magia, armas imposibles y movimientos que desafían la física. Acción exagerada y diversión garantizada, solo para quienes aman el caos estilizado.",
    rating: 4.7,
    isOffer: false,
    discount: 0
},
{
    id: 58,
    name: "Sekiro: Shadows Die Twice",
    category: "accion",
    platform: ["pc", "ps5", "xbox"],
    price: 99.99,
    originalPrice: 119.99,
    image: "./imagenes/juegos/Sekiro.jpg",
    description: "Duros combates, jefes que parecen imposibles y un Japón feudal bellamente recreado. Perfecto para los que buscan acción que desafía tus reflejos y paciencia.",
    rating: 4.9,
    isOffer: false,
    discount: 0
}

];
// Configuración de la aplicación
const appConfig = {
    currency: 'S/',
    itemsPerPage: 8,
    maxCartItems: 99
};

// Función para obtener juegos por categoría
function getGamesByCategory(category) {
    if (category === 'all') return gamesDatabase;
    return gamesDatabase.filter(game => game.category === category);
}

// Función para obtener juegos por plataforma
function getGamesByPlatform(platform) {
    if (platform === 'all') return gamesDatabase;
    return gamesDatabase.filter(game => game.platform.includes(platform));
}

// Función para obtener juegos por rango de precio
function getGamesByPriceRange(range) {
    if (range === 'all') return gamesDatabase;
    
    const [min, max] = range.split('-').map(p => p.replace('+', ''));
    const minPrice = parseFloat(min);
    const maxPrice = max ? parseFloat(max) : Infinity;
    
    return gamesDatabase.filter(game => 
        game.price >= minPrice && game.price <= maxPrice
    );
}

// Función para obtener ofertas
function getOffers() {
    return gamesDatabase.filter(game => game.isOffer);
}

// Función para buscar juegos
function searchGames(query) {
    const searchTerm = query.toLowerCase();
    return gamesDatabase.filter(game => 
        game.name.toLowerCase().includes(searchTerm) ||
        game.description.toLowerCase().includes(searchTerm) ||
        game.category.toLowerCase().includes(searchTerm)
    );
}

