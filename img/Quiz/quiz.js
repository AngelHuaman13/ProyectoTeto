const $ = id => document.getElementById(id);

if (typeof PREGUNTAS === 'undefined' || typeof RESULTADOS === 'undefined') {
  $('inicio').textContent = 'No se pudo cargar preguntas.js. Pulsa F12 y revisa la Consola.';
  throw new Error('preguntas.js no cargó');
}

// Cuántas preguntas salen en cada partida (se cambia en preguntas.js)
const POR_PARTIDA = typeof PREGUNTAS_POR_PARTIDA !== 'undefined' ? PREGUNTAS_POR_PARTIDA : 8;

let orden = [], actual = 0, aciertos = 0, respondida = false;

function mezclar(lista) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function empezar() {
  orden = mezclar(PREGUNTAS).slice(0, POR_PARTIDA);
  actual = 0; aciertos = 0;
  $('inicio').hidden = true;
  $('final').hidden = true;
  $('juego').hidden = false;
  mostrarPregunta();
}

function mostrarPregunta() {
  const p = orden[actual];
  respondida = false;
  $('contador').textContent = 'Pregunta ' + (actual + 1) + ' de ' + orden.length;
  $('barra').style.width = (actual / orden.length * 100) + '%';
  $('pregunta').textContent = p.pregunta;
  $('feedback').textContent = '';
  $('siguiente').hidden = true;

  const opciones = mezclar(p.opciones.map((texto, i) => ({ texto, ok: i === p.correcta })));
  $('opciones').replaceChildren(...opciones.map(o => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'opcion';
    b.textContent = o.texto;
    b.dataset.ok = o.ok ? '1' : '0';
    b.onclick = () => responder(b, o.ok, p);
    return b;
  }));
}

function responder(boton, ok, p) {
  if (respondida) return;
  respondida = true;
  if (ok) aciertos++;

  document.querySelectorAll('#opciones .opcion').forEach(b => {
    b.disabled = true;
    if (b.dataset.ok === '1') b.classList.add('correcta');
  });
  if (!ok) boton.classList.add('incorrecta');

  $('feedback').textContent = (ok ? '¡Correcto! ' : 'Casi. ') + (p.dato || '');
  $('siguiente').textContent = actual === orden.length - 1 ? 'Ver resultado' : 'Siguiente';
  $('siguiente').hidden = false;
  $('siguiente').focus();
}

function siguiente() {
  actual++;
  if (actual < orden.length) mostrarPregunta();
  else mostrarFinal();
}

function resultadoActual() {
  return [...RESULTADOS].sort((a, b) => b.minimo - a.minimo).find(r => aciertos >= r.minimo);
}

// ===== RÉCORD PERSONAL (se guarda solo en el navegador de cada persona) =====
function guardarRecord() {
  const el = $('final-record');
  if (!el) return;
  const clave = 'quizRecordJumper';
  let anterior = 0;
  try { anterior = parseInt(localStorage.getItem(clave), 10) || 0; } catch (e) { /* sin almacenamiento */ }

  const nuevo = aciertos > anterior;
  if (nuevo) { try { localStorage.setItem(clave, String(aciertos)); } catch (e) { /* sin almacenamiento */ } }

  el.className = 'record' + (nuevo ? ' nuevo-record' : '');
  el.textContent = nuevo ? '🏆 ¡Nuevo récord!' : 'Tu récord: ' + anterior + '/' + orden.length;
}

// ===== CONFETI =====
function confeti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const colores = ['#ff1744', '#ffc83d', '#ff5c7a', '#ffffff'];
  for (let i = 0; i < 70; i++) {
    const c = document.createElement('span');
    c.className = 'confeti';
    c.style.left = Math.random() * 100 + 'vw';
    c.style.background = colores[i % colores.length];
    c.style.animationDuration = (2 + Math.random() * 2.5) + 's';
    c.style.animationDelay = (Math.random() * 0.8) + 's';
    document.body.append(c);
    setTimeout(() => c.remove(), 5500);
  }
}

function mostrarFinal() {
  const r = resultadoActual();
  $('barra').style.width = '100%';
  $('juego').hidden = true;
  $('final').hidden = false;

  const img = $('final-img');
  img.hidden = false;
  img.alt = r.titulo;
  img.onerror = () => { img.hidden = true; };
  img.src = encodeURI(r.imagen);

  $('final-titulo').textContent = (r.emoji ? r.emoji + ' ' : '') + r.titulo;
  $('final-puntaje').textContent = aciertos + ' de ' + orden.length + ' aciertos';
  $('final-texto').textContent = r.texto;

  guardarRecord();

  // Confeti solo con el mejor resultado
  const mejor = Math.max(...RESULTADOS.map(x => x.minimo));
  if (r.minimo === mejor) confeti();
}

async function compartir() {
  const r = resultadoActual();
  const texto = 'Saqué ' + aciertos + '/' + orden.length + ' en el quiz de JumperTeOdia: «' + r.titulo + '». ¿Cuánto lo conoces tú?';
  const url = location.href.split('#')[0];
  const btn = $('compartir-quiz');
  const aviso = msg => {
    btn.textContent = msg;
    setTimeout(() => { btn.textContent = 'Compartir resultado'; }, 2500);
  };

  // En celular abre el menú de compartir
  const esCelular = /Android|iPhone|iPad/i.test(navigator.userAgent);
  if (navigator.share && esCelular) {
    try { await navigator.share({ title: document.title, text: texto, url }); } catch (e) { /* canceló */ }
    return;
  }

  // En PC copia el texto y avisa
  try {
    await navigator.clipboard.writeText(texto + ' ' + url);
    aviso('¡Copiado! Pégalo en Discord');
  } catch (e) {
    window.prompt('Copia este texto y compártelo:', texto + ' ' + url);
  }
}

$('empezar').onclick = empezar;
$('siguiente').onclick = siguiente;
$('repetir').onclick = empezar;
$('compartir-quiz').onclick = compartir;