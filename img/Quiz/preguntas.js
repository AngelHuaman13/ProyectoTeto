// Cuántas preguntas salen en cada partida (se eligen al azar del banco de abajo)
const PREGUNTAS_POR_PARTIDA = 8;

// PREGUNTAS. Para agregar una, copia un bloque { ... } y cambia los datos.
// correcta: posición de la respuesta correcta en "opciones" (0 = la primera, 1 = la segunda...)
// dato: frase que aparece después de responder (opcional)
const PREGUNTAS = [
  {
    pregunta: "¿Cómo se llama el personaje que es la mascota de la web?",
    opciones: ["Hatsune Miku", "Kasane Teto", "Rin Kagamine", "Megurine Luka"],
    correcta: 1,
    dato: "Es Kasane Teto, la cara del canal."
  },
  {
    pregunta: "¿Cuál es mi usuario en TikTok?",
    opciones: ["@jumperteodia", "@jumpiteodia", "@jumpyteodia", "@jumperodia"],
    correcta: 1,
    dato: "Se escribe con «i»: @jumpiteodia."
  },
  {
    pregunta: "¿Cuál es el juego principal de mi contenido?",
    opciones: ["Fortnite", "Valorant", "League of Legends", "Minecraft"],
    correcta: 2,
    dato: "League of Legends, con mis rangos y mis series."
  },
  {
    pregunta: "¿Cuál de estas series existe en mi canal?",
    opciones: ["Subiendo a Master", "Camino a Radiante", "Rumbo a Hierro", "Directo a Bronce"],
    correcta: 0,
    dato: "«Subiendo a Master», día por día."
  },
  {
    pregunta: "¿En qué rango celebré con «Ya estamos en…»?",
    opciones: ["Plata 1", "Oro IV", "Diamante 2", "Esmeralda 4"],
    correcta: 2,
    dato: "Diamante 2."
  },
  {
    pregunta: "¿Cómo se llamó el evento que hice en Halloween?",
    opciones: ["Noche de Máscaras", "Carrera de Calabazas", "Torneo de Zombis", "Fiesta de Disfraces"],
    correcta: 0,
    dato: "La Noche de Máscaras de Halloween."
  },
  {
    pregunta: "¿A qué equipo de eFootball dirijo como DT?",
    opciones: ["Barcelona", "Real Madrid", "Liverpool", "Manchester City"],
    correcta: 1,
    dato: "Soy el nuevo DT del Real Madrid."
  },
  {
    pregunta: "¿Cuál de estos juegos he jugado en mi canal?",
    opciones: ["Left 4 Dead 2", "Fortnite", "FIFA 23", "Among Us"],
    correcta: 0,
    dato: "Left 4 Dead 2, hasta el final de la campaña."
  },
  {
    pregunta: "¿Cuál es el nombre de mi canal de YouTube?",
    opciones: ["@JumperTeOdio", "@JumpiTeOdia", "@TeOdiaJumper", "@JumpiTeAma"],
    correcta: 1,
    dato: "Es @JumpiTeOdia."
  },
  {
    pregunta: "¿Dónde puedes chatear conmigo y con la comunidad?",
    opciones: ["Telegram", "Slack", "Discord", "Reddit"],
    correcta: 2,
    dato: "En el Discord, con el enlace en la web."
  },
  {
    pregunta: "¿Cómo se llama mi serie hacia el rango más alto, Challenger?",
    opciones: ["Camino a Radiante", "Subiendo a Challenger", "Rumbo a la Cima", "Directo a Rey"],
    correcta: 1,
    dato: "«Subiendo a Challenger»."
  },
  {
    pregunta: "¿Qué color predomina en mi banner y en mi web?",
    opciones: ["Verde", "Azul", "Amarillo", "Rojo"],
    correcta: 3,
    dato: "Rojo y negro, los colores de Teto."
  }
];

// RESULTADOS. Se elige el primero cuyo "minimo" de aciertos se alcance (de mayor a menor).
// Las fotos están en img/, una carpeta más arriba que este archivo (por eso lleva "../").
const RESULTADOS = [
  {
    minimo: 7,
    imagen: "../Tetofeliz.jpg",
    emoji: "👑",
    titulo: "¡Conoces muy bien al creador!",
    texto: "Eres un verdadero fan de JumperTeOdia. Presume tu resultado en el Discord."
  },
  {
    minimo: 4,
    imagen: "../Tetomedio.jpg",
    emoji: "😄",
    titulo: "Más o menos me conoces",
    texto: "Vas por buen camino. Mira mis videos y vuelve a intentarlo."
  },
  {
    minimo: 0,
    imagen: "../tetocry.jpg",
    emoji: "😅",
    titulo: "Todavía no me conoces",
    texto: "No pasa nada, estás a tiempo. Mira mis series y vuelve a intentarlo."
  }
];