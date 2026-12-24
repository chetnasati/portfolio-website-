/**
 * Chetna Sati - Graphic & Web Designer Portfolio Script
 * Home Page & Project Detail Page Interactivity
 */

document.addEventListener('DOMContentLoaded', () => {
  // Set Current Year in Sidebar & Project Page Footer
  const currentYear = new Date().getFullYear();
  const yearSpan = document.getElementById('currentYear');
  const projectYearFoot = document.getElementById('projectYearFoot');
  if (yearSpan) yearSpan.textContent = currentYear;
  if (projectYearFoot) projectYearFoot.textContent = currentYear;

  // Complete Project Data Structure for Reference-Style Layout
  const projectData = {
    p6: {
      title: 'Gran Turismo Events',
      subtitle: 'Designed an editorial luxury automotive club website with curated driving experiences, event calendars, and interactive journey dossiers.',
      year: '2026',
      scope: 'UI/UX Website Design',
      client: 'Gran Turismo Events',
      duration: '4 weeks',
      summary: 'End-to-end UI/UX web design for Gran Turismo Events, a bespoke supercar grand-touring club offering alpine rallies, VIP circuit access, and private journeys.',
      challenge: 'Balancing high-contrast editorial sophistication and rich multi-day itinerary details while keeping event discovery, waitlist enquiries, and curated formats effortless to browse.',
      solution: 'Crafted a timeless monochrome-and-crimson design system pairing light serif headings with clean geometric sans-serif UI, modular format cards, and a slide-over Journey Dossier drawer.',
      email: 'chetnasati7@gmail.com',
      phone: '+91 9870638241',
      liveLink: 'https://chetnasati.github.io/granturismo/',
      embedUrl: 'https://chetnasati.github.io/granturismo/',
      images: {
        col1: ['assets/images/granturismo_hero.png', 'assets/images/granturismo_calendar.png'],
        col2: ['assets/images/granturismo_experiences.png', 'assets/images/granturismo_itinerary.png']
      }
    },
    p7: {
      title: 'Vizara Brochure',
      subtitle: 'Designed a tri-fold corporate brochure showcasing next-generation AI museum experiences, holographic exhibits, and heritage tech solutions.',
      year: '2025',
      scope: 'Print & Editorial Design',
      client: 'Vizara Tech',
      duration: '3 weeks',
      summary: 'Tri-fold editorial brochure designed for Vizara ("Immersive | Interactive | Intelligent"), an AI-focused experiential technology company creating next-gen museums and heritage tech solutions.',
      challenge: 'Organizing multi-layered technical offerings—including the Nalanda Museum Revamp, AI Holobox exhibits, and Hampi Museum digital revival—into a compact six-panel print layout without crowding.',
      solution: 'Structured a clean typographic hierarchy with oversized ghosted section headers, balanced image grids, a high-contrast navy contact panel with QR code integration, and crisp architectural imagery.',
      email: 'chetnasati7@gmail.com',
      phone: '+91 9870638241',
      liveLink: 'https://vizaratech.com',
      images: {
        col1: [
          'assets/images/vizara/mockup7.jpg',
          'assets/images/vizara/mockup1.png',
          'assets/images/vizara/mockup4.png',
          'assets/images/vizara/mockup3.png'
        ],
        col2: [
          'assets/images/vizara/mockup2.png',
          'assets/images/vizara/mockup5.png',
          'assets/images/vizara/mockup6.png'
        ]
      }
    },
    p8: {
      title: 'Tissue Box Packaging',
      subtitle: 'Designed an interactive tissue box packaging series where each pulled tissue transforms into a flowing skirt.',
      year: '2025',
      scope: 'Packaging Design',
      client: 'Concept Series',
      duration: '2 weeks',
      summary: 'A tactile packaging design exploration pairing graceful ballerina and retro pop-art illustrations with functional die-cut tissue dispensing.',
      challenge: 'Aligning the structural tissue dispense opening with the character artwork so every pulled tissue completes the silhouette naturally.',
      solution: 'Positioned the die-cut dispense slot along the waistline across five vibrant studio colorways—aqua, lavender, sky blue, magenta, and violet.',
      email: 'chetnasati7@gmail.com',
      phone: '+91 9870638241',
      images: {
        col1: [
          'assets/images/tissue-box/aqua_ballerina.png',
          'assets/images/tissue-box/pop_art.png',
          'assets/images/tissue-box/retro_pinup.png'
        ],
        col2: [
          'assets/images/tissue-box/flowing_skirt.png',
          'assets/images/tissue-box/lavender_ballerina.png'
        ]
      }
    },
    p9: {
      title: 'Mojo Pet Food',
      subtitle: 'Designed a playful brand identity, custom wordmark, and packaging system for an organic pet nutrition brand.',
      year: '2024',
      scope: 'Brand Identity & Packaging',
      client: 'Mojo Pet Food',
      duration: '4 weeks',
      summary: 'Complete visual identity, custom rounded wordmark, and packaging suite for Mojo ("For Your Fur Friend"), crafted to feel warm, trustworthy, and joyful for pet parents.',
      challenge: 'Creating a friendly, standout pet food identity that communicates 100% organic quality while standing out across pouches, treats, stickers, and merchandise.',
      solution: 'Developed a custom rounded wordmark featuring subtle pet-ear details inside the "m", paired with a warm orange and periwinkle palette, Lonely Cake and Berlin Sans typography, and cohesive pouch and merch mockups.',
      email: 'chetnasati7@gmail.com',
      phone: '+91 9870638241',
      liveLink: 'https://www.behance.net/gallery/208592827/Mojo-Pet-Food',
      images: {
        col1: [
          'assets/images/mojo/mojo_01.webp',
          'assets/images/mojo/mojo_03.webp',
          'assets/images/mojo/mojo_04.webp',
          'assets/images/mojo/mojo_07.webp',
          'assets/images/mojo/mojo_09.webp'
        ],
        col2: [
          'assets/images/mojo/mojo_06.webp',
          'assets/images/mojo/mojo_05.webp',
          'assets/images/mojo/mojo_08.webp',
          'assets/images/mojo/mojo_10.webp',
          'assets/images/mojo/mojo_11.webp'
        ]
      }
    }
  };

  // DOM Elements for Project Overlay
  const projectPageOverlay = document.getElementById('projectPageOverlay');
  const projectSidebar = document.getElementById('projectSidebar');
  const projectBackBtn = document.getElementById('projectBackBtn');
  const projectTitle = document.getElementById('projectTitle');
  const projectSubtitle = document.getElementById('projectSubtitle');
  const projectLiveBtn = document.getElementById('projectLiveBtn');
  const projectYear = document.getElementById('projectYear');
  const projectScope = document.getElementById('projectScope');
  const projectClient = document.getElementById('projectClient');
  const projectDuration = document.getElementById('projectDuration');
  const projectSummaryPara = document.getElementById('projectSummaryPara');
  const projectChallenge = document.getElementById('projectChallenge');
  const projectSolution = document.getElementById('projectSolution');
  const projectEmailLink = document.getElementById('projectEmailLink');
  const projectPhoneLink = document.getElementById('projectPhoneLink');
  const projectMediaGrid = document.getElementById('projectMediaGrid');
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  const projectViewMoreBtn = document.getElementById('projectViewMoreBtn');
  const projectViewMoreText = document.getElementById('projectViewMoreText');
  const projectExtraInfo = document.getElementById('projectExtraInfo');
  let embedResizeObserver = null;

  /**
   * Open Full Project Page View
   */
  function openProjectPage(projectId, pushHistory = true) {
    const data = projectData[projectId] || projectData['p6'];
    if (!data) return;

    // Populate Sidebar Details
    if (projectTitle) projectTitle.textContent = data.title;
    if (projectSubtitle) projectSubtitle.textContent = data.subtitle;
    if (projectLiveBtn) {
      if (data.liveLink) {
        projectLiveBtn.href = data.liveLink;
        projectLiveBtn.style.display = 'inline-flex';
      } else {
        projectLiveBtn.style.display = 'none';
      }
    }
    if (projectYear) projectYear.textContent = data.year;
    if (projectScope) projectScope.textContent = data.scope;
    if (projectClient) projectClient.textContent = data.client;
    if (projectDuration) projectDuration.textContent = data.duration;
    if (projectSummaryPara) projectSummaryPara.textContent = data.summary;
    if (projectChallenge) projectChallenge.textContent = data.challenge;
    if (projectSolution) projectSolution.textContent = data.solution;
    
    if (projectEmailLink) {
      projectEmailLink.textContent = data.email || 'chetnasati7@gmail.com';
      projectEmailLink.href = `mailto:${data.email || 'chetnasati7@gmail.com'}`;
    }
    if (projectPhoneLink) {
      projectPhoneLink.textContent = data.phone || '+91 9870638241';
      projectPhoneLink.href = `tel:${(data.phone || '').replace(/[^0-9+]/g, '')}`;
    }

    // Render Single Scrollable Live Showcase Card or Staggered 2-Column Media Grid
    if (embedResizeObserver) {
      embedResizeObserver.disconnect();
      embedResizeObserver = null;
    }

    if (projectMediaGrid) {
      projectMediaGrid.innerHTML = '';

      if (data.embedUrl) {
        projectMediaGrid.classList.add('single-card-mode');

        const singleCard = document.createElement('div');
        singleCard.className = 'project-single-card macbook-stage';

        const macbook = document.createElement('div');
        macbook.className = 'macbook-mockup';

        const lid = document.createElement('div');
        lid.className = 'macbook-lid';

        const camera = document.createElement('div');
        camera.className = 'macbook-camera';

        const screen = document.createElement('div');
        screen.className = 'macbook-screen';

        const iframe = document.createElement('iframe');
        iframe.className = 'project-embed-frame';
        iframe.src = data.embedUrl;
        iframe.title = `${data.title} — Interactive Website Preview`;
        iframe.loading = 'eager';
        iframe.setAttribute('allow', 'autoplay; fullscreen');

        screen.appendChild(iframe);
        lid.appendChild(camera);
        lid.appendChild(screen);

        const base = document.createElement('div');
        base.className = 'macbook-base';

        const lip = document.createElement('div');
        lip.className = 'macbook-lip';
        base.appendChild(lip);

        macbook.appendChild(lid);
        macbook.appendChild(base);
        singleCard.appendChild(macbook);
        projectMediaGrid.appendChild(singleCard);

        const fitEmbedToScreen = () => {
          const w = screen.clientWidth;
          const h = screen.clientHeight;
          if (!w || !h) return;
          const desktopWidth = 1280;
          const scale = w / desktopWidth;
          iframe.style.width = `${desktopWidth}px`;
          iframe.style.height = `${Math.ceil(h / scale)}px`;
          iframe.style.transform = `scale(${scale})`;
        };

        requestAnimationFrame(fitEmbedToScreen);
        if (typeof ResizeObserver !== 'undefined') {
          embedResizeObserver = new ResizeObserver(fitEmbedToScreen);
          embedResizeObserver.observe(screen);
        }
      } else if (data.images) {
        projectMediaGrid.classList.remove('single-card-mode');

        // Column 1
        const col1Div = document.createElement('div');
        col1Div.className = 'project-media-col';
        data.images.col1.forEach((imgSrc, index) => {
          const card = document.createElement('div');
          const classes = ['project-media-card'];
          if (index === 0 && projectId === 'p7') {
            classes.push('project-media-lead');
          } else if (index === 0 && projectId === 'p8') {
            classes.push('project-media-lead-portrait');
          } else if (index === 0 && projectId === 'p9') {
            classes.push('project-media-lead-mojo');
          }
          if (projectId === 'p9') {
            classes.push('project-media-white');
          }
          card.className = classes.join(' ');
          const img = document.createElement('img');
          img.src = imgSrc;
          img.alt = data.title;
          img.loading = 'lazy';
          card.appendChild(img);
          col1Div.appendChild(card);
        });

        // Column 2
        const col2Div = document.createElement('div');
        col2Div.className = 'project-media-col';
        data.images.col2.forEach(imgSrc => {
          const card = document.createElement('div');
          card.className = projectId === 'p9'
            ? 'project-media-card project-media-white'
            : 'project-media-card';
          const img = document.createElement('img');
          img.src = imgSrc;
          img.alt = data.title;
          img.loading = 'lazy';
          card.appendChild(img);
          col2Div.appendChild(card);
        });

        projectMediaGrid.appendChild(col1Div);
        projectMediaGrid.appendChild(col2Div);
      }
    }

    // Reset Scroll Position & Mobile Extra Info State
    if (projectSidebar) projectSidebar.scrollTop = 0;
    const galleryPanel = document.querySelector('.project-gallery-panel');
    if (galleryPanel) galleryPanel.scrollTop = 0;
    if (projectExtraInfo && projectViewMoreBtn) {
      projectExtraInfo.classList.remove('expanded');
      projectViewMoreBtn.setAttribute('aria-expanded', 'false');
      if (projectViewMoreText) projectViewMoreText.textContent = 'View more';
    }

    // Move snow canvas inside overlay behind project cards
    const snowCanvasEl = document.getElementById('snowCanvas');
    if (snowCanvasEl && projectPageOverlay && snowCanvasEl.parentElement !== projectPageOverlay) {
      projectPageOverlay.prepend(snowCanvasEl);
    }

    // Show Overlay
    if (projectPageOverlay) {
      projectPageOverlay.classList.add('active');
      projectPageOverlay.setAttribute('aria-hidden', 'false');
    }
    document.body.style.overflow = 'hidden';

    // Update URL hash for direct page linking
    if (pushHistory) {
      history.pushState({ page: 'project', projectId: projectId }, '', `#project-${projectId}`);
    }
  }

  /**
   * Close Project Page View & Return to Home
   */
  function closeProjectPage(pushHistory = true) {
    if (projectPageOverlay) {
      projectPageOverlay.classList.remove('active');
      projectPageOverlay.setAttribute('aria-hidden', 'true');
    }
    document.body.style.overflow = '';

    // Clear hash cleanly to connect back to Home
    if (pushHistory && window.location.hash) {
      history.pushState({ page: 'home' }, '', window.location.pathname + window.location.search);
    }

    // Unload embedded live preview after close transition so video stops cleanly
    setTimeout(() => {
      if (projectPageOverlay && !projectPageOverlay.classList.contains('active')) {
        const snowCanvasEl = document.getElementById('snowCanvas');
        if (snowCanvasEl && snowCanvasEl.parentElement === projectPageOverlay) {
          document.body.appendChild(snowCanvasEl);
        }
        if (projectMediaGrid) {
          if (embedResizeObserver) {
            embedResizeObserver.disconnect();
            embedResizeObserver = null;
          }
          if (projectMediaGrid.classList.contains('single-card-mode')) {
            projectMediaGrid.innerHTML = '';
          }
        }
      }
    }, 380);
  }

  // Attach click listener to main portfolio gallery cards (Home Page -> Project Page)
  const galleryItems = document.querySelectorAll('.gallery-item');
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const projectId = item.getAttribute('data-project');
      if (projectId) {
        openProjectPage(projectId);
      }
    });
  });

  // Back button listener (Project Page -> Home Page)
  if (projectBackBtn) {
    projectBackBtn.addEventListener('click', () => {
      closeProjectPage(true);
    });
  }

  // Scroll to Top button listener inside Project Sidebar
  if (scrollTopBtn && projectSidebar) {
    scrollTopBtn.addEventListener('click', () => {
      projectSidebar.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Escape key closes project page and returns to Home
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectPageOverlay && projectPageOverlay.classList.contains('active')) {
      closeProjectPage(true);
    }
  });

  // Handle Browser Back / Forward buttons (Popstate navigation)
  window.addEventListener('popstate', () => {
    if (window.location.hash && window.location.hash.startsWith('#project-')) {
      const pId = window.location.hash.replace('#project-', '');
      openProjectPage(pId, false);
    } else {
      closeProjectPage(false);
    }
  });

  // Check URL Hash on Initial Load for Direct Deep Linking
  if (window.location.hash && window.location.hash.startsWith('#project-')) {
    const pId = window.location.hash.replace('#project-', '');
    if (projectData[pId]) {
      openProjectPage(pId, false);
    }
  }

  // Mobile View More / View Less Toggle for Extra Sidebar & Project Info
  function bindViewMoreToggle(btn, textEl, panel) {
    if (!btn || !panel) return;
    btn.addEventListener('click', () => {
      const isExpanded = panel.classList.toggle('expanded');
      btn.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
      if (textEl) {
        textEl.textContent = isExpanded ? 'View less' : 'View more';
      }
    });
  }

  bindViewMoreToggle(
    document.getElementById('mobileViewMoreBtn'),
    document.getElementById('mobileViewMoreText'),
    document.getElementById('sidebarExtraInfo')
  );
  bindViewMoreToggle(projectViewMoreBtn, projectViewMoreText, projectExtraInfo);

  // Mobile Floating Segmented Toggle (About / Work)
  const tabAbout = document.getElementById('tabAbout');
  const tabWork = document.getElementById('tabWork');
  const sidebarEl = document.getElementById('sidebar');
  const galleryContainerEl = document.querySelector('.gallery-container');

  if (tabAbout && tabWork && sidebarEl && galleryContainerEl) {
    tabAbout.addEventListener('click', () => {
      tabAbout.classList.add('active');
      tabWork.classList.remove('active');
      sidebarEl.scrollIntoView({ behavior: 'smooth' });
    });

    tabWork.addEventListener('click', () => {
      tabWork.classList.add('active');
      tabAbout.classList.remove('active');
      galleryContainerEl.scrollIntoView({ behavior: 'smooth' });
    });

    // Update active tab automatically on scroll in mobile view
    window.addEventListener('scroll', () => {
      if (window.innerWidth <= 1024) {
        const galleryTop = galleryContainerEl.getBoundingClientRect().top;
        if (galleryTop <= window.innerHeight * 0.45) {
          tabWork.classList.add('active');
          tabAbout.classList.remove('active');
        } else {
          tabAbout.classList.add('active');
          tabWork.classList.remove('active');
        }
      }
    }, { passive: true });
  }

  initSnowfall();
  initHoverSounds();
  initClickSound();
  initBackgroundMusic();
});

/**
 * Ambient gentle snowfall overlay with bottom snowbank accumulation
 */
function initSnowfall() {
  const canvas = document.getElementById('snowCanvas');
  if (!canvas) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const bankCanvas = document.getElementById('snowbankCanvas');
  const bankCtx = bankCanvas ? bankCanvas.getContext('2d') : null;
  const BANK_HEIGHT = 60;

  const STEP = 4;
  const MAX_DRIFT = 34;
  let width = 0;
  let height = 0;
  let cols = 0;
  let drift = [];
  let flakes = [];
  let animationId = null;

  function createFlake(startTop = false) {
    const depth = Math.random();
    return {
      x: Math.random() * width,
      y: startTop ? -10 - Math.random() * 40 : Math.random() * height,
      radius: 0.9 + depth * 2.2,
      speedY: 0.4 + depth * 0.9,
      swayAmp: 0.2 + Math.random() * 0.45,
      swayFreq: 0.008 + Math.random() * 0.015,
      phase: Math.random() * Math.PI * 2,
      opacity: 0.25 + depth * 0.5
    };
  }

  function initDrift() {
    cols = Math.ceil(width / STEP) + 2;
    drift = new Array(cols);
    for (let i = 0; i < cols; i++) {
      // Soft starter snowdrift along the bottom edge that grows as flakes land
      const x = i * STEP;
      drift[i] = 7 + Math.sin(x * 0.01) * 2.4 + Math.cos(x * 0.026) * 1.3;
    }
  }

  function getDriftAt(x) {
    const idx = Math.max(0, Math.min(cols - 1, Math.round(x / STEP)));
    return drift[idx] || 0;
  }

  function addSnowAt(x, amount) {
    const center = Math.max(0, Math.min(cols - 1, Math.round(x / STEP)));
    const spread = 5;
    for (let offset = -spread; offset <= spread; offset++) {
      const idx = center + offset;
      if (idx < 0 || idx >= cols) continue;
      const weight = Math.exp(-(offset * offset) / 7);
      drift[idx] = Math.min(MAX_DRIFT, drift[idx] + amount * weight);
    }
  }

  function smoothDrift() {
    const maxStepDiff = 0.65;
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < cols - 1; i++) {
        const diff = drift[i] - drift[i + 1];
        if (Math.abs(diff) > maxStepDiff) {
          const transfer = (diff - Math.sign(diff) * maxStepDiff) * 0.35;
          drift[i] -= transfer;
          drift[i + 1] += transfer;
        }
      }
    }
  }

  function drawSnowbank() {
    if (cols < 2) return;

    const targetCtx = bankCtx || ctx;
    const baseBottom = bankCtx ? BANK_HEIGHT : height;

    if (bankCtx) {
      bankCtx.clearRect(0, 0, width, BANK_HEIGHT);
    }

    targetCtx.save();
    targetCtx.shadowBlur = 8;
    targetCtx.shadowColor = 'rgba(255, 255, 255, 0.35)';

    targetCtx.beginPath();
    targetCtx.moveTo(0, baseBottom);
    targetCtx.lineTo(0, baseBottom - drift[0]);

    for (let i = 1; i < cols - 1; i++) {
      const x1 = i * STEP;
      const y1 = baseBottom - drift[i];
      const x2 = (i + 1) * STEP;
      const y2 = baseBottom - drift[i + 1];
      const midX = (x1 + x2) * 0.5;
      const midY = (y1 + y2) * 0.5;
      targetCtx.quadraticCurveTo(x1, y1, midX, midY);
    }

    targetCtx.lineTo(width, baseBottom - drift[cols - 1]);
    targetCtx.lineTo(width, baseBottom);
    targetCtx.closePath();

    const grad = targetCtx.createLinearGradient(0, baseBottom - MAX_DRIFT, 0, baseBottom);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.94)');
    grad.addColorStop(1, 'rgba(218, 228, 242, 0.9)');
    targetCtx.fillStyle = grad;
    targetCtx.fill();
    targetCtx.restore();
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (bankCanvas && bankCtx) {
      bankCanvas.width = Math.floor(width * dpr);
      bankCanvas.height = Math.floor(BANK_HEIGHT * dpr);
      bankCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    initDrift();

    const targetCount = Math.min(80, Math.max(32, Math.floor(width / 20)));
    while (flakes.length < targetCount) {
      flakes.push(createFlake(false));
    }
    if (flakes.length > targetCount) {
      flakes.length = targetCount;
    }
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      f.phase += f.swayFreq;
      f.y += f.speedY;
      f.x += Math.sin(f.phase) * f.swayAmp;

      if (f.x > width + 10) f.x = -10;
      if (f.x < -10) f.x = width + 10;

      const surfaceY = height - getDriftAt(f.x);
      if (f.y + f.radius >= surfaceY) {
        addSnowAt(f.x, f.radius * 0.9);
        flakes[i] = createFlake(true);
        continue;
      }

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
      ctx.shadowColor = 'rgba(200, 225, 255, 0.35)';
      ctx.shadowBlur = f.radius * 2;
      ctx.fill();
    }

    smoothDrift();
    drawSnowbank();

    animationId = requestAnimationFrame(render);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && animationId) {
      cancelAnimationFrame(animationId);
      animationId = null;
    } else if (!document.hidden && !animationId) {
      animationId = requestAnimationFrame(render);
    }
  });

  window.addEventListener('resize', resize, { passive: true });
  resize();
  animationId = requestAnimationFrame(render);
}

/**
 * Shared Web Audio API context unlocked cleanly on first user interaction
 */
const sharedAudioState = {
  ctx: null,
  unlocked: false
};

function getSharedAudioContext() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedAudioState.ctx) {
    sharedAudioState.ctx = new AudioCtx();
  }
  if (sharedAudioState.ctx.state === 'suspended') {
    sharedAudioState.ctx.resume().catch(() => {});
  }
  return sharedAudioState.ctx;
}

/**
 * Subtle Web Audio API hover sound effects for project cards and UI controls
 */
function initHoverSounds() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;

  let lastPlayedAt = 0;
  let activeHoverEl = null;

  // Unlock Web Audio cleanly on first user interaction
  const unlock = () => {
    const ctx = getSharedAudioContext();
    if (ctx && ctx.state === 'running') {
      sharedAudioState.unlocked = true;
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
      window.removeEventListener('touchstart', unlock);
    }
  };
  window.addEventListener('pointerdown', unlock, { passive: true });
  window.addEventListener('keydown', unlock, { passive: true });
  window.addEventListener('touchstart', unlock, { passive: true });

  function playTone(type) {
    const nowMs = performance.now();
    if (nowMs - lastPlayedAt < 65) return;

    const ctx = getSharedAudioContext();
    if (!ctx || ctx.state !== 'running') return;
    lastPlayedAt = nowMs;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    if (type === 'card') {
      // Soft crystalline chime for project cards
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.085);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.045, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.15);
    } else {
      // Subtle crisp UI tick for buttons and links
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(680, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.04);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.024, now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.07);
    }
  }

  const INTERACTIVE_SELECTOR = '.gallery-item, .btn-primary, .project-live-btn, .project-back-btn, .scroll-top-btn, .email-link, .reachout-link, .reachout-socials a, .mobile-tab-btn, .marquee-logo-img, .bg-music-toggle';

  document.addEventListener('mouseover', (e) => {
    const target = e.target && e.target.closest ? e.target.closest(INTERACTIVE_SELECTOR) : null;
    if (!target) {
      activeHoverEl = null;
      return;
    }
    if (target === activeHoverEl) return;
    activeHoverEl = target;

    playTone(target.classList.contains('gallery-item') ? 'card' : 'ui');
  }, { passive: true });
}

/**
 * Gentle, non-distracting sparkle sound effect on interactive clicks
 */
function initClickSound() {
  const clickAudio = document.getElementById('clickSoundAudio');
  if (!clickAudio) return;

  const CLICK_VOLUME = 0.12;
  const FADE_DELAY_MS = 1050;
  const FADE_DURATION_MS = 550;
  let lastClickAt = 0;
  let fadeTimeout = null;
  let fadeInterval = null;

  function clearTimers() {
    if (fadeTimeout) {
      clearTimeout(fadeTimeout);
      fadeTimeout = null;
    }
    if (fadeInterval) {
      clearInterval(fadeInterval);
      fadeInterval = null;
    }
  }

  function playClickSparkle() {
    const now = performance.now();
    if (now - lastClickAt < 220) return;
    lastClickAt = now;

    clearTimers();
    clickAudio.pause();
    clickAudio.currentTime = 0;
    clickAudio.volume = CLICK_VOLUME;

    const p = clickAudio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {});
    }

    // Gently fade out the long echo tail so it stays crisp and non-distracting
    fadeTimeout = setTimeout(() => {
      const steps = 11;
      const stepMs = Math.floor(FADE_DURATION_MS / steps);
      let step = 0;
      fadeInterval = setInterval(() => {
        step++;
        const nextVol = CLICK_VOLUME * Math.max(0, 1 - step / steps);
        clickAudio.volume = nextVol;
        if (step >= steps) {
          clearInterval(fadeInterval);
          fadeInterval = null;
          clickAudio.pause();
          clickAudio.currentTime = 0;
        }
      }, stepMs);
    }, FADE_DELAY_MS);
  }

  const CLICK_SELECTOR = '.gallery-item, a, button, .marquee-logo-img';

  document.addEventListener('click', (e) => {
    const target = e.target && e.target.closest ? e.target.closest(CLICK_SELECTOR) : null;
    if (!target) return;
    playClickSparkle();
  });
}

/**
 * Soft, non-distracting Jingle Bells instrumental track loop
 */
function initBackgroundMusic() {
  const audio = document.getElementById('bgMusicAudio');
  const toggleBtn = document.getElementById('bgMusicToggle');
  const labelEl = document.getElementById('bgMusicLabel');
  if (!audio) return;

  const LOW_VOLUME = 0.14;
  audio.volume = LOW_VOLUME;
  audio.loop = true;

  let isPlaying = false;
  let userMuted = false;

  function updateToggleUI() {
    if (!toggleBtn) return;
    const active = isPlaying && !audio.paused;
    toggleBtn.classList.toggle('playing', active);
    toggleBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
    if (labelEl) {
      if (active) {
        labelEl.textContent = 'Jingle Bells · On';
      } else if (userMuted) {
        labelEl.textContent = 'Jingle Bells · Off';
      } else {
        labelEl.textContent = 'Play Jingle Bells';
      }
    }
  }

  function removeGestureListeners() {
    window.removeEventListener('pointerdown', startOnGesture);
    window.removeEventListener('keydown', startOnGesture);
    window.removeEventListener('touchstart', startOnGesture);
    window.removeEventListener('click', startOnGesture);
  }

  function startMusic() {
    if (userMuted || document.hidden) return;
    if (!audio.paused) {
      isPlaying = true;
      updateToggleUI();
      removeGestureListeners();
      return;
    }
    audio.volume = LOW_VOLUME;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.then(() => {
        isPlaying = true;
        updateToggleUI();
        removeGestureListeners();
      }).catch(() => {
        isPlaying = false;
        updateToggleUI();
      });
    } else {
      isPlaying = !audio.paused;
      updateToggleUI();
    }
  }

  function stopMusic() {
    audio.pause();
    isPlaying = false;
    updateToggleUI();
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (isPlaying && !audio.paused) {
        userMuted = true;
        stopMusic();
      } else {
        userMuted = false;
        startMusic();
      }
    });
  }

  function startOnGesture(e) {
    if (toggleBtn && toggleBtn.contains(e.target)) return;
    if (!userMuted) {
      startMusic();
    }
  }

  window.addEventListener('pointerdown', startOnGesture, { passive: true });
  window.addEventListener('keydown', startOnGesture, { passive: true });
  window.addEventListener('touchstart', startOnGesture, { passive: true });
  window.addEventListener('click', startOnGesture, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && isPlaying) {
      audio.pause();
      isPlaying = false;
    } else if (!document.hidden && !userMuted) {
      startMusic();
    }
  });

  window.addEventListener('load', () => {
    if (!userMuted && audio.paused) {
      startMusic();
    }
  }, { once: true });

  audio.addEventListener('canplay', () => {
    if (!userMuted && audio.paused) {
      startMusic();
    }
  }, { once: true });

  startMusic();
  updateToggleUI();
}

/**
 * Copy text to clipboard and trigger toast
 */
function copyContact(text, message) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(message || 'Copied to clipboard!');
    }).catch(() => {
      fallbackCopy(text, message);
    });
  } else {
    fallbackCopy(text, message);
  }
}

function fallbackCopy(text, message) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  document.body.appendChild(textArea);
  textArea.select();
  document.execCommand('copy');
  document.body.removeChild(textArea);
  showToast(message || 'Copied to clipboard!');
}

function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');
  if (!toast || !toastMsg) return;

  toastMsg.textContent = message;
  toast.classList.add('active');

  setTimeout(() => {
    toast.classList.remove('active');
  }, 2500);
}
