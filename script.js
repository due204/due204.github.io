// script.js
'use strict';

/* ------------------------------------------------------------------ */
/* Configuración                                                      */
/* ------------------------------------------------------------------ */

const USER = 'due204';
const PROMPT = `${USER}@debian:~$`;
const CV_PATH = 'src/cv.pdf';
const CV_DOWNLOAD_NAME = 'Corach_Walter_CV.pdf';
const BINARY_FILES = ['cv.pdf'];
const LANGS = ['es', 'en'];
const THEME_NAMES = ['green', 'amber', 'white'];
// Se aceptan los nombres de tema en español e inglés (sin tildes).
const THEME_ALIASES = {
  verde: 'green', green: 'green',
  ambar: 'amber', amber: 'amber',
  blanco: 'white', white: 'white',
};
const URL_PATTERN = /https?:\/\/[^\s]+/g;
const MAX_HISTORY = 100;

// Las URLs se leen del contenido para no tenerlas duplicadas.
const PROJECT_URLS = FILES.es.projects.match(URL_PATTERN);
const CONTACT_URLS = FILES.es.contact.match(URL_PATTERN);
const GITHUB_URL = CONTACT_URLS.find((url) => url.includes('github.com'));
const LINKEDIN_URL = CONTACT_URLS.find((url) => url.includes('linkedin.com'));

/* ------------------------------------------------------------------ */
/* Almacenamiento (puede fallar: modo privado, file://, etc.)         */
/* ------------------------------------------------------------------ */

const store = {
  get(area, key) {
    try {
      return window[area].getItem(key);
    } catch {
      return null;
    }
  },
  set(area, key, value) {
    try {
      window[area].setItem(key, value);
    } catch {
      /* si no se puede guardar, la terminal sigue funcionando igual */
    }
  },
};

/* ------------------------------------------------------------------ */
/* Idioma                                                             */
/* ------------------------------------------------------------------ */

let lang = store.get('localStorage', 'lang');
if (!LANGS.includes(lang)) {
  lang = (navigator.language || '').toLowerCase().startsWith('es') ? 'es' : 'en';
}

// Devuelve el texto de la interfaz en el idioma actual (o lo calcula si es una función).
function t(key, ...args) {
  const value = UI[lang][key];
  return typeof value === 'function' ? value(...args) : value;
}

/* ------------------------------------------------------------------ */
/* Referencias al DOM                                                 */
/* ------------------------------------------------------------------ */

const terminal = document.querySelector('.terminal');
const output = document.getElementById('output');
const input = document.getElementById('commandInput');
const cursor = document.getElementById('cursor');
const measure = document.getElementById('measure');
document.getElementById('promptLabel').textContent = PROMPT;

/* ------------------------------------------------------------------ */
/* Helpers de salida                                                  */
/* ------------------------------------------------------------------ */

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function link(href, text = href) {
  const a = el('a', '', text);
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  return a;
}

// Convierte URLs y emails de un texto en links, sin tocar innerHTML:
// el resto del texto se inserta como nodo de texto, así que no hay riesgo de XSS.
const TOKEN = /https?:\/\/[^\s]+|[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g;

function linkify(text) {
  const fragment = document.createDocumentFragment();
  let last = 0;
  for (const match of text.matchAll(TOKEN)) {
    let token = match[0];
    const trailing = token.match(/[.,;:)]+$/);
    if (trailing) token = token.slice(0, -trailing[0].length);
    fragment.append(text.slice(last, match.index));
    fragment.append(token.includes('://') ? link(token) : link(`mailto:${token}`, token));
    last = match.index + token.length;
  }
  fragment.append(text.slice(last));
  return fragment;
}

function scrollToBottom() {
  terminal.scrollTop = terminal.scrollHeight;
}

// Agrega la línea del comando y su resultado (texto o nodo) al historial visible.
function addEntry(commandLine, result) {
  const entry = el('div', 'entry');

  const line = el('div', 'cmdline');
  line.append(el('span', 'ps1', PROMPT), ' ', commandLine);
  entry.append(line);

  if (result !== undefined && result !== '') {
    const body = el('div', 'result');
    body.append(typeof result === 'string' ? linkify(result) : result);
    entry.append(body);
  }

  output.append(entry);
  scrollToBottom();
}

// Abre una URL en otra pestaña y deja un link por si el navegador bloquea el popup.
function openUrl(url, what, linkText = url) {
  window.open(url, '_blank', 'noopener');
  const message = el('span');
  message.append(t('opening', what), ' ', t('openFallback'), ' ', link(url, linkText));
  return message;
}

/* ------------------------------------------------------------------ */
/* Archivos virtuales (para ls / cat)                                 */
/* ------------------------------------------------------------------ */

const FILE_KEYS = Object.keys(FILES.es);

// Nombre del archivo (en cualquier idioma, sin .txt) -> clave interna
const fileLookup = new Map();
for (const key of FILE_KEYS) {
  fileLookup.set(key, key);
  for (const l of LANGS) fileLookup.set(UI[l].files[key], key);
}

const fileNames = () => [...FILE_KEYS.map((key) => `${UI[lang].files[key]}.txt`), ...BINARY_FILES];

/* ------------------------------------------------------------------ */
/* Registro de comandos                                               */
/* ------------------------------------------------------------------ */
// Para agregar un comando nuevo alcanza con una llamada a define().
// "ayuda" y el autocompletado se generan solos a partir de este registro.
//
//   define(clave, { es: 'nombre en español', en: 'nombre en inglés', aliases: [...] }, función)
//
// La descripción sale de UI[idioma].desc[clave] (en content.js).
// Si la función devuelve un texto o un nodo, se muestra; si devuelve undefined, no se muestra nada.

const CLEAR = Symbol('clear');
const commands = new Map(); // cualquier nombre o alias -> definición
const byKey = new Map(); // clave interna -> definición
const startedAt = performance.now();

function define(key, { es, en = es, aliases = [] }, run) {
  const definition = { key, es, en, aliases, run };
  byKey.set(key, definition);
  for (const name of new Set([es, en, ...aliases])) commands.set(name, definition);
}

const showFile = (key) => () => FILES[lang][key];

define('help', { es: 'ayuda', en: 'help', aliases: ['man'] }, () => {
  const list = [...byKey.values()].sort((a, b) => a[lang].localeCompare(b[lang]));
  const width = Math.max(...list.map((c) => c[lang].length));
  const rows = list.map((c) => {
    const aliases = c.aliases.length ? ` (${t('aliasLabel')}: ${c.aliases.join(', ')})` : '';
    return `- ${c[lang].padEnd(width)}  ${UI[lang].desc[c.key]}${aliases}`;
  });
  return [
    'MAN(1)     Utilidades de paginador del manual     MAN(1)',
    '',
    t('helpTitle'),
    ...rows,
    '',
    t('helpShortcuts'),
  ].join('\n');
});

define('cat', { es: 'cat' }, (args) => {
  if (!args.length) return t('catMissing');
  return args
    .map((arg) => {
      const name = arg.toLowerCase().replace(/^(\.\/|~\/)/, '');
      const key = fileLookup.get(name.replace(/\.txt$/, ''));
      if (key) return FILES[lang][key];
      if (BINARY_FILES.includes(name)) return t('catBinary', arg);
      return t('catNotFound', arg);
    })
    .join('\n\n');
});

define('cd', { es: 'cd' }, () => undefined);

define('clear', { es: 'clear' }, () => CLEAR);

define('contact', { es: 'contacto', en: 'contact', aliases: ['contactos'] }, showFile('contact'));

define('cv', { es: 'cv' }, (args) => {
  const [option] = args;

  if (option === '-d' || option === '--download') {
    const a = el('a');
    a.href = CV_PATH;
    a.download = CV_DOWNLOAD_NAME;
    a.click();
    return t('downloading');
  }
  if (option) return t('cvBadOption', option);

  // Se abre dentro del mismo evento de teclado: así el navegador no lo bloquea como popup.
  return openUrl(CV_PATH, 'CV', 'cv.pdf');
});

define('date', { es: 'date' }, () =>
  new Date().toLocaleString(t('dateLocale'), { dateStyle: 'full', timeStyle: 'medium' })
);

define('studies', { es: 'estudios', en: 'studies' }, showFile('studies'));

define('exit', { es: 'exit' }, () => {
  setTimeout(() => {
    window.location.href = 'about:blank';
  }, 1500);
  return t('exiting');
});

define('github', { es: 'github' }, () => openUrl(GITHUB_URL, 'GitHub'));

define('skills', { es: 'habilidades', en: 'skills' }, showFile('skills'));

define('history', { es: 'history' }, () =>
  commandHistory.map((cmd, i) => `${String(i + 1).padStart(4)}  ${cmd}`).join('\n')
);

define('info', { es: 'info', aliases: ['informacion', 'about'] }, showFile('info'));

define('lang', { es: 'lang' }, ([choice]) => {
  if (!choice) return t('langCurrent', t('langName'));
  const wanted = choice.toLowerCase();
  if (!LANGS.includes(wanted)) return t('langUnknown', choice);
  lang = wanted;
  store.set('localStorage', 'lang', lang);
  applyLanguage();
  return t('langChanged');
});

define('linkedin', { es: 'linkedin' }, () => openUrl(LINKEDIN_URL, 'LinkedIn'));

define('ls', { es: 'ls' }, () => fileNames().join('  '));

define('neofetch', { es: 'neofetch' }, () => {
  const seconds = Math.round((performance.now() - startedAt) / 1000);
  return [
    `${USER}@debian`,
    '-------------',
    `OS:      ${t('neofetchOs')}`,
    'Shell:   portafolio.js',
    `Host:    ${window.location.host || 'localhost'}`,
    'Stack:   HTML + CSS + JavaScript',
    `Uptime:  ${seconds} s`,
  ].join('\n');
});

define('open', { es: 'open' }, ([target]) => {
  if (!target) return t('openUsage', PROJECT_URLS.length);
  const name = target.toLowerCase();

  if (/^\d+$/.test(name)) {
    const n = Number(name);
    if (n >= 1 && n <= PROJECT_URLS.length) return openUrl(PROJECT_URLS[n - 1], `${t('project')} ${n}`);
  } else if (name === 'github') {
    return openUrl(GITHUB_URL, 'GitHub');
  } else if (name === 'linkedin') {
    return openUrl(LINKEDIN_URL, 'LinkedIn');
  }
  return t('openUnknown', target);
});

define('projects', { es: 'proyectos', en: 'projects' }, showFile('projects'));

define('pwd', { es: 'pwd' }, () => window.location.href);

define('sudo', { es: 'sudo' }, () => t('sudo', USER));

define('theme', { es: 'theme' }, ([choice]) => {
  const list = THEME_NAMES.join(', ');
  if (!choice) return t('themeCurrent', document.documentElement.dataset.theme || 'green', list);

  const key = THEME_ALIASES[choice.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')];
  if (!key) return t('themeUnknown', choice, list);

  document.documentElement.dataset.theme = key;
  store.set('localStorage', 'theme', key);
  return t('themeChanged', key);
});

define('whoami', { es: 'whoami' }, () => 'Walter Corach');

/* ------------------------------------------------------------------ */
/* Textos de la página según el idioma                                */
/* ------------------------------------------------------------------ */

function applyLanguage() {
  document.documentElement.lang = lang;
  document.getElementById('title').textContent = t('title');
  document.getElementById('footerLabel').textContent = t('footerLabel');
  input.setAttribute('aria-label', t('inputLabel'));

  // Los botones del pie muestran (y ejecutan) el nombre del comando en el idioma actual.
  for (const button of document.querySelectorAll('[data-key]')) {
    const name = byKey.get(button.dataset.key)[lang];
    button.textContent = name;
    button.dataset.cmd = name;
  }
}

/* ------------------------------------------------------------------ */
/* Historial (se guarda en sessionStorage: dura mientras esté la pestaña) */
/* ------------------------------------------------------------------ */

function loadHistory() {
  try {
    const saved = JSON.parse(store.get('sessionStorage', 'portfolio.history') || '[]');
    return Array.isArray(saved) ? saved.filter((item) => typeof item === 'string') : [];
  } catch {
    return [];
  }
}

const commandHistory = loadHistory();
let historyPos = commandHistory.length; // === commandHistory.length significa "línea nueva"
let draft = ''; // lo que estaba escrito antes de empezar a navegar el historial

/* ------------------------------------------------------------------ */
/* Ejecución de comandos                                              */
/* ------------------------------------------------------------------ */

function run(line) {
  const raw = line.trim();

  if (raw && commandHistory.at(-1) !== raw) {
    commandHistory.push(raw);
    store.set('sessionStorage', 'portfolio.history', JSON.stringify(commandHistory.slice(-MAX_HISTORY)));
  }
  historyPos = commandHistory.length;
  draft = '';

  if (!raw) {
    addEntry('');
    return;
  }

  const [name, ...args] = raw.split(/\s+/);
  const command = commands.get(name.toLowerCase());
  const result = command ? command.run(args) : t('notFound', name);

  if (result === CLEAR) {
    output.replaceChildren();
    return;
  }
  addEntry(raw, result);
}

/* ------------------------------------------------------------------ */
/* Autocompletado con Tab                                             */
/* ------------------------------------------------------------------ */

function commonPrefix(words) {
  let prefix = words[0];
  for (const word of words) {
    while (!word.startsWith(prefix)) prefix = prefix.slice(0, -1);
  }
  return prefix;
}

function complete() {
  const value = input.value;
  let match;
  let pool;

  if ((match = value.match(/^(\s*)(\S*)$/))) {
    // Primera palabra: nombres de comandos en el idioma actual (más sus alias)
    pool = [...new Set([...byKey.values()].flatMap((c) => [c[lang], ...c.aliases]))];
  } else if ((match = value.match(/^(\s*cat\s+)(\S*)$/i))) {
    pool = fileNames(); // argumento de cat: nombres de archivos
  } else {
    return;
  }

  const [, prefix, word] = match;
  const options = pool.filter((item) => item.startsWith(word.toLowerCase())).sort();
  if (!options.length) return;

  const common = commonPrefix(options);
  if (common.length > word.length) {
    input.value = prefix + common + (options.length === 1 ? ' ' : '');
  } else if (options.length > 1) {
    addEntry(value, options.join('  ')); // como bash: lista las opciones
  }
}

/* ------------------------------------------------------------------ */
/* Cursor de bloque                                                   */
/* ------------------------------------------------------------------ */
// El caret nativo está oculto por CSS; este bloque lo reemplaza. Como la fuente es monoespaciada,
// la posición sale de (posición del caret × ancho de un carácter). El parpadeo es una animación CSS,
// así que se desactiva solo con prefers-reduced-motion.

let charWidth = 0;

function updateCursor() {
  if (!charWidth) charWidth = measure.getBoundingClientRect().width / measure.textContent.length;

  const pos = input.selectionStart ?? input.value.length;
  const x = pos * charWidth - input.scrollLeft;
  const maxX = Math.max(input.clientWidth - charWidth, 0);

  cursor.style.width = `${charWidth}px`;
  cursor.style.left = `${Math.min(Math.max(x, 0), maxX)}px`;
  cursor.textContent = input.value[pos] ?? ''; // muestra el carácter que queda "debajo" del bloque

  // Reinicia el parpadeo: mientras escribís, el cursor se queda visible.
  cursor.style.animation = 'none';
  void cursor.offsetWidth;
  cursor.style.animation = '';
}

function refreshCursorMetrics() {
  charWidth = 0;
  updateCursor();
}

/* ------------------------------------------------------------------ */
/* Eventos                                                            */
/* ------------------------------------------------------------------ */

function setInput(value) {
  input.value = value;
  input.setSelectionRange(value.length, value.length);
}

input.addEventListener('keydown', (event) => {
  // El valor y el caret cambian después del keydown: se actualiza el cursor en el próximo frame.
  requestAnimationFrame(updateCursor);

  if (event.ctrlKey && event.key.toLowerCase() === 'l') {
    event.preventDefault();
    output.replaceChildren();
    return;
  }

  switch (event.key) {
    case 'Enter':
      event.preventDefault();
      run(input.value);
      input.value = '';
      break;

    case 'ArrowUp':
      event.preventDefault();
      if (historyPos > 0) {
        if (historyPos === commandHistory.length) draft = input.value;
        historyPos -= 1;
        setInput(commandHistory[historyPos]);
      }
      break;

    case 'ArrowDown':
      event.preventDefault();
      if (historyPos < commandHistory.length) {
        historyPos += 1;
        setInput(historyPos === commandHistory.length ? draft : commandHistory[historyPos]);
      }
      break;

    case 'Tab':
      event.preventDefault();
      complete();
      break;
  }
});

for (const type of ['input', 'keyup', 'click', 'focus']) input.addEventListener(type, updateCursor);
document.addEventListener('selectionchange', () => {
  if (document.activeElement === input) updateCursor();
});
window.addEventListener('resize', refreshCursorMetrics);
if (document.fonts) document.fonts.ready.then(refreshCursorMetrics);

// Mantiene el foco en el input al hacer clic en la terminal (sin romper la selección de texto ni los links).
terminal.addEventListener('click', (event) => {
  if (event.target.closest('a')) return;
  if (window.getSelection().toString()) return;
  input.focus();
});

// Los comandos del pie son botones: ideal para celular, donde escribir es incómodo.
document.querySelector('footer').addEventListener('click', (event) => {
  const button = event.target.closest('[data-cmd]');
  if (!button) return;
  run(button.dataset.cmd);
  // En pantallas táctiles no se enfoca el input para no abrir el teclado y tapar la salida.
  if (window.matchMedia('(pointer: fine)').matches) input.focus({ preventScroll: true });
});

/* ------------------------------------------------------------------ */
/* Inicio                                                             */
/* ------------------------------------------------------------------ */

applyLanguage();
output.append(el('div', 'entry', t('welcome')));
input.focus({ preventScroll: true });
refreshCursorMetrics();
scrollToBottom();
