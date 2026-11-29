// Grupos de cada categoría, en el orden en que se muestran.
const GRUPOS = {
  "League of Legends": ["Subiendo a Master", "Subiendo a Challenger", "Videos sueltos"]
};

// AQUÍ AGREGAS TUS VIDEOS. Copia una línea, pégala debajo y cambia los datos.
// portada: ruta de la imagen (carpeta/archivo). Déjalo "" para usar la imagen por defecto.
const VIDEOS = [
  // --- League of Legends · Subiendo a Master ---
  { titulo: "Día 1", categoria: "League of Legends", serie: "Subiendo a Master", portada: "SubiendoaMaster/dia 1 master.jpg", link: "https://www.tiktok.com/@jumpiteodia/video/7687706539209084168" },
  { titulo: "Día 2", categoria: "League of Legends", serie: "Subiendo a Master", portada: "SubiendoaMaster/DIA_2.png", link: "https://www.tiktok.com/@jumpiteodia/video/7699721884463680786" },
  { titulo: "Día 3", categoria: "League of Legends", serie: "Subiendo a Master", portada: "SubiendoaMaster/DIA_3.png", nuevo: true, destacado: true, link: "https://www.tiktok.com/@jumpiteodia/video/7699720904338640134" },

  // --- League of Legends · Subiendo a Challenger ---
  { titulo: "Día 1", categoria: "League of Legends", serie: "Subiendo a Challenger", portada: "SubiendoaChallenger/DIA1.png", link: "https://www.tiktok.com/@jumpiteodia/video/7613143309447384340" },
  { titulo: "Día 2", categoria: "League of Legends", serie: "Subiendo a Challenger", portada: "SubiendoaChallenger/dia2.png", link: "https://www.tiktok.com/@jumpiteodia/video/7613505839625735444" },
  { titulo: "Día 3", categoria: "League of Legends", serie: "Subiendo a Challenger", portada: "SubiendoaChallenger/dia3.png", link: "https://www.tiktok.com/@jumpiteodia/video/7613903672510106901" },
  { titulo: "Día 4", categoria: "League of Legends", serie: "Subiendo a Challenger", portada: "SubiendoaChallenger/dia4.png", link: "https://www.tiktok.com/@jumpiteodia/video/7614294300200815892" },
  { titulo: "Día 5", categoria: "League of Legends", serie: "Subiendo a Challenger", portada: "SubiendoaChallenger/dia5.png", link: "https://www.tiktok.com/@jumpiteodia/video/7618337524355960084" },
  { titulo: "Día 6", categoria: "League of Legends", serie: "Subiendo a Challenger", portada: "SubiendoaChallenger/DIA6.png", link: "https://www.tiktok.com/@jumpiteodia/video/7619431050292251924" },
  { titulo: "Día 7", categoria: "League of Legends", serie: "Subiendo a Challenger", portada: "SubiendoaChallenger/DIA7.png", link: "https://www.tiktok.com/@jumpiteodia/video/7623456159302880520" },
  { titulo: "Día 8", categoria: "League of Legends", serie: "Subiendo a Challenger", portada: "SubiendoaChallenger/dia8.png", link: "https://www.tiktok.com/@jumpiteodia/video/7628683894451129607" },
  { titulo: "Día 9", categoria: "League of Legends", serie: "Subiendo a Challenger", portada: "SubiendoaChallenger/DIA9.png", link: "https://www.tiktok.com/@jumpiteodia/video/7639102120808942866" },

  // --- League of Legends · videos sueltos ---
  { titulo: "Los tips que me llevaron a Maestro", categoria: "League of Legends", portada: "", link: "https://www.tiktok.com/@jumpiteodia/video/7609090241072237842" },
  { titulo: "Jugar con amigos y jugar solo", categoria: "League of Legends", portada: "", link: "https://www.tiktok.com/@jumpiteodia/video/7643123854549896469" },
  { titulo: "Master vs Challenger", categoria: "League of Legends", portada: "", link: "https://www.tiktok.com/@jumpiteodia/video/7621047455299144968" },
  { titulo: "Un día normal en Diamante", categoria: "League of Legends", portada: "", link: "https://www.tiktok.com/@jumpiteodia/video/7603106764317297941" },
  { titulo: "URF: mis mejores momentos", categoria: "League of Legends", portada: "", link: "https://www.tiktok.com/@jumpiteodia/video/7604289222358437141" },
  { titulo: "Cada vez más cerca de Maestro · Parte 1", categoria: "League of Legends", portada: "", link: "https://www.tiktok.com/@jumpiteodia/video/7605424635135528193" },
  { titulo: "Subiendo a Maestro · Parte 2", categoria: "League of Legends", portada: "", link: "https://www.tiktok.com/@jumpiteodia/video/7606144435042274577" },
  { titulo: "Mi primer directo de TikTok", categoria: "League of Legends", portada: "", link: "https://www.tiktok.com/@jumpiteodia/video/7606782785746914576" },
  { titulo: "Infiltrado en Platino", categoria: "League of Legends", portada: "", link: "https://www.tiktok.com/@jumpiteodia/video/7607728131448769810" },
  { titulo: "Soy la Roca · Parte 1", categoria: "League of Legends", portada: "", link: "https://www.tiktok.com/@jumpiteodia/video/7610300961239633173" },
  { titulo: "Soy la Roca · Parte 2", categoria: "League of Legends", portada: "", link: "https://www.tiktok.com/@jumpiteodia/video/7610673096411974932" },
  { titulo: "Trolleando con Rumble", categoria: "League of Legends", portada: "", link: "https://www.tiktok.com/@jumpiteodia/video/7628467083323444498" }
];

// SALÓN DE LA FAMA. Copia una línea para agregar a alguien más.
// puesto: 1 = oro, 2 = plata, 3 = bronce, 4 o más = normal
// foto: ruta de la imagen (déjala "" si no tiene)
// detalle: texto opcional debajo del nombre
const SALON = [
  { puesto: 1, titulo: "Top 1 donador", nombre: "♣↓Yax18uwu↑♣", foto: "Logo/Yax18uwu.png", detalle: "Gracias por estar siempre ahí" }
];

// Extras de cada categoría. Solo se muestran al elegir esa categoría.
const RUTAS = {
  "League of Legends": {
    titulo: "Mi ruta en LoL",
    hitos: [
      { nombre: "Oro IV",     fecha: "", estado: "Logrado" },
      { nombre: "Diamante 2", fecha: "", estado: "Logrado" },
      { nombre: "Master",     fecha: "", estado: "Logrado" },
      { nombre: "Challenger", fecha: "", estado: "Objetivo", meta: true }
    ]
  }
};

// PRÓXIMO VIDEO: escribe aquí lo que viene. Déjalo vacío ("") para ocultar el banner.
// Ejemplo: "Mañana: Día 4 de Subiendo a Master"
const PROXIMO = "";