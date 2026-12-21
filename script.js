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

    // Reset Scroll Position
    if (projectSidebar) projectSidebar.scrollTop = 0;
    const galleryPanel = document.querySelector('.project-gallery-panel');
    if (galleryPanel) galleryPanel.scrollTop = 0;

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
      if (projectPageOverlay && !projectPageOverlay.classList.contains('active') && projectMediaGrid) {
        if (embedResizeObserver) {
          embedResizeObserver.disconnect();
          embedResizeObserver = null;
        }
        if (projectMediaGrid.classList.contains('single-card-mode')) {
          projectMediaGrid.innerHTML = '';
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
});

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
