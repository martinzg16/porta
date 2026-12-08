// Language: the visitor's system language if the site has it, else English. A choice made with
// the switcher is remembered on this device. English is the source; Spanish is applied on top.
(() => {
  const SUPPORTED = ['en', 'es'];
  const STORAGE_KEY = 'porta-lang';
  const MOUNT = {"selector": "header nav", "before": false}; // where the switcher goes: { selector, before }
  const ES = {
 ", if you trust this download.": ", si confías en esta descarga.",
 ", up to 100 items; you can pause or clear it from the menu. The key lives in the macOS Keychain: don't delete it, because without it the history can't be recovered. Encryption protects the stored file, not the active clipboard or data in memory. Porta is not a password manager. File references need the original to stay where it is.": ", hasta 100 elementos; puedes pausarlo o borrarlo desde el menú. La clave se guarda en el Llavero de macOS: no la borres, porque sin ella el historial no se puede recuperar. El cifrado protege el archivo almacenado; no el portapapeles activo ni los datos en memoria. Porta no es un gestor de contraseñas. Las referencias a archivos requieren que el original siga en su ubicación.",
 ". Don't turn off your Mac's protections. On company Macs this option may be restricted.": ". No desactives las protecciones del Mac. En equipos de empresa, esta opción puede estar restringida.",
 ". Pick an item, press Enter, then Esc and ⌘V to paste it.": ". Elige un elemento, pulsa Enter, Esc y después ⌘V para pegarlo.",
 "24 Olive Tree Street": "Calle de los Olivos, 24",
 "A tiny Mac app. A second chance for everything you copy.": "Una pequeña app para Mac. Una segunda oportunidad para todo lo que copias.",
 "A tiny companion for your Mac": "Un pequeño compañero para tu Mac",
 "Accessibility": "Accesibilidad",
 "All": "Todos",
 "An image worth keeping.": "Una imagen para guardar.",
 "Apple's guide ↗": "Guía de Apple ↗",
 "Applications": "Aplicaciones",
 "Auto-paste needs the Accessibility permission. History is stored locally,": "El pegado automático necesita permiso de Accesibilidad. El historial se guarda localmente,",
 "Command, Option, V": "Comando, Opción, V",
 "Copy it.": "Lo copias.",
 "Copy something with": "Copia algo con",
 "Download free for Mac": "Descargar gratis para Mac",
 "Download started. When it finishes, open Porta from Downloads and follow these steps.": "Descarga solicitada. Cuando termine, abre Porta desde Descargas y sigue estos pasos.",
 "Download. Drag. Done.": "Descarga. Arrastra. Listo.",
 "Drag Porta into the Applications folder": "Arrastra Porta hacia la carpeta Aplicaciones",
 "Drag it to Applications.": "Arrastra a Aplicaciones.",
 "Enter pastes straight": "Enter pega directamente",
 "Filter examples": "Filtrar ejemplos",
 "Find that thing you copied…": "Encuentra eso que copiaste…",
 "Free · Beta 1.4 · macOS 14+ · Intel and Apple Silicon": "Gratis · Beta 1.4 · macOS 14+ · Intel y Apple Silicon",
 "From here to your menu bar": "De aquí a tu barra de menús",
 "Get back what you copied.": "Vuelve a lo que copiaste.",
 "Get back your first copy.": "Recupera tu primera copia.",
 "Help": "Ayuda",
 "How to install": "Cómo instalar",
 "How to install it, step by step ↓": "Cómo instalarla, paso a paso ↓",
 "If macOS blocks the beta: System Settings, Privacy & Security, Open Anyway": "Si macOS bloquea la beta: Ajustes del Sistema, Privacidad y seguridad, Abrir igualmente",
 "Image · Other": "Imagen · Otros",
 "Interactive demo with sample content": "Demostración interactiva con contenido de ejemplo",
 "It stays on your Mac.": "Se queda en tu Mac.",
 "It's optional: you can recall and copy items without granting this permission.": "Es opcional: puedes recuperar y copiar elementos sin conceder este permiso.",
 "Keep it.": "Lo tienes.",
 "Made by Martín ↗": "Hecha por Martín ↗",
 "Main navigation": "Navegación principal",
 "No account, no server, your history never leaves.": "Sin cuenta, sin servidor, sin enviar tu historial.",
 "No examples match that search.": "No hay ejemplos con esa búsqueda.",
 "One less step: turn on auto-paste": "Un toque menos: activa el pegado automático",
 "Only if macOS blocks it": "Solo si macOS bloquea la apertura",
 "Open Anyway": "Abrir igualmente",
 "Open Porta.": "Abre Porta.",
 "Open it from Applications. If macOS blocks it, go to": "Ábrela desde Aplicaciones. Si macOS la bloquea, ve a",
 "Open the": "Abre el",
 "Open the history with ⌘⌥V. Paste as always.": "Abre el historial con ⌘⌥V. Pega como siempre.",
 "Other": "Otros",
 "Permissions, privacy and updates": "Permisos, privacidad y actualizaciones",
 "Personal info": "Datos personales",
 "Porta 1.4 isn't notarized by Apple yet. If macOS blocks it and you trust this official download, try to open it, then go to": "Porta 1.4 todavía no está notarizada por Apple. Si macOS bloquea la apertura y confías en esta descarga oficial, intenta abrirla y ve a",
 "Porta logo and tagline: Copy it. Keep it.": "Logo de Porta y lema: Lo copias. Lo tienes.",
 "Porta — Copy it. Keep it.": "Porta — Lo copias. Lo tienes.",
 "Porta, home": "Porta, inicio",
 "Porta. Copy it. Keep it. Your clipboard, with a memory. Free for Mac.": "Porta. Lo copias. Lo tienes. Tu portapapeles, con memoria. Gratis para Mac.",
 "Porta. Tiny app, great memory.": "Porta. Pequeña app, buena memoria.",
 "Press Command, Option and V to open the history": "Pulsa Comando, Opción y V para abrir el historial",
 "Privacy & Security": "Privacidad y seguridad",
 "Releases": "Versiones",
 "Search the examples": "Buscar entre los ejemplos",
 "Settings → Privacy & Security → Open Anyway": "Ajustes → Privacidad y seguridad → Abrir igualmente",
 "System Settings": "Ajustes del Sistema",
 "System Settings → Privacy & Security → Open Anyway": "Ajustes del Sistema → Privacidad y seguridad → Abrir igualmente",
 "Text · Personal info": "Texto · Datos personales",
 "Text · Work": "Texto · Trabajo",
 "Text, images and file references.": "Textos, imágenes y referencias a archivos.",
 "That text you just lost? It isn't lost. Porta gives your clipboard a memory.": "Ese texto que acabas de perder, no se ha perdido. Porta le da memoria a tu portapapeles.",
 "The guide stays here. Your Mac only gets the app.": "La guía se queda aquí. Tu Mac solo recibe la app.",
 "This morning's great idea.": "La buena idea de esta mañana.",
 "To update, quit Porta and replace it in Applications. Your history migrates to the encrypted format automatically, after it's verified. You may need to authorise the Keychain and renew Accessibility. If the key or the file fails, capture stops: unlock the Keychain and use \"Reintentar historial cifrado\" (Retry encrypted history) from the menu. Keep your files if the problem persists, and avoid going back to older versions. No automatic updates or launch at login.": "Para actualizar, sal de Porta y reemplázala en Aplicaciones. Tu historial se migra automáticamente al formato cifrado tras verificarlo. Puede ser necesario autorizar el Llavero y renovar Accesibilidad. Si falla la clave o el archivo, la captura se detiene: desbloquea el Llavero y usa «Reintentar historial cifrado» en el menú. Conserva los archivos si el problema persiste y evita volver a versiones anteriores. No incluye actualizaciones ni inicio automáticos.",
 "Try it ↗": "Pruébalo ↗",
 "Try the filters · Sample data": "Prueba los filtros · Datos de ejemplo",
 "Turn Porta on in the list. If it isn't there, press": "Activa Porta en la lista. Si no aparece, pulsa",
 "What Porta does": "Qué hace Porta",
 "Why does this warning appear?": "¿Por qué aparece este aviso?",
 "Why might macOS block the first launch?": "¿Por qué macOS puede bloquear la primera apertura?",
 "Work": "Trabajo",
 "Your clipboard": "Tu portapapeles",
 "Your clipboard, with a memory. Download Porta for Mac, free.": "Tu portapapeles, con memoria. Descarga Porta gratis para Mac.",
 "Your clipboard, with a memory. Get back text, images and files with Porta for Mac. Download the free beta for Intel and Apple Silicon.": "Tu portapapeles, con memoria. Recupera textos, imágenes y archivos con Porta para Mac. Descarga la beta gratuita para Intel y Apple Silicon.",
 "Your history, one shortcut away.": "Tu historial, a un atajo de distancia.",
 "Your ⌘V stays yours.": "Tu ⌘V sigue siendo tuyo.",
 "and add it from Applications. From then on,": "y añádela desde Aplicaciones. A partir de ahí,",
 "and open Porta with": "y abre Porta con",
 "en": "es",
 "en_US": "es_ES",
 "encrypted with AES-256-GCM": "cifrado con AES-256-GCM",
 "from Downloads and drag Porta into the Applications folder. Eject the disk.": "de Descargas y arrastra Porta a la carpeta Aplicaciones. Expulsa el disco.",
 "into the app you were using.": "en la aplicación que estabas usando.",
 "↑↓ choose   ·   Enter paste   ·   Esc close": "↑↓ elegir   ·   Enter pegar   ·   Esc cerrar"
};
  const RULES = [];

  const read = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const write = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
  const detect = () => {
    const saved = read(STORAGE_KEY);
    if (SUPPORTED.includes(saved)) return saved;
    const system = ((navigator.languages && navigator.languages[0]) || navigator.language || '').slice(0, 2).toLowerCase();
    return SUPPORTED.includes(system) ? system : 'en';
  };

  const lang = detect();
  const root = document.documentElement;
  root.lang = lang;

  const UPPER = {};
  for (const [en, es] of Object.entries(ES)) UPPER[en.toLocaleUpperCase('en')] = es.toLocaleUpperCase('es');
  const translate = text => {
    if (ES[text] !== undefined) return ES[text];
    if (UPPER[text] !== undefined) return UPPER[text];
    for (const [pattern, replace] of RULES) {
      const match = text.match(pattern);
      if (match) return replace(match, translate);
    }
    return null;
  };

  const SKIP = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT']);
  const ATTRS = ['aria-label', 'alt', 'title', 'placeholder'];
  const textNode = node => {
    const raw = node.nodeValue, key = raw.trim();
    if (!key) return;
    const value = translate(key);
    if (value !== null && value !== key) node.nodeValue = raw.replace(key, value);
  };
  const element = el => {
    for (const name of ATTRS) {
      const raw = el.getAttribute(name);
      if (!raw) continue;
      const value = translate(raw.trim());
      if (value !== null && value !== raw) el.setAttribute(name, value);
    }
    if (el.matches('meta[name="description"]')) {
      const value = translate(el.content);
      if (value) el.content = value;
    }
  };
  const walk = start => {
    if (start.nodeType === Node.TEXT_NODE) return textNode(start);
    if (start.nodeType !== Node.ELEMENT_NODE || SKIP.has(start.tagName)) return;
    element(start);
    const walker = document.createTreeWalker(start, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
      acceptNode: n => n.nodeType === Node.ELEMENT_NODE && SKIP.has(n.tagName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
    });
    for (let n = walker.nextNode(); n; n = walker.nextNode()) n.nodeType === Node.TEXT_NODE ? textNode(n) : element(n);
  };

  const switcher = () => {
    const mount = document.querySelector(MOUNT.selector);
    if (!mount) return;
    const group = document.createElement('div');
    group.className = 'lang-switch';
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', lang === 'es' ? 'Idioma' : 'Language');
    for (const [code, name] of [['en', 'English'], ['es', 'Español']]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.lang = code;
      button.textContent = code.toUpperCase();
      button.title = name;
      button.setAttribute('aria-label', name);
      button.setAttribute('aria-pressed', String(code === lang));
      button.addEventListener('click', () => {
        if (code === lang) return;
        write(STORAGE_KEY, code);
        location.reload();
      });
      group.append(button);
    }
    MOUNT.before ? mount.before(group) : mount.prepend(group);
  };

  if (lang !== 'es') { document.addEventListener('DOMContentLoaded', switcher); return; }

  // Hide until the Spanish copy is in place, so English never flashes. Fail open after 1.5 s.
  root.style.visibility = 'hidden';
  const reveal = () => { root.style.visibility = ''; };
  const failsafe = setTimeout(reveal, 1500);
  document.addEventListener('DOMContentLoaded', () => {
    walk(root);
    switcher();
    new MutationObserver(records => {
      for (const r of records) {
        if (r.type === 'childList') r.addedNodes.forEach(walk);
        else if (r.type === 'characterData') textNode(r.target);
        else if (r.type === 'attributes' && r.target.nodeType === Node.ELEMENT_NODE) element(r.target);
      }
    }).observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    clearTimeout(failsafe);
    reveal();
  });
})();
