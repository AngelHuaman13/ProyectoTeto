const PORTADA_POR_DEFECTO = 'Logo/Video.webp';   // imagen para videos sin portada

const lista = document.getElementById('lista');
const contCategorias = document.getElementById('categorias');
const buscador = document.getElementById('buscador');
const vacio = document.getElementById('vacio');
const extra = document.getElementById('extra');
const secDestacado = document.getElementById('destacado');
const secRuta = document.getElementById('ruta');

// Si videos.js no cargó, lo avisa en pantalla en vez de quedar vacío
if (typeof VIDEOS === 'undefined' || typeof GRUPOS === 'undefined') {
  lista.textContent = 'No se pudo cargar videos.js. Pulsa F12 y revisa la pestaña Consola.';
  throw new Error('videos.js no cargó');
}

// Bloques opcionales: si faltan en videos.js, la web sigue funcionando
const DATOS_RUTAS = typeof RUTAS !== 'undefined' ? RUTAS : {};
const DATOS_SALON = typeof SALON !== 'undefined' ? SALON : [];
const TEXTO_PROXIMO = typeof PROXIMO !== 'undefined' ? PROXIMO : '';

let categoriaActual = 'Todos';
let hayDestacado = false;

// Si un video usa una categoría o serie que no está en GRUPOS, se agrega sola
VIDEOS.forEach(v => {
  const g = v.serie || 'Videos sueltos';
  if (!GRUPOS[v.categoria]) GRUPOS[v.categoria] = [];
  if (!GRUPOS[v.categoria].includes(g)) GRUPOS[v.categoria].push(g);
});

function crearCard(v) {
  const a = document.createElement('a');
  a.className = 'card';
  a.href = v.link; a.target = '_blank'; a.rel = 'noopener';
  if (!v.portada) a.classList.add('por-defecto');
  const img = document.createElement('img');
  img.src = v.portada ? encodeURI(v.portada) : PORTADA_POR_DEFECTO;
  img.alt = 'Portada de ' + v.titulo; img.loading = 'lazy';
  img.onerror = () => a.classList.add('sin-portada');
  const info = document.createElement('div'); info.className = 'info';
  const h = document.createElement('h3'); h.textContent = v.titulo;
  info.append(h); a.append(img, info);

  if (v.nuevo) {
    const n = document.createElement('span');
    n.className = 'nuevo'; n.textContent = 'Nuevo';
    a.append(n);
  }
  return a;
}

// ===== VIDEO DESTACADO (solo en la vista "Todos") =====
function dibujarDestacado() {
  const d = VIDEOS.find(v => v.destacado);
  if (!d) return;
  hayDestacado = true;

  const texto = document.createElement('div');
  texto.className = 'destacado-texto';
  const etiqueta = document.createElement('span');
  etiqueta.className = 'etiqueta'; etiqueta.textContent = 'Video destacado';
  const h = document.createElement('h2'); h.textContent = d.titulo;
  const p = document.createElement('p'); p.textContent = d.serie || d.categoria;
  const b = document.createElement('a');
  b.className = 'btn main'; b.href = d.link; b.target = '_blank'; b.rel = 'noopener';
  b.textContent = 'Ver en TikTok';
  texto.append(etiqueta, h, p, b);
  secDestacado.append(crearCard(d), texto);
}

// ===== RUTA (solo en la categoría que la tenga) =====
function dibujarRuta(buscando) {
  const r = DATOS_RUTAS[categoriaActual];
  secRuta.replaceChildren();
  if (!r || buscando) { secRuta.hidden = true; return; }

  const h = document.createElement('h2'); h.textContent = r.titulo;
  const ol = document.createElement('ol'); ol.className = 'pasos';
  r.hitos.forEach(x => {
    const li = document.createElement('li');
    if (x.meta) li.className = 'meta';
    const n = document.createElement('strong'); n.textContent = x.nombre;
    const e = document.createElement('span');
    e.textContent = [x.estado, x.fecha].filter(Boolean).join(' · ');
    li.append(n, e); ol.append(li);
  });
  secRuta.append(h, ol);
  secRuta.hidden = false;
}

function actualizarExtra() {
  const buscando = buscador.value.trim() !== '';
  secDestacado.hidden = !(hayDestacado && categoriaActual === 'Todos' && !buscando);
  dibujarRuta(buscando);
  extra.hidden = secDestacado.hidden && secRuta.hidden;
}

// ===== LISTA DE VIDEOS =====
function mostrar() {
  const q = buscador.value.trim().toLowerCase();
  const categorias = categoriaActual === 'Todos' ? Object.keys(GRUPOS) : [categoriaActual];
  const bloques = [];

  categorias.forEach(cat => {
    GRUPOS[cat].forEach(grupo => {
      const videos = VIDEOS.filter(v =>
        v.categoria === cat &&
        (v.serie || 'Videos sueltos') === grupo &&
        [v.titulo, cat, grupo].join(' ').toLowerCase().includes(q));

      if (q && videos.length === 0) return;

      const sec = document.createElement('div'); sec.className = 'grupo';
      const t = document.createElement('h3'); t.className = 'grupo-titulo';
      t.textContent = categoriaActual === 'Todos' ? cat + ' · ' + grupo : grupo;

      if (videos.length > 0) {
        const cuenta = document.createElement('span');
        cuenta.className = 'contador';
        cuenta.textContent = videos.length + (videos.length === 1 ? ' video' : ' videos');
        t.append(cuenta);
      }
      sec.append(t);

      if (videos.length === 0) {
        const p = document.createElement('p'); p.className = 'proximamente';
        p.textContent = 'Próximamente';
        sec.append(p);
      } else {
        const grid = document.createElement('div'); grid.className = 'lista';
        grid.append(...videos.map(crearCard));
        sec.append(grid);
      }
      bloques.push(sec);
    });
  });

  lista.replaceChildren(...bloques);
  vacio.hidden = bloques.length > 0;
  actualizarExtra();
}

function dibujarCategorias() {
  const nombres = ['Todos', ...Object.keys(GRUPOS)];
  contCategorias.replaceChildren(...nombres.map(nombre => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn' + (nombre === categoriaActual ? ' activo' : '');
    b.textContent = nombre;
    b.onclick = () => { categoriaActual = nombre; dibujarCategorias(); mostrar(); };
    return b;
  }));
}

// ===== SALÓN DE LA FAMA =====
function dibujarSalon() {
  const sec = document.getElementById('salon');
  const cont = document.getElementById('salon-lista');
  const items = [...DATOS_SALON].sort((a, b) => a.puesto - b.puesto);
  sec.hidden = items.length === 0;

  cont.replaceChildren(...items.map(d => {
    const card = document.createElement('article');
    card.className = 'donador puesto-' + (d.puesto <= 3 ? d.puesto : 'otro');

    function sinFoto() {
      const ph = document.createElement('div');
      ph.className = 'sin-foto';
      ph.textContent = d.puesto === 1 ? '👑' : '★';
      return ph;
    }

    if (d.foto) {
      const img = document.createElement('img');
      img.src = encodeURI(d.foto);
      img.alt = 'Foto de ' + d.nombre;
      img.onerror = () => {
        console.warn('No se encontró la foto del salón:', d.foto);
        img.replaceWith(sinFoto());
      };
      card.append(img);
    } else {
      card.append(sinFoto());
    }

    const txt = document.createElement('div');
    const etq = document.createElement('span');
    etq.className = 'etiqueta-oro';
    etq.textContent = (d.puesto === 1 ? '👑 ' : '') + (d.titulo || 'Top ' + d.puesto);
    const n = document.createElement('h3');
    n.textContent = d.nombre;
    txt.append(etq, n);

    if (d.detalle) {
      const p = document.createElement('p');
      p.textContent = d.detalle;
      txt.append(p);
    }
    card.append(txt);
    return card;
  }));
}

// ===== PRÓXIMO VIDEO =====
function dibujarProximo() {
  const cont = document.getElementById('proximo');
  if (!TEXTO_PROXIMO) return;

  const etq = document.createElement('span');
  etq.className = 'etiqueta'; etq.textContent = 'Próximo video';
  const txt = document.createElement('strong');
  txt.textContent = TEXTO_PROXIMO;
  const b = document.createElement('a');
  b.className = 'btn';
  b.href = 'https://discord.gg/wE65eaHNh'; b.target = '_blank'; b.rel = 'noopener';
  b.textContent = 'Opina en Discord';

  cont.append(etq, txt, b);
  cont.hidden = false;
}

// ===== CONTADOR DE VIDEOS Y SERIES =====
function dibujarEstadisticas() {
  const series = new Set(VIDEOS.filter(v => v.serie).map(v => v.serie)).size;
  document.getElementById('estadisticas').textContent =
    VIDEOS.length + ' videos · ' + series + (series === 1 ? ' serie' : ' series');
}

// ===== ARRANQUE =====
buscador.addEventListener('input', mostrar);
dibujarProximo();
dibujarEstadisticas();
dibujarDestacado();
dibujarCategorias();
mostrar();
dibujarSalon();

// ===== APARICIÓN SUAVE AL BAJAR =====
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(entradas => {
    entradas.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.1 });

  const preparar = () => {
    document.querySelectorAll('#lista .grupo, #lista .card, .historia, .salon, .discord').forEach(el => {
      if (!el.classList.contains('reveal')) { el.classList.add('reveal'); io.observe(el); }
    });
  };
  new MutationObserver(preparar).observe(lista, { childList: true, subtree: true });
  preparar();
}

// ===== VOLVER ARRIBA =====
const botonArriba = document.getElementById('arriba');
window.addEventListener('scroll', () => {
  botonArriba.classList.toggle('mostrar', window.scrollY > 600);
}, { passive: true });
botonArriba.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });

// ===== COMPARTIR LA WEB =====
const botonCompartir = document.getElementById('compartir');
botonCompartir.onclick = async () => {
  const datos = { title: document.title, url: location.href.split('#')[0] };
  try {
    if (navigator.share) {
      await navigator.share(datos);
    } else {
      await navigator.clipboard.writeText(datos.url);
      botonCompartir.textContent = '¡Link copiado!';
      setTimeout(() => { botonCompartir.textContent = 'Compartir mi web'; }, 2000);
    }
  } catch (e) { /* el usuario canceló */ }
};

// ===== ATAJO: "/" ENFOCA EL BUSCADOR =====
document.addEventListener('keydown', e => {
  if (e.key === '/' && document.activeElement !== buscador) {
    e.preventDefault();
    buscador.focus();
  }
});