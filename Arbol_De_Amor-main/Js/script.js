//© Zero - Código libre no comercial

const KITTY_ASSETS = [
  'Img/hk-classic.svg',
  'Img/hk-heart.svg',
  'Img/hk-wink.svg',
  'Img/hk-bow.svg'
];

// Llenar el fondo rosado con muchas imágenes decorativas de Hello Kitty
function populateKittyBackground() {
  const bgLayer = document.getElementById('kitty-bg-layer');
  if (!bgLayer) return;

  const placements = [
    { top: '3%', left: '2%', size: 88, rot: -12, src: 'Img/hk-classic.svg', dur: '4.2s' },
    { top: '6%', left: '20%', size: 74, rot: 10, src: 'Img/hk-bow.svg', dur: '5.1s' },
    { top: '4%', left: '42%', size: 84, rot: -6, src: 'Img/hk-wink.svg', dur: '4.8s' },
    { top: '5%', right: '22%', size: 90, rot: 14, src: 'Img/hk-heart.svg', dur: '5.4s' },
    { top: '3%', right: '3%', size: 92, rot: 12, src: 'Img/hk-classic.svg', dur: '4.4s' },

    { top: '24%', left: '1.5%', size: 80, rot: 8, src: 'Img/hk-heart.svg', dur: '5.0s' },
    { top: '26%', right: '2%', size: 82, rot: -10, src: 'Img/hk-wink.svg', dur: '4.6s' },
    { top: '46%', left: '48%', size: 68, rot: 7, src: 'Img/hk-bow.svg', dur: '3.9s' },

    { bottom: '20%', left: '2%', size: 86, rot: -9, src: 'Img/hk-wink.svg', dur: '4.7s' },
    { bottom: '22%', right: '2%', size: 88, rot: 9, src: 'Img/hk-heart.svg', dur: '5.2s' },

    { bottom: '3%', left: '3%', size: 94, rot: -14, src: 'Img/hk-heart.svg', dur: '4.3s' },
    { bottom: '4%', left: '22%', size: 78, rot: 11, src: 'Img/hk-classic.svg', dur: '5.3s' },
    { bottom: '12%', left: '38%', size: 66, rot: -8, src: 'Img/hk-bow.svg', dur: '4.1s' },
    { bottom: '12%', right: '34%', size: 72, rot: 9, src: 'Img/hk-wink.svg', dur: '4.9s' },
    { bottom: '4%', right: '18%', size: 82, rot: -11, src: 'Img/hk-classic.svg', dur: '4.5s' },
    { bottom: '10%', right: '3%', size: 70, rot: 15, src: 'Img/hk-bow.svg', dur: '5.5s' }
  ];

  placements.forEach((p, idx) => {
    const img = document.createElement('img');
    img.src = p.src;
    img.alt = '';
    img.className = 'bg-kitty-sticker';
    img.style.width = `${p.size}px`;
    if (p.top) img.style.top = p.top;
    if (p.bottom) img.style.bottom = p.bottom;
    if (p.left) img.style.left = p.left;
    if (p.right) img.style.right = p.right;
    img.style.setProperty('--rot', `${p.rot}deg`);
    img.style.setProperty('--bob-dur', p.dur);
    img.style.animationDelay = `${(idx % 5) * 0.35}s`;
    bgLayer.appendChild(img);
  });
}

// Animación de entrada del collage de fotos y secuencia principal
function initCollageSequence() {
  const collage = document.getElementById('collage-container');
  if (!collage) return;

  const cards = Array.from(collage.querySelectorAll('.collage-card'));
  const staggerMs = 260;

  setTimeout(() => {
    cards.forEach((card, i) => {
      setTimeout(() => {
        card.classList.add('visible');
      }, i * staggerMs);
    });

    const revealDuration = (cards.length - 1) * staggerMs + 800;
    setTimeout(() => {
      collage.classList.add('move-and-scale');

      setTimeout(() => {
        showDedicationText();
        startFloatingObjects();
        showCountdown();
        playBackgroundMusic();
      }, 1050);
    }, revealDuration);
  }, 150);

  // Modal al hacer clic en una foto del collage
  const modal = document.getElementById('photo-modal');
  const modalImg = document.getElementById('photo-modal-img');
  if (modal && modalImg) {
    cards.forEach(card => {
      card.addEventListener('click', () => {
        const photo = card.querySelector('img:first-child');
        if (!photo) return;
        modalImg.src = photo.src;
        modalImg.alt = photo.alt;
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
      });
    });

    modal.addEventListener('click', () => {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
      }
    });
  }
}

// Leer parámetros de la URL
function getURLParam(name) {
  const url = new URL(window.location.href);
  return url.searchParams.get(name);
}

// Efecto máquina de escribir para el texto de dedicatoria
function showDedicationText() {
  let text = getURLParam('text');
  if (!text) {
    text = `Para el amor de mi vida:\n\nDesde el primer momento supe que eras tú. Tu sonrisa, tu voz, tu forma de ser… todo en ti me hace sentir en casa hoy quería escribirte estas líneas porque hay sentimientos que a veces cuesta decir en voz alta, pero que llevo guardados y creciendo cada día por ti. Eres mi princesita, mi pericotita, mi amoshote y mi blanquita, y cada vez que pienso en ti siento que mi corazón se llena de una alegría única.\n\nMe encanta cómo transformas mis días con solo estar. Cuando estás cerca, todo se vuelve más bonito, más tranquilo y más luminoso; incluso los días pesados cambian de color cuando pienso en ti. Contigo he encontrado ese cariño sincero, la complicidad que hace que nos entendamos sin decir demasiado y las ganas de compartirlo todo.\n\nAdmiro tu forma de ser, tu ternura y ese lugar tan especial que ocupas en mi vida. Quiero que nunca dudes de lo importante que eres para mí, ni de que aquí estoy para cuidarte, acompañarte y hacerte sonreír siempre que lo necesites.\n\nGracias por ser tú, por cada momento compartido y por todos los que aún nos esperan. Te amo con todo mi corazón y siempre lo haré.\n\nGracias por ser mi refugio, mi alegría y la persona con la que quiero seguir construyendo tantos momentos inolvidables. Te amo con todo mi corazón, hoy y siempre.💖`;
  } else {
    text = decodeURIComponent(text).replace(/\\n/g, '\n');
  }

  const wrapper = document.getElementById('dedication-wrapper');
  if (wrapper) wrapper.classList.add('visible');

  const container = document.getElementById('dedication-text');
  container.classList.add('typing');
  let i = 0;
  function type() {
    if (i <= text.length) {
      container.textContent = text.slice(0, i);
      i++;
      setTimeout(type, text[i - 2] === '\n' ? 350 : 42);
    } else {
      setTimeout(showSignature, 500);
    }
  }
  type();
}

// Firma manuscrita animada
function showSignature() {
  const dedication = document.getElementById('dedication-text');
  let signature = dedication.querySelector('#signature');
  if (!signature) {
    signature = document.createElement('div');
    signature.id = 'signature';
    signature.className = 'signature';
    dedication.appendChild(signature);
  }
  let firma = getURLParam('firma');
  signature.textContent = firma ? decodeURIComponent(firma) : 'Con amor, tuyo siempre 💖';
  signature.classList.add('visible');
}

// Controlador de objetos flotantes: Hello Kittys y pétalos rosados
function startFloatingObjects() {
  const container = document.getElementById('floating-objects');
  if (!container) return;

  let count = 0;
  function spawn() {
    const isKitty = Math.random() < 0.62;
    let el;

    if (isKitty) {
      el = document.createElement('img');
      el.src = KITTY_ASSETS[Math.floor(Math.random() * KITTY_ASSETS.length)];
      el.alt = '';
      el.className = 'floating-kitty';
      const size = 34 + Math.random() * 28;
      el.style.width = `${size}px`;
    } else {
      el = document.createElement('div');
      el.className = 'floating-petal';
    }

    el.style.left = `${Math.random() * 92 + 2}%`;
    el.style.top = `${100 + Math.random() * 8}%`;
    el.style.opacity = 0.78 + Math.random() * 0.22;
    container.appendChild(el);

    const duration = 6500 + Math.random() * 4200;
    const drift = (Math.random() - 0.5) * 90;
    const startRot = (Math.random() - 0.5) * 30;
    const endRot = startRot + (Math.random() - 0.5) * 70;

    setTimeout(() => {
      el.style.transition = `transform ${duration}ms linear, opacity 1.4s`;
      el.style.transform = `translate(${drift}px, -115vh) scale(${0.85 + Math.random() * 0.45}) rotate(${endRot}deg)`;
      el.style.opacity = 0.15;
    }, 30);

    setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, duration + 1800);

    if (count++ < 28) setTimeout(spawn, 360 + Math.random() * 450);
    else setTimeout(spawn, 950 + Math.random() * 950);
  }
  spawn();
}

// Mensaje grande inferior ("TE AMO")
function showCountdown() {
  const container = document.getElementById('countdown');
  if (!container) return;
  container.textContent = 'TE AMO';
  container.classList.add('visible');
}

// --- Música de fondo ---
function playBackgroundMusic() {
  const audio = document.getElementById('bg-music');
  if (!audio) return;

  let musicaParam = getURLParam('musica');
  if (musicaParam) {
    musicaParam = decodeURIComponent(musicaParam).replace(/[^\w\d .\-]/g, '');
    audio.src = 'Music/' + musicaParam;
  }

  let youtubeParam = getURLParam('youtube');
  if (youtubeParam) {
    let helpMsg = document.getElementById('yt-help-msg');
    if (!helpMsg) {
      helpMsg = document.createElement('div');
      helpMsg.id = 'yt-help-msg';
      helpMsg.style.position = 'fixed';
      helpMsg.style.right = '18px';
      helpMsg.style.bottom = '180px';
      helpMsg.style.background = 'rgba(255,255,255,0.95)';
      helpMsg.style.color = '#e60064';
      helpMsg.style.padding = '10px 16px';
      helpMsg.style.borderRadius = '12px';
      helpMsg.style.boxShadow = '0 2px 8px #e6006433';
      helpMsg.style.fontSize = '1.05em';
      helpMsg.style.zIndex = 100;
      helpMsg.innerHTML = 'Para usar música de YouTube, descarga el audio, colócalo en la carpeta <b>Music</b> y usa la URL así:<br><br><code>?musica=nombre.mp3</code>';
      document.body.appendChild(helpMsg);
      setTimeout(() => { if (helpMsg) helpMsg.remove(); }, 15000);
    }
  }

  let btn = document.getElementById('music-btn');
  if (!btn) {
    btn = document.createElement('button');
    btn.id = 'music-btn';
    btn.textContent = '🔊 Música';
    btn.style.position = 'fixed';
    btn.style.bottom = '18px';
    btn.style.right = '18px';
    btn.style.zIndex = 99;
    btn.style.background = 'rgba(255, 249, 252, 0.92)';
    btn.style.color = '#b8145e';
    btn.style.border = '2px solid #ff7eb6';
    btn.style.borderRadius = '24px';
    btn.style.padding = '10px 18px';
    btn.style.fontSize = '1.05em';
    btn.style.fontWeight = '600';
    btn.style.boxShadow = '0 4px 12px rgba(214, 51, 132, 0.22)';
    btn.style.cursor = 'pointer';
    document.body.appendChild(btn);
  }
  audio.volume = 0.7;
  audio.loop = true;
  audio.play().then(() => {
    btn.textContent = '🔊 Música';
  }).catch(() => {
    btn.textContent = '▶️ Música';
  });
  btn.onclick = () => {
    if (audio.paused) {
      audio.play();
      btn.textContent = '🔊 Música';
    } else {
      audio.pause();
      btn.textContent = '🔈 Música';
    }
  };
}

window.addEventListener('DOMContentLoaded', () => {
  populateKittyBackground();
  initCollageSequence();
  playBackgroundMusic();
});
