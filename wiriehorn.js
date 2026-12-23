const wiriehornImageSizes = {"web/01_Skizze-Grob.webp": [1800, 1257], "web/02_Skizze-Mittel.webp": [1800, 1257], "web/03_Figma-Prototyp.webp": [508, 1048], "web/DJI_0480.webp": [1800, 1013], "web/IMG_5863.webp": [1050, 1400], "web/Mockup-Karte.webp": [1800, 1199], "web/Oeffnungsstatus.webp": [528, 314], "web/Popup-offen.webp": [1800, 951], "web/PXL_20260706_094326175.webp": [1800, 1355], "web/PXL_20260706_192508388.webp": [1800, 1350], "web/PXL_20260706_193214746.webp": [1800, 1355], "web/Skizze-Fein.webp": [1800, 1257], "web/Wiriehorn-Fotos-24.webp": [1800, 1200], "web/wiriehornkarte-sommer-v0.webp": [1800, 969], "content-steps/04/wiriehornkarte-sommer-v1.svg": [2145.92, 1106.17], "content-steps/04/wiriehornkarte-sommer-v20.svg": [2270.0, 1106.17], "content-steps/04/wiriehornkarte-sommer-v20_ Bildausschnitt 3.svg": [634.35, 356.82], "content-steps/04/wiriehornkarte-sommer-v20_Bildausschnitt 1.svg": [613.21, 344.93], "content-steps/04/wiriehornkarte-sommer-v20_Bildausschnitt 2.svg": [528.69, 297.39], "content-steps/07/wiriehornkarte-sommer-v20.svg": [2270.0, 1106.17], "content-steps/07/wiriehornkarte-winter-v14.svg": [2271.21, 1106.17]};
const wiriehornSteps = [
  {
    "number": "01",
    "title": "Ein Berg voller Möglichkeiten. Eine Übersicht fehlt.",
    "text": "Am Wiriehorn gibt es viel zu entdecken. Was fehlte, war eine aktuelle, vollständige Karte, die das vielfältige Angebot übersichtlich und familienfreundlich zusammenführt – besonders auf dem Smartphone."
  },
  {
    "number": "02",
    "title": "Die ersten Linien einer neuen Erlebniswelt.",
    "text": "Mit abstrakten Gebietsskizzen erkundeten wir Perspektive, Aufbau und Orientierung. Ein erster Figma-Prototyp machte die Idee greifbar und erlaubte uns, die mobile Nutzung früh mitzudenken."
  },
  {
    "number": "03",
    "title": "Vor Ort verstehen, was den Berg ausmacht.",
    "text": "Beim Besuch am Wiriehorn besprachen wir Wünsche und Anforderungen mit dem Kunden und sammelten Eindrücke aus nächster Nähe. Fotos und Drohnenaufnahmen bildeten die Grundlage für die detaillierte Kartenskizze."
  },
  {
    "number": "04",
    "title": "Das Wiriehorn bekommt seine eigene Bildwelt.",
    "text": "Schritt für Schritt entstand eine eigenständige Illustration: von der Landschaft und den Wegen bis zu Gebäuden, Tieren und dem Wiriespatz. Die Karte verbindet Orientierung mit dem Entdecken liebevoll gestalteter Details."
  },
  {
    "number": "05",
    "title": "Aus Anschauen wird Entdecken.",
    "text": "Wir machten die Illustration interaktiv. Über anklickbare Orte öffnen sich Bilder, Informationen und weiterführende Links zu den Angeboten – direkt dort, wo sie auf der Karte zu finden sind."
  },
  {
    "number": "06",
    "title": "Eine Karte, die den Betrieb mitdenkt.",
    "text": "Die Anbindung an InfoSnow ergänzt aktuelle Betriebsinformationen. Statussymbole zeigen geöffnete und geschlossene Angebote; die animierte Sesselbahn richtet sich nach dem effektiven Betriebsstatus."
  },
  {
    "number": "07",
    "title": "Ein Berg. Zwei Jahreszeiten.",
    "text": "Für den Winter entwickelten wir eine eigene Kartenwelt mit passenden Angeboten und Details. Animierte Skilifte und saisonale Betriebsinformationen machen auch das Winterangebot erlebbar."
  },
  {
    "number": "08",
    "title": "Noch tiefer in die Bergwelt eintauchen.",
    "text": "360°-Panoramen eröffnen zusätzliche Perspektiven auf das Wiriehorn. Ziehende Wolken im Sommer und fallender Schnee im Winter verleihen der illustrierten Landschaft Atmosphäre und Bewegung."
  },
  {
    "number": "09",
    "title": "Die Erlebniswelt findet ihren Platz.",
    "text": "Über die Verlinkung und Einbettung in die Wiriehorn-Webseite wird die Erlebniskarte Teil des digitalen Gästeangebots. So führt der Weg von der ersten Inspiration direkt zum Erkunden der Möglichkeiten am Berg."
  },
  {
    "number": "10",
    "title": "Die Karte weiterdenken – bis an den Berg.",
    "text": "Die illustrierte Bergwelt bietet auch über den Bildschirm hinaus Möglichkeiten. Eine Infotafel vor Ort wird künftig die digitale Karte ergänzen und Gästen direkt am Wiriehorn Orientierung geben."
  }
];

function renderWiriehorn(container) {
  const twoDigits = value => String(value).padStart(2, '0');
  const base = 'assets/projects/wiriehorn/';
  const dimensions = (path) => { const size = wiriehornImageSizes[path]; return size ? `width="${size[0]}" height="${size[1]}"` : ''; };
  const photo = (name, caption, extra = '') => `<figure class="${extra}"><span class="journey-image"><img src="${base}web/${name}.webp" ${dimensions(`web/${name}.webp`)} alt="${escapeHTML(caption)}" loading="lazy" decoding="async"></span><figcaption>${escapeHTML(caption)}</figcaption></figure>`;
  const svg = (name, caption) => `<figure><span class="journey-image"><img src="${base}content-steps/${name}" ${dimensions(`content-steps/${name}`)} alt="${escapeHTML(caption)}" loading="lazy" decoding="async"></span><figcaption>${escapeHTML(caption)}</figcaption></figure>`;
  const video = (name, caption, poster = '') => `<figure class="journey-film"><div class="journey-video-wrap"><video style="aspect-ratio:40 / 21" ${reducedMotion.matches ? '' : 'autoplay'} muted loop playsinline preload="metadata" ${poster ? `poster="${base}web/${poster}.webp"` : ''}><source src="${base}content-steps/${name}" type="video/mp4"><a href="${base}content-steps/${name}">Video öffnen</a></video><button class="journey-video-toggle" type="button" aria-label="Video pausieren">Ⅱ</button></div><figcaption>${caption}</figcaption></figure>`;
  const embed = (url, title, activate = false, linkURL = url, linkTitle = title) => `<div class="journey-embed">${activate ? `<button class="journey-embed-start" type="button" data-src="${url}" data-title="${title}"><img src="assets/Wiriehorn_Sommer_Test.webp" srcset="${featuredProject.views[0].srcset}" sizes="auto, 100vw" decoding="async" width="2464" height="1336" loading="lazy" alt=""><span>Interaktive Karte starten </span></button>` : `<iframe src="${url}" title="${title}" loading="lazy" allow="fullscreen" allowfullscreen></iframe>`}<a class="text-link" href="${linkURL}" target="_blank" rel="noopener">${linkTitle} separat öffnen </a></div>`;
  const media = [
    '',
    `<div class="journey-sketches">${photo('01_Skizze-Grob', '01 / Die erste Perspektive')}${photo('02_Skizze-Mittel', '02 / Wege und Orientierung')}${photo('03_Figma-Prototyp', '03 / Früher Figma-Prototyp', 'journey-phone')}</div>`,
    `<div class="journey-report">${photo('DJI_0480', 'Der Blick von oben: Gelände und Wege')}${photo('PXL_20260706_094326175', 'Gemeinsam vor Ort: die Karte im Gespräch')}${photo('Wiriehorn-Fotos-24', 'Bildmaterial für die digitale Erlebniswelt')}${photo('PXL_20260706_193214746', 'Perspektiven sammeln – bis zum Gipfel')}${photo('Skizze-Fein', 'Von den Eindrücken zur ausgearbeiteten Skizze', 'journey-wide')}</div>`,
    `<div class="journey-evolution">${photo('wiriehornkarte-sommer-v0', '01 / Grundriss der Illustration')}${svg('04/wiriehornkarte-sommer-v1.svg', '02 / Die erste SVG-Version')}${svg('04/wiriehornkarte-sommer-v20.svg', '03 / Die ausgearbeitete Sommerwelt')}</div><div class="journey-details">${svg('04/wiriehornkarte-sommer-v20_Bildausschnitt 1.svg', 'Ein Blick auf die Details der Bergwelt')}${svg('04/wiriehornkarte-sommer-v20_Bildausschnitt 2.svg', 'Eigene Figuren und liebevolle Einzelheiten')}${svg('04/wiriehornkarte-sommer-v20_ Bildausschnitt 3.svg', 'Illustration bis ins kleinste Detail')}</div>`,
    `<div class="journey-interaction">${video('05/PopUp.mp4', 'Hotspot antippen, Informationen öffnen, Bilder entdecken.', 'PopUp-Video')}${photo('Popup-offen', 'Angebote und Informationen direkt auf der Karte')}</div>`,
    `<div class="journey-operation">${photo('Oeffnungsstatus', 'Betriebsstatus und Öffnungszeiten auf einen Blick')}${video('06/SesselStart.mp4', 'Die Sesselbahn bewegt sich passend zum Betriebsstatus.', 'SesselStart')}</div>`,
    `<figure class="season-figure"><div class="season-compare" style="--split:50%"><img src="${base}content-steps/07/wiriehornkarte-sommer-v20.svg" alt="Illustrierte Sommerkarte des Wiriehorns" loading="lazy"><img class="season-winter" src="${base}content-steps/07/wiriehornkarte-winter-v14.svg" alt="Illustrierte Winterkarte des Wiriehorns" loading="lazy"><span class="season-label summer">Sommer</span><span class="season-label winter">Winter</span><span class="season-divider" role="slider" tabindex="0" aria-label="Anteil der Winterkarte" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" aria-valuetext="50 Prozent Winterkarte" aria-orientation="horizontal"><span aria-hidden="true">↔</span></span></div><figcaption>Am Pfeil ziehen, ins Bild tippen oder Pfeiltasten verwenden.</figcaption></figure>`,
    embed('https://erlebniskarte.wiriehorn.ch/360/?embed=1#wiriehorn-gipfel', '360°-Panorama Wiriehorn-Gipfel', false, 'https://erlebniskarte.wiriehorn.ch/360', '360°-Panoramen Wiriehorn'),
    embed('https://erlebniskarte.wiriehorn.ch/', 'Interaktive Erlebniskarte Wiriehorn', true),
    photo('Mockup-Karte', 'Ausblick / Visualisierung einer möglichen Infotafel – noch keine realisierte Anwendung.')
  ];
  const labels = ['Ausgangslage', 'Skizzen', 'Vor Ort', 'Illustration', 'Interaktion', 'Betrieb', 'Jahreszeiten', '360°', 'Erlebniskarte', 'Ausblick'];
  document.title = 'Wiriehorn – Eine Bergwelt wird interaktiv. — 1Kreativbüro';
  document.querySelector('meta[name="description"]').content = 'In zehn Schritten von der ersten Skizze zur interaktiven Wiriehorn-Erlebniskarte: Illustration, Sommer und Winter, Betriebsinformationen und 360°-Panoramen.';
  document.body.classList.add('project-story-page', 'wiriehorn-page');
  container.innerHTML = `<section class="case-intro" aria-labelledby="case-title"><div class="case-breadcrumb meta"><a href="/#projekte">Zur Projektübersicht</a><span>WIRIEHORN / PROJEKTGESCHICHTE</span></div><h1 class="case-title" id="case-title">Ein Berg.<br>Eine Erlebniswelt.</h1><div class="case-meta"><p>Von der ersten Linie zur interaktiven Karte.<br>Das Wiriehorn entdecken – im Sommer und im Winter.</p><div class="case-tags"><span class="meta">PROJEKT<br>Wiriehorn</span><span class="meta">LEISTUNGEN<br>Konzept · Illustration · Digital</span></div></div></section><figure class="case-hero"><img data-case-cover="wiriehorn" src="assets/Wiriehorn_Sommer_Test.webp" srcset="${featuredProject.views[0].srcset}" sizes="100vw" decoding="async" alt="Die illustrierte Sommerwelt des Wiriehorns mit Bergen, Wegen und Angeboten" width="2464" height="1336" fetchpriority="high"></figure><nav class="journey-nav" aria-label="Projektschritte">${labels.map((label, i) => `<a href="#schritt-${twoDigits(i + 1)}"><span>${twoDigits(i + 1)}</span> ${label}</a>`).join('')}</nav><div class="journey">${wiriehornSteps.map((step, i) => `<section class="journey-step" id="schritt-${step.number}" aria-labelledby="step-title-${step.number}"><div class="journey-marker"><span>${step.number}</span><span class="meta">${labels[i]}</span></div><div class="journey-content"><div class="journey-copy"><h2 id="step-title-${step.number}">${escapeHTML(step.title)}</h2><p>${escapeHTML(step.text)}</p></div>${media[i]}</div></section>`).join('')}</div>${renderWiriehornFeedback()}<section class="journey-end"><span class="meta">VOM GEDANKEN ZUM ERLEBNIS</span><h2>Jetzt selbst<br>auf Entdeckung gehen.</h2><a class="text-link" href="https://erlebniskarte.wiriehorn.ch/" target="_blank" rel="noopener">Zur Wiriehorn-Erlebniskarte </a><a class="text-link" href="https://wiriehorn.ch/de/planen/karte-uebersicht/" target="_blank" rel="noopener">Zur Kartenübersicht auf wiriehorn.ch </a><a class="text-link" href="/#projekte">Weitere Projekte entdecken </a></section>`;
  document.querySelectorAll('.journey-embed-start').forEach((button) => {
    button.addEventListener('click', () => {
      const frame = document.createElement('iframe');
      frame.src = button.dataset.src;
      frame.title = button.dataset.title;
      frame.allow = 'fullscreen';
      frame.allowFullscreen = true;
      button.replaceWith(frame);
    });
  });
  setupSeasonCompare();
  setupJourneyVideos();
  setupWiriehornFeedback();
}

function setupSeasonCompare() {
  const compare = $('.season-compare');
  const handle = $('.season-divider', compare);
  let value = 50;
  const update = (next) => {
    value = Math.max(0, Math.min(100, Math.round(next)));
    compare.style.setProperty('--split', `${value}%`);
    handle.setAttribute('aria-valuenow', value);
    handle.setAttribute('aria-valuetext', `${value} Prozent Winterkarte`);
  };
  const position = (event) => {
    const rect = compare.getBoundingClientRect();
    update((event.clientX - rect.left) / rect.width * 100);
  };
  compare.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    compare.setPointerCapture(event.pointerId);
    handle.focus({ preventScroll: true });
    position(event);
  });
  compare.addEventListener('pointermove', (event) => {
    if (compare.hasPointerCapture(event.pointerId)) position(event);
  });
  const finish = (event) => {
    if (compare.hasPointerCapture(event.pointerId)) compare.releasePointerCapture(event.pointerId);
  };
  compare.addEventListener('pointerup', finish);
  compare.addEventListener('pointercancel', finish);
  compare.addEventListener('dragstart', (event) => event.preventDefault());
  handle.addEventListener('keydown', (event) => {
    const keys = { ArrowLeft: value - 1, ArrowDown: value - 1, ArrowRight: value + 1, ArrowUp: value + 1, Home: 0, End: 100, PageDown: value - 10, PageUp: value + 10 };
    if (!(event.key in keys)) return;
    event.preventDefault();
    update(keys[event.key]);
  });
}

function setupJourneyVideos() {
  document.querySelectorAll('.journey-film').forEach((figure) => {
    const video = $('video', figure);
    const button = $('button', figure);
    let userPaused = false;
    let visible = false;
    let manualPlay = false;
    video.muted = true;
    const sync = () => {
      button.textContent = video.paused ? '▷' : 'Ⅱ';
      button.setAttribute('aria-label', video.paused ? 'Video abspielen' : 'Video pausieren');
      button.classList.toggle('is-paused', video.paused);
    };
    const play = () => video.play().catch(sync);
    const refresh = () => {
      if (visible && !document.hidden && !userPaused && (!reducedMotion.matches || manualPlay)) play();
      else video.pause();
      sync();
    };
    button.addEventListener('click', () => {
      if (video.paused) { userPaused = false; manualPlay = true; play(); }
      else { userPaused = true; video.pause(); }
    });
    video.addEventListener('play', sync);
    video.addEventListener('pause', sync);
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; refresh(); }, { threshold: 0.15 }).observe(video);
    reducedMotion.addEventListener('change', () => { manualPlay = false; refresh(); });
    document.addEventListener('visibilitychange', refresh);
    sync();
  });
}
// Text leicht redigiert; Abschnittswechsel an den Sprechpausen der Aufnahme.
const wiriehornFeedback = [
  [0, 'Als Geschäftsführer der Wiriehornbahnen ist es mir wichtig,'],
  [4.1, 'unser gesamtes Angebot am Berg auf einer ansprechenden, interaktiven Karte darzustellen –'],
  [10.24, 'für den Sommer, den Winter und so, dass sie auch auf dem Handy funktioniert.'],
  [15.0, 'Gefunden habe ich ein junges und motiviertes Team,'],
  [17.91, 'das auf persönliche Wünsche eingeht und vor allem eigene kreative Ideen einbringt.'],
  [23.03, 'Die Zusammenarbeit ist äusserst unkompliziert und angenehm gewesen.'],
  [27.33, 'Entstanden ist eine Karte, die lebt.'],
  [29.81, 'Die Sesselbahn fährt, wenn sie in Betrieb ist,'],
  [33.14, 'und unsere Gäste sehen auf einen Blick, was alles geöffnet ist.'],
  [37.57, 'Ich kann das Team allen weiterempfehlen,'],
  [39.96, 'die etwas Besonderes suchen'],
  [42.91, 'und Wert auf eine persönliche Zusammenarbeit legen.'],
];

function renderWiriehornFeedback() {
  return `<section class="customer-feedback journey-step" aria-labelledby="feedback-title">
    <div class="voice-message journey-content">
      <h2 id="feedback-title">So klingt Zusammenarbeit.</h2>
      <p class="voice-credit"><strong>Elias Gemperli</strong><br>Geschäftsführer der Wiriehornbahnen</p>
      <audio id="wiriehorn-feedback-audio" controls preload="none" aria-label="Kundenfeedback der Wiriehornbahnen">
        <source src="assets/projects/wiriehorn/Rezension-Wiriehorn.mp3" type="audio/mpeg">
      </audio>
      <div class="voice-controls" hidden>
        <button class="voice-play" type="button" aria-label="Feedback abspielen">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path class="voice-play-icon" d="M8 5l11 7-11 7z"/><path class="voice-pause-icon" d="M7 5h4v14H7zm6 0h4v14h-4z"/></svg>
        </button>
        <div class="voice-wave"><span class="voice-wave-bars" aria-hidden="true"></span><input class="voice-progress" type="range" min="0" max="45.44" step="0.1" value="0" aria-label="Abspielposition in Sekunden" disabled></div>
        <span class="voice-time" aria-hidden="true">0:00</span>
      </div>
      <p class="voice-caption" aria-hidden="true"></p>
      <details><summary>Gesamtes Feedback mitlesen</summary><p>${wiriehornFeedback.map(cue => escapeHTML(cue[1])).join(' ')}</p></details>
    </div>
  </section>`;
}

function setupWiriehornFeedback() {
  const audio = document.querySelector('#wiriehorn-feedback-audio');
  const caption = document.querySelector('.voice-caption');
  if (!audio || !caption) return;
  const motion = typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const controls = document.querySelector('.voice-controls');
  const play = controls?.querySelector?.('.voice-play');
  const progressInput = controls?.querySelector?.('.voice-progress');
  const clock = controls?.querySelector?.('.voice-time');
  const sync = () => {
    const time = Math.max(0, audio.currentTime || 0);
    const index = Math.max(0, wiriehornFeedback.findIndex((cue, i) => time >= cue[0] && (i === wiriehornFeedback.length - 1 || time < wiriehornFeedback[i + 1][0])));
    const [start, text] = wiriehornFeedback[index];
    const end = wiriehornFeedback[index + 1]?.[0] || 45.44;
    const words = text.split(/\s+/);
    // Die letzten 15 % jedes Abschnitts bleiben zum Lesen stehen.
    // Wortzeiten sind aus den Abschnittsmarken angenähert, keine Spracherkennung.
    const progress = Math.min(1, Math.max(0, (time - start) / ((end - start) * .85)));
    const count = motion?.matches ? words.length : Math.min(words.length, Math.floor(progress * words.length) + 1);
    const visible = words.slice(0, count).join(' ');
    const message = time === 0 && audio.paused ? 'Feedback anhören und mitlesen.' : visible;
    if (caption.textContent !== message) caption.textContent = message;
    if (play) {
      const playing = !audio.paused && !audio.ended;
      play.classList.toggle('is-playing', playing);
      play.setAttribute('aria-label', playing ? 'Feedback pausieren' : 'Feedback abspielen');
      progressInput.disabled = !Number.isFinite(audio.duration) || audio.duration <= 0;
      if (!progressInput.disabled) progressInput.max = audio.duration;
      progressInput.value = time;
      const played = progressInput.disabled ? 0 : Math.min(100, 100 * time / audio.duration);
      progressInput.parentElement.style.setProperty('--played', played + '%');
      const seconds = Math.floor(time);
      clock.textContent = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
    }
  };
  if (play) {
    const restoreNativeControls = () => {
      controls.hidden = true;
      audio.hidden = false;
    };
    play.addEventListener('click', () => {
      if (audio.paused || audio.ended) audio.play().catch(restoreNativeControls);
      else audio.pause();
    });
    progressInput.addEventListener('input', () => { audio.currentTime = Number(progressInput.value); });
    audio.addEventListener('error', restoreNativeControls);
    audio.hidden = true;
    controls.hidden = false;
  }
  ['timeupdate', 'seeking', 'seeked', 'loadedmetadata', 'ended', 'play', 'pause'].forEach(event => audio.addEventListener(event, sync));
  motion?.addEventListener('change', sync);
  sync();
}
