// © 2026 Effe Run. All rights reserved.

// ─── Category labels ──────────────────────────────────────────────────────────

/**
 * EN: Maps each term id to its category key. Category labels are language-independent.
 * IT: Mappa ogni id termine alla sua chiave categoria. Le etichette categoria sono indipendenti dalla lingua.
 */
const termCategories = {
  "bounding-box": "gamedev",
  body: "gamedev",
  canvas: "generale",
  cdn: "web",
  collider: "gamedev",
  container: "gamedev",
  "coyote-time": "gamedev",
  "delta-delta-time": "gamedev",
  "device-pixel-ratio-dpr": "generale",
  "fisica-arcade": "gamedev",
  "fit-scaling": "generale",
  flipbook: "generale",
  frame: "gamedev",
  framerate: "gamedev",
  "game-loop": "gamedev",
  "golden-hour": "gamedev",
  hero: "web",
  hitbox: "gamedev",
  hud: "gamedev",
  i18n: "generale",
  "infinite-scroll-tilemap": "gamedev",
  "jump-buffering": "gamedev",
  "layer-parallax": "gamedev",
  "netlify-vercel": "web",
  overlay: "generale",
  "phaser-graphics": "gamedev",
  "pixel-density": "generale",
  pwa: "web",
  registry: "gamedev",
  scaffolding: "generale",
  scene: "gamedev",
  "spawn-spawning": "gamedev",
  sprite: "gamedev",
  "sprite-sheet": "gamedev",
  "static-body": "gamedev",
  "svg-come-asset": "gamedev",
  texture: "gamedev",
  tiling: "gamedev",
  tint: "gamedev",
  "tracing-raster-vettoriale": "generale",
  tween: "gamedev",
  velocity: "gamedev",
};

// ─── Display order ────────────────────────────────────────────────────────────

/**
 * EN: Display order for the terms (alphabetical). Drives rendering order in glossary.js.
 * IT: Ordine di visualizzazione dei termini (alfabetico). Guida l'ordine di rendering in glossary.js.
 */
const termOrder = [
  "bounding-box",
  "body",
  "canvas",
  "cdn",
  "collider",
  "container",
  "coyote-time",
  "delta-delta-time",
  "device-pixel-ratio-dpr",
  "fisica-arcade",
  "fit-scaling",
  "flipbook",
  "frame",
  "framerate",
  "game-loop",
  "golden-hour",
  "hero",
  "hitbox",
  "hud",
  "i18n",
  "infinite-scroll-tilemap",
  "jump-buffering",
  "layer-parallax",
  "netlify-vercel",
  "overlay",
  "phaser-graphics",
  "pixel-density",
  "pwa",
  "registry",
  "scaffolding",
  "scene",
  "spawn-spawning",
  "sprite",
  "sprite-sheet",
  "static-body",
  "svg-come-asset",
  "texture",
  "tiling",
  "tint",
  "tracing-raster-vettoriale",
  "tween",
  "velocity",
];

// ─── Translations ─────────────────────────────────────────────────────────────

/**
 * EN: Translation bundles.
 *     i18n.ui.<locale>       — interface strings (buttons, headings, messages).
 *     i18n.terms.<id>        — per-term bilingual data.
 *       Shared fields (term, full) live at the top level when identical across locales.
 *       Language-specific fields (def, example, note — and term/full when they differ)
 *       live inside the locale key (it / en).
 *       Omitted optional fields (full, example, note) default to null in glossary.js.
 *
 * IT: Bundle di traduzioni.
 *     i18n.ui.<locale>       — stringhe di interfaccia (pulsanti, intestazioni, messaggi).
 *     i18n.terms.<id>        — dati bilingui per termine.
 *       I campi condivisi (term, full) stanno al livello superiore se identici tra le lingue.
 *       I campi specifici per lingua (def, example, note — e term/full se differiscono)
 *       stanno dentro la chiave locale (it / en).
 *       I campi opzionali omessi (full, example, note) hanno default null in glossary.js.
 */
const i18n = {
  // ── UI strings ──────────────────────────────────────────────────────────────

  ui: {
    it: {
      title: "Glossario",
      titleAccent: "tecnico",
      eyebrow: "Riferimento rapido",
      subtitle:
        "Termini di programmazione, web e game dev incontrati strada facendo.",
      searchPlaceholder: "Cerca un termine…",
      searchLabel: "Cerca un termine nel glossario",
      filterAll: "Tutti",
      filterWeb: "Web / Deploy",
      filterGamedev: "Game dev",
      filterGenerale: "Generale",
      countOne: "1 termine",
      countMany: (n) => `${n} termini`,
      empty: "Nessun risultato.",
      footer: "glossario.html — aggiornato manualmente",
      langToggle: "EN",
    },
    en: {
      title: "Technical",
      titleAccent: "glossary",
      eyebrow: "Quick reference",
      subtitle: "Programming, web and game dev terms picked up along the way.",
      searchPlaceholder: "Search a term…",
      searchLabel: "Search a term in the glossary",
      filterAll: "All",
      filterWeb: "Web / Deploy",
      filterGamedev: "Game dev",
      filterGenerale: "General",
      countOne: "1 term",
      countMany: (n) => `${n} terms`,
      empty: "No results.",
      footer: "glossario.html — manually updated",
      langToggle: "IT",
    },
  },

  // ── Glossary terms ───────────────────────────────────────────────────────────
  // EN: Fields at the top level of a term entry are shared across all locales.
  //     Fields inside { it: {…}, en: {…} } are locale-specific.
  // IT: I campi al livello superiore di una voce termine sono condivisi tra le lingue.
  //     I campi dentro { it: {…}, en: {…} } sono specifici per lingua.

  terms: {
    "bounding-box": {
      term: "Bounding box",
      it: {
        def:
          "Il rettangolo immaginario più piccolo che avvolge un oggetto sullo schermo. I motori grafici lo usano per " +
          "calcolare le collisioni: se i bounding box di due oggetti si sovrappongono, c'è una collisione.",
        example:
          "A volte si restringe intenzionalmente per ottenere collisioni più giuste visivamente.",
      },
      en: {
        def:
          "The smallest imaginary rectangle that wraps around an object on screen. Game engines use it to calculate " +
          "collisions: if the bounding boxes of two objects overlap, a collision has occurred.",
        example:
          "It is sometimes intentionally shrunk to produce more visually fair collisions.",
      },
    },

    body: {
      term: "Body",
      it: {
        full: "Corpo fisico",
        def:
          "L'oggetto invisibile che un motore fisico associa a un elemento per gestirne il comportamento. Ha " +
          "proprietà come velocità, gravità, e flag di stato (es. se è appoggiato su una superficie).",
        example:
          "Il visivo e il corpo fisico sono entità separate: si può cambiare l'uno senza toccare l'altro.",
      },
      en: {
        full: "Physics body",
        def:
          "The invisible object a physics engine attaches to an element to manage its behaviour. It holds properties " +
          "such as velocity, gravity, and state flags (e.g. whether it is resting on a surface).",
        example:
          "The visual and the physics body are separate entities: one can be changed without touching the other.",
      },
    },

    canvas: {
      term: "Canvas",
      it: {
        def:
          "Elemento HTML che fornisce una superficie di disegno bitmap su cui è possibile renderizzare grafica 2D " +
          "(o 3D via WebGL) tramite JavaScript. È la base su cui i motori di gioco come Phaser disegnano ogni frame.",
        example:
          "Un canvas 800x450 è come una tela bianca: ogni frame il motore la cancella e ridisegna tutto da capo — " +
          "sfondo, personaggi, HUD.",
        note:
          "A differenza degli elementi HTML normali, il canvas non ha un DOM interno: tutto ciò che appare è " +
          "disegnato pixel per pixel via codice.",
      },
      en: {
        def:
          "An HTML element that provides a bitmap drawing surface on which 2D (or 3D via WebGL) graphics can be " +
          "rendered through JavaScript. It is the foundation on which game engines like Phaser draw every frame.",
        example:
          "An 800×450 canvas is like a blank sheet: every frame the engine clears it and redraws everything from " +
          "scratch — background, characters, HUD.",
        note:
          "Unlike regular HTML elements, the canvas has no internal DOM: everything that appears is drawn pixel by " +
          "pixel through code.",
      },
    },

    cdn: {
      term: "CDN",
      full: "Content Delivery Network",
      it: {
        def:
          "Rete di server distribuiti geograficamente che consegnano i contenuti agli utenti dal nodo più vicino, " +
          "invece che da un unico server centrale.",
        example:
          "Quando un utente in Italia apre un sito, scarica i file da un server europeo anziché dagli USA — " +
          "caricamento più veloce ovunque.",
      },
      en: {
        def:
          "A geographically distributed network of servers that deliver content to users from the nearest node, " +
          "rather than from a single central server.",
        example:
          "When a user in Italy opens a website, they download files from a European server instead of one in the " +
          "USA — faster loading for everyone, everywhere.",
      },
    },

    collider: {
      term: "Collider",
      it: {
        def: "Un'istruzione che dice al motore fisico di gestire la collisione tra due oggetti o gruppi di oggetti.",
        example:
          "Un collider tra player e terreno impedisce al personaggio di attraversare il suolo.",
      },
      en: {
        def:
          "An instruction that tells the physics engine to handle the collision between two objects or groups of " +
          "objects.",
        example:
          "A collider between the player and the ground prevents the character from passing through the floor.",
      },
    },

    container: {
      term: "Container",
      it: {
        def:
          "Un oggetto che raggruppa più elementi grafici insieme. Spostare il container sposta tutti gli elementi " +
          "figli contemporaneamente.",
        example:
          "Un cartello con sfondo e testo può essere un container: i due elementi si muovono come un'unica unità.",
      },
      en: {
        def:
          "An object that groups multiple graphic elements together. Moving the container moves all its child " +
          "elements at the same time.",
        example:
          "A sign with a background and a text label can be a container: both elements move as a single unit.",
      },
    },

    "coyote-time": {
      term: "Coyote Time",
      it: {
        def:
          "Tecnica per cui il giocatore può ancora saltare per qualche millisecondo dopo essere uscito dal bordo di " +
          "una piattaforma, anche se visivamente sta già cadendo.",
        note:
          "Il nome viene dal cartone animato Wile E. Coyote, che continua a correre nel vuoto prima di accorgersi di " +
          "non avere più terreno sotto i piedi.",
      },
      en: {
        def:
          "A technique that allows the player to still jump for a few milliseconds after walking off the edge of a " +
          "platform, even though they are already visually falling.",
        note:
          "The name comes from the cartoon character Wile E. Coyote, who keeps running in mid-air before realising " +
          "there is no ground beneath him.",
      },
    },

    "delta-delta-time": {
      term: "Delta (delta time)",
      it: {
        def:
          "Il tempo in millisecondi trascorso dall'ultimo frame. Il movimento degli oggetti viene moltiplicato per il " +
          "delta, garantendo che il gioco vada alla stessa velocità su qualsiasi macchina.",
        example:
          "Senza delta, il gioco andrebbe più veloce su un PC potente e più lento su uno lento.",
      },
      en: {
        def:
          "The time in milliseconds elapsed since the last frame. Object movement is multiplied by the delta, " +
          "ensuring the game runs at the same speed on any machine regardless of framerate.",
        example:
          "Without delta time, the game would run faster on a powerful PC and slower on a weaker one.",
      },
    },

    "device-pixel-ratio-dpr": {
      term: "Device Pixel Ratio (DPR)",
      it: {
        def:
          "Il rapporto tra pixel fisici dello schermo e pixel logici (CSS). Un DPR di 2 significa che per ogni pixel " +
          "CSS ci sono 2×2 pixel fisici — tipico degli schermi Retina.",
        example:
          "Se un canvas è 800x450 in CSS ma il DPR è 2, va disegnato internamente a 1600x900 e poi ridimensionato via " +
          "CSS — così risulta nitido su schermi ad alta densità.",
        note: "Si legge in JavaScript con window.devicePixelRatio. Ignorarlo causa grafica sfocata su schermi Retina.",
      },
      en: {
        def:
          "The ratio between a screen's physical pixels and its logical (CSS) pixels. A DPR of 2 means there are " +
          "2×2 physical pixels for every CSS pixel — typical of Retina displays.",
        example:
          "If a canvas is 800×450 in CSS but the DPR is 2, it must be drawn internally at 1600×900 and then scaled " +
          "down via CSS — producing sharp graphics on high-density screens.",
        note: "Read in JavaScript with window.devicePixelRatio. Ignoring it causes blurry graphics on Retina displays.",
      },
    },

    "fisica-arcade": {
      it: {
        term: "Fisica Arcade",
        def:
          "Un sistema fisico semplificato (es. quello di Phaser). Gestisce gravità, velocità e collisioni tra " +
          "rettangoli e cerchi, senza simulare fisica realistica complessa.",
        note:
          "Si chiama 'arcade' perché pensato per giochi semplici e veloci, a differenza di sistemi più realistici " +
          "come Matter.js o Box2D.",
      },
      en: {
        term: "Arcade Physics",
        def:
          "A simplified physics system (e.g. the one in Phaser). It handles gravity, velocity and collisions between " +
          "rectangles and circles, without simulating complex realistic physics.",
        note:
          "Called 'arcade' because it is designed for simple, fast-paced games, unlike more realistic systems such " +
          "as Matter.js or Box2D.",
      },
    },

    "fit-scaling": {
      term: "FIT scaling",
      it: {
        def:
          "Modalità di ridimensionamento in cui un contenuto viene scalato per stare interamente dentro lo spazio " +
          "disponibile, mantenendo le proporzioni originali — senza tagliare nulla, ma con possibili barre vuote ai lati.",
        example:
          "Un canvas 800x450 su uno schermo più stretto si rimpicciolisce mantenendo le proporzioni 16:9, lasciando " +
          "bande vuote sopra/sotto o ai lati invece di deformarsi.",
        note:
          "Opposto di FILL/COVER scaling, dove il contenuto riempie tutto lo spazio anche tagliando ciò che eccede. " +
          "In Phaser corrisponde a Scale.FIT.",
      },
      en: {
        def:
          "A scaling mode in which content is resized to fit entirely within the available space while preserving its " +
          "original aspect ratio — nothing is cropped, but empty bars may appear on the sides.",
        example:
          "An 800×450 canvas on a narrower screen shrinks while maintaining its 16:9 ratio, leaving black bands " +
          "above/below or on the sides rather than distorting the image.",
        note:
          "The opposite of FILL/COVER scaling, where content fills the entire space even if parts are cropped. " +
          "In Phaser this corresponds to Scale.FIT.",
      },
    },

    flipbook: {
      term: "Flipbook",
      it: {
        def:
          "Libricino con un disegno leggermente diverso su ogni pagina, che sfogliato velocemente con il pollice crea " +
          "l'illusione del movimento. Principio base di ogni animazione frame-by-frame.",
        example:
          "Una sequenza di disegni di un personaggio che corre, mostrati uno dopo l'altro a velocità costante, fa " +
          "percepire il movimento come continuo.",
        note:
          "È l'analogia classica per spiegare lo sprite sheet: i fotogrammi affiancati funzionano esattamente come le " +
          "pagine di un flipbook.",
      },
      en: {
        def:
          "A small book with a slightly different drawing on each page that, when flicked quickly with a thumb, " +
          "creates the illusion of movement. The fundamental principle behind every frame-by-frame animation.",
        example:
          "A sequence of drawings of a running character, shown one after another at a constant speed, makes the " +
          "movement appear continuous.",
        note:
          "The classic analogy for explaining a sprite sheet: frames laid side by side work exactly like the pages " +
          "of a flipbook.",
      },
    },

    frame: {
      term: "Frame",
      it: {
        def:
          "Un singolo fotogramma del gioco. Il ciclo di update viene chiamato decine di volte al secondo: ogni frame, " +
          "gli oggetti vengono spostati, le collisioni controllate e lo schermo ridisegnato.",
      },
      en: {
        def:
          "A single still image of the game. The update loop is called dozens of times per second: every frame, " +
          "objects are moved, collisions are checked and the screen is redrawn.",
      },
    },

    framerate: {
      term: "Framerate",
      full: "FPS — Frames Per Second",
      it: {
        def:
          "Il numero di frame disegnati al secondo. 60 FPS è lo standard per i giochi fluidi. Con il delta time il " +
          "gioco funziona correttamente anche a framerate diversi.",
      },
      en: {
        def:
          "The number of frames drawn per second. 60 FPS is the standard for smooth games. With delta time the " +
          "game runs correctly even at varying framerates.",
      },
    },

    "game-loop": {
      term: "Game Loop",
      it: {
        def: "Il ciclo continuo che fa girare il gioco: leggi input → aggiorna la logica → disegna lo schermo → ripeti.",
      },
      en: {
        def: "The continuous cycle that keeps the game running: read input → update logic → draw the screen → repeat.",
      },
    },

    "golden-hour": {
      term: "Golden hour",
      it: {
        def:
          "Effetto visivo che simula la luce calda del tramonto: cielo che sfuma dall'arancione al viola, colori " +
          "saturi e dorati.",
        example:
          "Uno sfondo con toni arancio-ambra per evocare l'ora del tramonto crea un'atmosfera calda e riconoscibile.",
        note: "Il termine viene dalla fotografia, dove indica l'ora subito dopo l'alba o prima del tramonto.",
      },
      en: {
        def:
          "A visual effect that simulates the warm, low-angle light of sunset: a sky that fades from orange to " +
          "violet, saturated and golden colours.",
        example:
          "A background using orange-amber tones to evoke the hour of sunset creates a warm, recognisable atmosphere.",
        note: "The term comes from photography, where it refers to the short period just after sunrise or before sunset.",
      },
    },

    hero: {
      term: "Hero",
      it: {
        def:
          "La sezione di apertura di una pagina web — quella in cima, con il titolo principale, il sottotitolo e " +
          "spesso una call-to-action. È il primo elemento che l'utente vede.",
        example:
          "Nel glossario, il blocco con 'Glossario tecnico' e la riga descrittiva sotto è la hero section.",
        note:
          "Il termine viene dal giornalismo/pubblicità dove 'hero image' indica l'immagine dominante di una pagina. " +
          'In HTML si implementa spesso come un <div class="hero"> o un <header>.',
      },
      en: {
        def:
          "The opening section of a web page — the area at the top containing the main heading, subtitle and often " +
          "a call-to-action. It is the first thing the user sees.",
        example:
          "In the glossary, the block with 'Technical glossary' and the descriptive line below it is the hero section.",
        note:
          "The term comes from journalism and advertising, where 'hero image' refers to the dominant image of a page. " +
          'In HTML it is typically implemented as a <div class="hero"> or a <header>.',
      },
    },

    hitbox: {
      term: "Hitbox",
      it: {
        def:
          "La zona di collisione effettiva di un oggetto, spesso più piccola del bounding box. È ciò che il gioco usa " +
          "per decidere se sei stato colpito.",
        example:
          "Nei platform è comune usare una hitbox leggermente ridotta rispetto al personaggio visivo, per evitare " +
          "collisioni su angoli sfiorati.",
      },
      en: {
        def:
          "The actual collision zone of an object, often smaller than its bounding box. It is what the game uses to " +
          "decide whether something has been hit.",
        example:
          "In platform games it is common to use a hitbox slightly smaller than the visible character, to avoid " +
          "collisions triggering when an obstacle merely grazes a corner.",
      },
    },

    hud: {
      term: "HUD",
      full: "Heads-Up Display",
      it: {
        def: "L'interfaccia visiva sovrapposta al gioco: punteggio, distanza, vite, ecc.",
        note: "Il termine viene dall'aviazione, dove indica le informazioni proiettate sul parabrezza del pilota.",
      },
      en: {
        def: "The visual interface overlaid on the game: score, distance, lives, etc.",
        note: "The term comes from aviation, where it refers to information projected onto the pilot's windshield.",
      },
    },

    i18n: {
      term: "i18n",
      it: {
        full: "Internazionalizzazione",
        def:
          "Abbreviazione di 'internationalization' (18 lettere tra la i e la n). Indica il processo di predisporre " +
          "un'applicazione per supportare più lingue e culture.",
        example:
          "I file di traduzione vengono spesso organizzati in una cartella i18n/, con un file per lingua.",
      },
      en: {
        full: "Internationalisation",
        def:
          "Short for 'internationalization' (18 letters between the i and the n). The process of preparing an " +
          "application to support multiple languages and cultures.",
        example:
          "Translation files are often organised in an i18n/ folder, with one file per supported language.",
      },
    },

    "infinite-scroll-tilemap": {
      term: "Infinite scroll / Tilemap",
      it: {
        def:
          "Tecnica che combina il tiling con lo scorrimento continuo: il livello non ha una fine, gli elementi " +
          "vengono riciclati e riposizionati man mano che escono dallo schermo.",
        example:
          "In un endless runner il terreno e lo sfondo scorrono all'infinito senza memorizzare un livello lunghissimo " +
          "— pochi tile vengono riciclati continuamente.",
        note:
          "Tilemap indica più in generale una griglia di tile usata per costruire livelli; infinite scroll è il " +
          "comportamento di scorrimento senza fine.",
      },
      en: {
        def:
          "A technique that combines tiling with continuous scrolling: the level has no end — elements are recycled " +
          "and repositioned as they leave the screen.",
        example:
          "In an endless runner, the ground and background scroll forever without storing a very long level — a " +
          "handful of tiles are recycled continuously.",
        note:
          "Tilemap refers more broadly to a grid of tiles used to build levels; infinite scroll is the resulting " +
          "endless scrolling behaviour.",
      },
    },

    "jump-buffering": {
      term: "Jump Buffering",
      it: {
        def:
          "Tecnica che ricorda la pressione del tasto salto per qualche millisecondo. Se premi salto un attimo prima " +
          "di atterrare, il salto viene eseguito appena tocchi terra invece di essere ignorato.",
        example: "Rende i controlli più reattivi e perdonanti.",
      },
      en: {
        def:
          "A technique that remembers a jump button press for a few milliseconds. If you press jump just before " +
          "landing, the jump is executed the moment you touch the ground instead of being ignored.",
        example: "Makes controls feel more responsive and forgiving.",
      },
    },

    "layer-parallax": {
      it: {
        term: "Layer parallax",
        def:
          "Tecnica visiva in cui più livelli dello sfondo scorrono a velocità diverse per simulare la profondità. Gli " +
          "elementi lontani scorrono lento, quelli vicini scorrono veloce.",
        example:
          "Il cielo si muove più lentamente delle montagne, che si muovono più lentamente della vegetazione in primo " +
          "piano.",
        note: "Crea l'illusione di tridimensionalità su uno schermo piatto.",
      },
      en: {
        term: "Parallax layer",
        def:
          "A visual technique in which multiple background layers scroll at different speeds to simulate depth. " +
          "Distant elements scroll slowly; nearby elements scroll fast.",
        example:
          "The sky moves more slowly than the mountains, which in turn move more slowly than the foreground vegetation.",
        note: "Creates the illusion of three-dimensionality on a flat screen.",
      },
    },

    "netlify-vercel": {
      term: "Netlify / Vercel",
      it: {
        def:
          "Piattaforme di hosting e deployment per applicazioni web (PaaS — Platform as a Service). Si occupano di " +
          "ospitare l'app e metterla online automaticamente ad ogni aggiornamento del codice.",
        example:
          "Collegate a GitHub, basta fare un push e la piattaforma builda e deploya l'app in autonomia.",
      },
      en: {
        def:
          "Web application hosting and deployment platforms (PaaS — Platform as a Service). They host the app and " +
          "publish it automatically every time the code is updated.",
        example:
          "Once connected to GitHub, a single push is enough — the platform builds and deploys the app on its own.",
      },
    },

    overlay: {
      term: "Overlay",
      it: {
        def:
          "Livello visivo sovrapposto a un contenuto sottostante. Può essere parzialmente trasparente per lasciare " +
          "intravedere ciò che c'è sotto, oppure opaco per coprirlo completamente.",
        example:
          "Una schermata di pausa con sfondo semi-trasparente scuro sopra il gioco è un overlay. Anche l'HUD è " +
          "tecnicamente un overlay sul gioco.",
        note:
          "Il termine è trasversale: si usa in grafica, web (modali, tooltip), video editing (sottotitoli, watermark) " +
          "e game dev.",
      },
      en: {
        def:
          "A visual layer placed on top of underlying content. It can be partially transparent to let the content " +
          "below show through, or fully opaque to cover it completely.",
        example:
          "A pause screen with a dark semi-transparent background over the game is an overlay. The HUD is also " +
          "technically an overlay on top of the game.",
        note:
          "The term is cross-disciplinary: it appears in graphic design, web (modals, tooltips), video editing " +
          "(subtitles, watermarks) and game dev.",
      },
    },

    "phaser-graphics": {
      term: "Phaser Graphics",
      it: {
        def:
          "Modalità di disegno in Phaser in cui le forme vengono create direttamente in codice (rettangoli, cerchi, " +
          "ellissi, linee), senza file esterni.",
        example:
          "Un personaggio o un ostacolo disegnati così non hanno bisogno di alcun file immagine: tutto è generato a " +
          "runtime.",
        note:
          "Analogia: disegnare con righello e compasso — solo forme geometriche precise. Per forme complesse diventa " +
          "rapidamente difficile da mantenere.",
      },
      en: {
        def:
          "A Phaser drawing mode in which shapes are created directly in code (rectangles, circles, ellipses, lines), " +
          "with no external files.",
        example:
          "A character or obstacle drawn this way needs no image file at all — everything is generated at runtime.",
        note:
          "Analogy: drawing with a ruler and compass — only precise geometric shapes. For complex forms it quickly " +
          "becomes difficult to maintain.",
      },
    },

    "pixel-density": {
      term: "Pixel density",
      it: {
        def:
          "Il numero di pixel fisici per unità di spazio sullo schermo (PPI — pixels per inch). Schermi ad alta " +
          "densità come i Retina hanno il doppio o triplo dei pixel rispetto a uno schermo standard.",
        example:
          "Un canvas fisso di dimensioni standard appare sfocato su uno schermo Retina, perché il browser lo stira su " +
          "un'area fisica più grande di quella per cui è stato disegnato.",
        note: "Il problema si risolve tenendo conto del device pixel ratio e scalando il canvas di conseguenza.",
      },
      en: {
        def:
          "The number of physical pixels per unit of screen space (PPI — pixels per inch). High-density screens such " +
          "as Retina displays pack twice or three times as many pixels as a standard screen.",
        example:
          "A fixed-size canvas appears blurry on a Retina screen because the browser stretches it over a physical " +
          "area larger than what it was drawn for.",
        note: "The fix is to account for the device pixel ratio and scale the canvas accordingly.",
      },
    },

    pwa: {
      term: "PWA",
      full: "Progressive Web App",
      it: {
        def:
          "Applicazione web che si comporta come un'app nativa: può essere installata sulla home screen, funzionare " +
          "offline e ricevere notifiche push — senza passare dagli app store.",
        example:
          "Un sito PWA può essere installato sul telefono come un'app, ma rimane tecnicamente un sito web aperto dal " +
          "browser.",
        note:
          "Vantaggio chiave: permette il lock dell'orientamento (es. landscape forzato). Niente Play Store, niente " +
          "review, niente quota.",
      },
      en: {
        def:
          "A web application that behaves like a native app: it can be installed on the home screen, work offline " +
          "and receive push notifications — all without going through app stores.",
        example:
          "A PWA can be installed on a phone like a regular app, but it remains technically a website running in " +
          "the browser.",
        note: "Key advantage: allows orientation locking (e.g. forced landscape). No Play Store, no review, no fee.",
      },
    },

    registry: {
      term: "Registry",
      it: {
        def: "Un sistema chiave-valore globale per condividere dati tra parti diverse di un'applicazione o di un gioco.",
        example:
          "Utile per passare un riferimento (es. il terreno) da una funzione di setup a un'altra senza doverlo " +
          "ripassare esplicitamente come parametro.",
      },
      en: {
        def: "A global key-value store used to share data between different parts of an application or game.",
        example:
          "Useful for passing a reference (e.g. the ground object) from one setup function to another without " +
          "threading it through as an explicit parameter.",
      },
    },

    scaffolding: {
      term: "Scaffolding",
      it: {
        def:
          "Struttura di codice iniziale generata automaticamente da un tool o framework per dare un punto di partenza " +
          "a un progetto o a una funzionalità. Contiene file, cartelle e codice boilerplate già configurati.",
        example:
          "Quando esegui 'npm create vite@latest' ti viene creato uno scaffolding: cartella src/, index.html, " +
          "package.json e configurazione base già pronti.",
        note:
          "Il termine viene dall'edilizia: l'impalcatura (scaffolding) è la struttura temporanea che sorregge un " +
          "edificio durante la costruzione.",
      },
      en: {
        def:
          "An initial code structure automatically generated by a tool or framework to give a project or feature a " +
          "starting point. It includes pre-configured files, folders and boilerplate code.",
        example:
          "Running 'npm create vite@latest' generates scaffolding: a src/ folder, index.html, package.json and a " +
          "base configuration, all ready to go.",
        note:
          "The term comes from construction: scaffolding is the temporary structure that supports a building while " +
          "it is being built.",
      },
    },

    scene: {
      term: "Scene",
      it: {
        def:
          "In molti motori di gioco, una scena è come un livello o uno schermo del gioco. Ogni scena ha tipicamente " +
          "un metodo di inizializzazione e uno di loop continuo.",
        example:
          "Si possono avere più scene attive contemporaneamente, ad esempio una per il gioco e una separata per " +
          "l'HUD.",
      },
      en: {
        def:
          "In many game engines, a scene is like a level or a screen of the game. Each scene typically has an " +
          "initialisation method and a continuous loop method.",
        example:
          "Multiple scenes can be active at the same time — for example one for the gameplay and a separate one " +
          "for the HUD.",
      },
    },

    "spawn-spawning": {
      term: "Spawn / Spawning",
      it: {
        def:
          "La comparsa di un oggetto nel gioco (un ostacolo, un collezionabile, un nemico). Lo spawner è il " +
          "meccanismo — spesso un timer — che decide quando e dove far apparire gli oggetti.",
        example: '"Spawnare" significa far apparire un oggetto in scena.',
      },
      en: {
        def:
          "The appearance of an object in the game (an obstacle, a collectible, an enemy). The spawner is the " +
          "mechanism — often a timer — that decides when and where objects appear.",
        example: '"To spawn" means to make an object appear in the scene.',
      },
    },

    sprite: {
      term: "Sprite",
      it: {
        def: "Un'immagine usata per rappresentare un personaggio o un oggetto nel gioco.",
        example:
          "Un personaggio può partire come forma geometrica generata via codice e poi essere sostituito con un vero " +
          "sprite, ovvero un'immagine disegnata.",
      },
      en: {
        def: "An image used to represent a character or object in a game.",
        example:
          "A character might start as a geometric shape generated in code and later be replaced with a proper " +
          "sprite — an actual drawn image.",
      },
    },

    "sprite-sheet": {
      term: "Sprite sheet",
      it: {
        def:
          "Un'unica immagine che contiene più fotogrammi di un personaggio o oggetto, affiancati in griglia. Usata " +
          "per fare animazione frame-by-frame invece di un'immagine statica.",
        example:
          "Un foglio con 6 pose diverse della corsa di un personaggio, mostrate in sequenza rapida, crea l'illusione " +
          "del movimento — come un piccolo flipbook.",
        note:
          "Più efficiente di caricare un file separato per ogni fotogramma: un'unica immagine, una sola richiesta di " +
          "caricamento.",
      },
      en: {
        def:
          "A single image containing multiple frames of a character or object, arranged side by side in a grid. " +
          "Used for frame-by-frame animation instead of a single static image.",
        example:
          "A sheet with 6 different running poses of a character, played back in rapid sequence, creates the " +
          "illusion of movement — like a small flipbook.",
        note: "More efficient than loading a separate file for each frame: one image, one loading request.",
      },
    },

    "static-body": {
      term: "Static Body",
      it: {
        def:
          "Un corpo fisico che non si muove mai e non è influenzato dalla gravità. Usato per superfici come il " +
          "terreno. Più efficiente di un corpo dinamico per oggetti fermi.",
      },
      en: {
        def:
          "A physics body that never moves and is not affected by gravity. Used for surfaces such as the ground. " +
          "More efficient than a dynamic body for stationary objects.",
      },
    },

    "svg-come-asset": {
      full: "Scalable Vector Graphics",
      it: {
        term: "SVG come asset",
        def:
          "File vettoriale in formato XML che un motore grafico può caricare come qualsiasi immagine, ma che si scala " +
          "senza perdere qualità. Ideale per sfondi e elementi visivamente complessi.",
        example:
          "Un file SVG di uno sfondo viene caricato con poche righe di codice e poi posizionato e fatto scorrere come " +
          "qualsiasi altro elemento.",
        note:
          "Analogia: stampare un'illustrazione già pronta e incollarla sul foglio. Opposto a disegnare forme in " +
          "codice, che genera tutto a runtime.",
      },
      en: {
        term: "SVG as an asset",
        def:
          "A vector file in XML format that a game engine can load like any image, but which scales without losing " +
          "quality. Ideal for backgrounds and visually complex elements.",
        example:
          "An SVG background file is loaded in a few lines of code and then positioned and scrolled like any other " +
          "game object.",
        note:
          "Analogy: printing a finished illustration and gluing it onto the canvas. The opposite of drawing shapes " +
          "in code, which generates everything at runtime.",
      },
    },

    texture: {
      term: "Texture",
      it: {
        def: "L'immagine applicata a un oggetto visivo. Ha un nome univoco con cui viene registrata e recuperata.",
        example:
          "Le texture possono essere generate programmaticamente (forme disegnate via codice) oppure caricate da file " +
          "immagine esterni.",
      },
      en: {
        def: "The image applied to a visual object. It has a unique name by which it is registered and retrieved.",
        example:
          "Textures can be generated programmatically (shapes drawn in code) or loaded from external image files.",
      },
    },

    tiling: {
      term: "Tiling",
      it: {
        def:
          "Tecnica in cui lo stesso elemento grafico viene ripetuto in loop continuo per riempire lo schermo, senza " +
          "creare asset infinitamente lunghi.",
        example:
          "Un'immagine stretta viene ripetuta all'infinito — quando il primo tile esce dallo schermo da un lato, ne " +
          "appare uno identico dall'altro.",
        note: "Molto più leggero in termini di memoria rispetto a un'immagine unica molto lunga.",
      },
      en: {
        def:
          "A technique in which the same graphic element is repeated in a continuous loop to fill the screen, " +
          "without creating infinitely long assets.",
        example:
          "A narrow image is repeated endlessly — when the first tile exits the screen on one side, an identical " +
          "one appears on the other.",
        note: "Much lighter in terms of memory than a single very long image.",
      },
    },

    tint: {
      term: "Tint",
      it: {
        def:
          "Sovrapposizione di colore applicata a un'immagine che ne colora tutti i pixel moltiplicandoli per quel " +
          "colore. L'immagine rimane la stessa ma assume la tonalità del filtro — come mettere un vetro colorato " +
          "davanti a una foto.",
        example:
          "0xffffff = nessun tint (bianco neutro, immagine invariata) · 0xff8844 = caldo arancione · 0x4444aa = " +
          "freddo blu sera · 0x000000 = nero totale.",
        note:
          "Il valore è un colore esadecimale in formato 0xRRGGBB. Il bianco (0xffffff) è neutro perché moltiplicare " +
          "per 1 non cambia nulla.",
      },
      en: {
        def:
          "A colour overlay applied to an image that recolours all its pixels by multiplying them by that colour. " +
          "The image stays the same but takes on the hue of the filter — like placing a coloured pane of glass in " +
          "front of a photo.",
        example:
          "0xffffff = no tint (neutral white, image unchanged) · 0xff8844 = warm orange sunset · " +
          "0x4444aa = cool evening blue · 0x000000 = solid black.",
        note:
          "The value is a hexadecimal colour in 0xRRGGBB format. White (0xffffff) is neutral because multiplying " +
          "by 1 changes nothing.",
      },
    },

    "tracing-raster-vettoriale": {
      it: {
        term: "Tracing raster → vettoriale",
        def:
          "Il processo di conversione di un'immagine raster (fatta di pixel, come PNG o JPG) in un'immagine " +
          "vettoriale (fatta di curve matematiche, come SVG). Il software analizza i contorni dei colori e li " +
          "trasforma in path.",
        example:
          "Un disegno fatto a mano e fotografato può essere 'tracciato' per ottenere un SVG scalabile a qualsiasi " +
          "dimensione senza perdita di qualità.",
        note:
          "Strumenti comuni: Inkscape (gratuito, 'Trace Bitmap'), Adobe Illustrator ('Image Trace'), vectorizer.ai. " +
          "Il risultato dipende molto dalla pulizia dell'immagine originale.",
      },
      en: {
        term: "Raster → vector tracing",
        def:
          "The process of converting a raster image (made of pixels, such as PNG or JPG) into a vector image (made " +
          "of mathematical curves, such as SVG). The software analyses colour outlines and turns them into paths.",
        example:
          "A hand-drawn sketch that has been photographed can be 'traced' to produce an SVG that scales to any " +
          "size without losing quality.",
        note:
          "Common tools: Inkscape (free, 'Trace Bitmap'), Adobe Illustrator ('Image Trace'), vectorizer.ai. " +
          "The quality of the result depends heavily on how clean the original image is.",
      },
    },

    tween: {
      term: "Tween",
      it: {
        def:
          "Un'animazione interpolata gestita automaticamente da un motore grafico. Si definisce uno stato iniziale e " +
          "uno finale — posizione, opacità, scala — e il motore calcola tutti i frame intermedi.",
        example:
          "Un popup che sale e svanisce dopo aver raccolto un oggetto è un classico esempio di tween.",
      },
      en: {
        def:
          "An interpolated animation managed automatically by a game engine. You define an initial state and a final " +
          "state — position, opacity, scale — and the engine calculates all the in-between frames.",
        example:
          "A popup that rises and fades out after collecting an object is a classic example of a tween.",
      },
    },

    velocity: {
      term: "Velocity",
      it: {
        full: "Velocità",
        def: "La velocità di un oggetto fisico, espressa in pixel al secondo.",
        example:
          "Una velocità verticale negativa muove l'oggetto verso l'alto; la gravità si oppone ad essa, creando l'arco " +
          "di un salto.",
      },
      en: {
        def: "The speed of a physics object, expressed in pixels per second.",
        example:
          "A negative vertical velocity moves the object upward; gravity opposes it, creating the arc of a jump.",
      },
    },
  },
};
