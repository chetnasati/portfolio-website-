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
    },
    p10: {
      title: 'Noir & Olive',
      subtitle: 'Designed a cohesive packaging suite and editorial tasting menu for Noir & Olive.',
      year: '2026',
      scope: 'Brand Packaging & Menu Design',
      client: 'Noir & Olive',
      duration: '2 weeks',
      summary: 'Comprehensive brand packaging system, outdoor launch signage, and Exclusive Media Preview menu crafted for Noir & Olive — spanning takeaway boxes, carry bags, coffee cup labels, cutlery kits, stickers, mug and coaster gift sets, tray mats, and print collateral unified by warm terracotta texture and gold botanical detailing.',
      challenge: 'Keeping visual identity consistent across varied structural formats — from tall takeaway envelopes and slender sandwich boxes to square cake boxes, mugs, coasters, and a four-course portrait tasting menu.',
      solution: 'Built a modular design system around the signature olive-branch arch crest, pairing refined serif typography, subtle tonal foliage accents, and fine gold framing across tactile terracotta stock.',
      email: 'chetnasati7@gmail.com',
      phone: '+91 9870638241',
      images: {
        col1: [
          'assets/images/noir-and-olive/preview_invite.jpg',
          'assets/images/noir-and-olive/mug_with_coaster.png',
          'assets/images/noir-and-olive/cake_box.png',
          'assets/images/noir-and-olive/wall_poster.jpg',
          'assets/images/noir-and-olive/carry_bag_box.webp',
          'assets/images/noir-and-olive/pizza_box.png',
          'assets/images/menu/noir_olive_logo.jpg',
          'assets/images/noir-and-olive/gourmet_box.png',
          'assets/images/noir-and-olive/sandwich.webp',
          'assets/images/menu/menu_plate.jpg',
          'assets/images/noir-and-olive/billboard_cropped.jpg'
        ],
        col2: [
          {
            background: 'assets/images/noir-and-olive/social_bg_chef.jpg',
            stack: [
              'assets/images/noir-and-olive/carousel_01.jpg',
              'assets/images/noir-and-olive/carousel_02.jpg',
              'assets/images/noir-and-olive/carousel_03.jpg',
              'assets/images/noir-and-olive/carousel_04.jpg'
            ],
            interval: 500,
            aspectRatio: '3 / 4'
          },
          'assets/images/noir-and-olive/takeaway_envelope.png',
          'assets/images/noir-and-olive/menu_soup_spread.jpg',
          'assets/images/noir-and-olive/tray_mat.jpg',
          'assets/images/noir-and-olive/menu_held.jpg',
          'assets/images/noir-and-olive/cutlery_box.png',
          'assets/images/noir-and-olive/coffee_cup_label.png',
          'assets/images/noir-and-olive/sandwich_box.png',
          'assets/images/noir-and-olive/meal_box.png',
          'assets/images/noir-and-olive/sticker.png',
          'assets/images/noir-and-olive/burger_box.png'
        ]
      }
    },
    p11: {
      title: 'One Plate Wonder',
      subtitle: 'Designed an integrated packaging suite and in-hotel dining campaign for Fortune’s curated single-box meal service.',
      year: '2026',
      scope: 'Brand Campaign & Packaging',
      client: 'Fortune Hotels (ITC)',
      duration: '2 weeks',
      summary: 'End-to-end visual campaign and takeaway packaging system for One Plate Wonder by Fortune — spanning kraft and royal-blue carry bags, wooden cutlery pouches, QR promo banners, table tents, lobby standees, framed wall posters, and social media creatives tailored for busy business travelers.',
      challenge: 'Communicating Fortune’s hospitality quality in a quick-service grab-and-go meal format while keeping every touchpoint—from lobby signage to takeaway sleeves—cohesive and immediately recognizable.',
      solution: 'Paired a bold hand-brushed wordmark and cutlery icon with deep navy and kraft paper contrast, clear sustainability badges, and consistent QR ordering callouts across digital, print, and physical packaging.',
      email: 'chetnasati7@gmail.com',
      phone: '+91 9870638241',
      images: {
        col1: [
          'assets/images/one-plate-wonder/wall_poster.jpg',
          'assets/images/one-plate-wonder/social_room.jpg',
          'assets/images/one-plate-wonder/takeaway_bag.jpg',
          'assets/images/one-plate-wonder/social_schedule.jpg'
        ],
        col2: [
          'assets/images/one-plate-wonder/cutlery_pouch.jpg',
          'assets/images/one-plate-wonder/standee.jpg',
          'assets/images/one-plate-wonder/coupon_banner.jpg',
          'assets/images/one-plate-wonder/table_tent.jpg'
        ]
      }
    },
    p12: {
      title: 'Analytics',
      subtitle: 'Designed the launch campaign, UI showcase graphics, and animated teaser for Songdew’s Pro Artists Analytics dashboard.',
      year: '2025',
      scope: 'Campaign, UI/UX & Motion',
      client: 'Songdew',
      duration: '2 weeks',
      summary: 'Cohesive product launch campaign for Songdew’s Pro Artists Analytics dashboard — featuring an animated teaser GIF, laptop and browser UI showcases, 3D data visualizations, and social launch creatives.',
      challenge: 'Translating multi-platform streaming metrics, time-range filters, and store breakdowns into bold, scroll-stopping social visuals that feel exciting to independent musicians.',
      solution: 'Paired Songdew’s electric royal-blue identity with crisp white UI mockups, 3D icons and charts, yellow Pro callout accents, and bold condensed headlines across static and motion assets.',
      email: 'chetnasati7@gmail.com',
      phone: '+91 9870638241',
      liveLink: 'https://www.behance.net/gallery/232939515/Analytics',
      images: {
        col1: [
          'assets/images/analytics/analytics_01.gif',
          'assets/images/analytics/analytics_03.webp',
          'assets/images/analytics/analytics_06.webp',
          'assets/images/analytics/analytics_08.webp'
        ],
        col2: [
          'assets/images/analytics/analytics_02.webp',
          'assets/images/analytics/analytics_05.webp',
          'assets/images/analytics/analytics_07.webp',
          'assets/images/analytics/analytics_09.webp'
        ],
        fullWidth: [
          'assets/images/analytics/analytics_04.webp'
        ]
      }
    },
    p13: {
      title: 'Trade Show event',
      subtitle: 'Designed a complete trade show booth identity, print collateral, and pre-event social campaign for Adventures Overland.',
      year: '2026',
      scope: 'Booth & Event Branding',
      client: 'Adventures Overland',
      duration: '3 weeks',
      summary: 'Designed a complete trade show booth for Adventures Overland, positioning the brand as a premium guided driving expedition company across the LA Travel & Adventure Show — covering the backdrop, world-map tablecloth, postcards, business cards, brochures, upcoming-trip calendar, and pre-event social creatives.',
      challenge: 'Creating a cohesive, attention-grabbing exhibition presence that communicates the spirit of overland expeditions and supercar drives consistently across large-format signage, handheld print, and social media.',
      solution: 'Anchored the booth around bold desert red-rock imagery, a custom dotted world-map orange tablecloth with expedition pins, QR-driven lead collateral, an animated brochure showcase, and matching pre-event posts.',
      email: 'chetnasati7@gmail.com',
      phone: '+91 9870638241',
      liveLink: 'https://www.behance.net/gallery/255159229/Trade-Show-event',
      images: {
        col1: [
          'assets/images/trade-show/booth_01.webp',
          'assets/images/trade-show/tablecloth.webp',
          'assets/images/trade-show/brochure_anim.gif',
          'assets/images/trade-show/social_01.webp',
          'assets/images/trade-show/social_03.webp'
        ],
        col2: [
          'assets/images/trade-show/backdrop.webp',
          'assets/images/trade-show/booth_full.webp',
          'assets/images/trade-show/collateral.webp',
          'assets/images/trade-show/social_02.webp',
          'assets/images/trade-show/social_04.webp'
        ]
      }
    },
    p14: {
      title: 'Social Media',
      subtitle: 'Designed swipeable Instagram-style carousel posts crafted to drive engagement and storytelling across travel and lifestyle brands.',
      year: '2026',
      scope: 'Social Media Design',
      client: 'Adventures Overland, Zomato, Songdew & Trezi',
      duration: '1 week',
      summary: 'Interactive social media carousel series across travel, consumer, music, and AR tech brands — including Adventures Overland destination carousels, Zomato Sustainability Goals, Songdew carousels, Trezi AR showcase, and single editorial posts.',
      challenge: 'Structuring destination insights across multi-slide portrait carousels so each frame feels cohesive while encouraging viewers to keep swiping to the end.',
      solution: 'Paired atmospheric destination photography and silent looping video clips with editorial card overlays, clean typographic pacing, and interactive bottom-dot carousels with left/right navigation and swipe support.',
      email: 'chetnasati7@gmail.com',
      phone: '+91 9870638241',
      images: {
        col1: [
          {
            label: 'Iceland',
            carousel: [
              'assets/images/social-media/iceland_01.png',
              'assets/images/social-media/iceland_02.png',
              'assets/images/social-media/iceland_03.png',
              'assets/images/social-media/iceland_04.png',
              'assets/images/social-media/iceland_05.png'
            ],
            aspectRatio: '4 / 5'
          },
          'assets/images/social-media/shilpi_ring.jpg',
          {
            label: 'Costa Rica',
            carousel: [
              'assets/images/social-media/costa_rica_01.png',
              'assets/images/social-media/costa_rica_02.png',
              'assets/images/social-media/costa_rica_03.png',
              'assets/images/social-media/costa_rica_04.png',
              'assets/images/social-media/costa_rica_05.png',
              'assets/images/social-media/costa_rica_06.png',
              'assets/images/social-media/costa_rica_07.png',
              'assets/images/social-media/costa_rica_08.png'
            ],
            aspectRatio: '4 / 5'
          },
          {
            label: 'Trezi — AR Showroom',
            carousel: [
              'assets/images/social-media/trezi_01.jpg',
              'assets/images/social-media/trezi_02.jpg',
              'assets/images/social-media/trezi_03.jpg',
              'assets/images/social-media/trezi_04.jpg'
            ],
            aspectRatio: '1 / 1'
          },
          {
            label: 'Songdew — Arya Salvi',
            carousel: [
              'assets/images/social-media/songdew_arya_01.jpg',
              'assets/images/social-media/songdew_arya_02.jpg',
              'assets/images/social-media/songdew_arya_03.jpg',
              'assets/images/social-media/songdew_arya_04.jpg',
              'assets/images/social-media/songdew_arya_05.jpg',
              'assets/images/social-media/songdew_arya_06.jpg',
              'assets/images/social-media/songdew_arya_07.jpg'
            ],
            aspectRatio: '4 / 5'
          },
          {
            label: 'Indian Himalayas — 13 Nights / 14 Days',
            carousel: [
              'assets/images/social-media/himalayas_01.jpg',
              'assets/images/social-media/himalayas_02.jpg',
              'assets/images/social-media/himalayas_03.jpg',
              'assets/images/social-media/himalayas_04.jpg',
              'assets/images/social-media/himalayas_05.jpg',
              'assets/images/social-media/himalayas_06.jpg'
            ],
            aspectRatio: '1 / 1'
          }
        ],
        col2: [
          {
            label: 'Zomato — New Sustainability Goals',
            className: 'zomato-muted',
            carousel: [
              'assets/images/social-media/zomato_01.png',
              'assets/images/social-media/zomato_02.png',
              'assets/images/social-media/zomato_03.png',
              'assets/images/social-media/zomato_04.png',
              'assets/images/social-media/zomato_05.png',
              'assets/images/social-media/zomato_06.png',
              'assets/images/social-media/zomato_07.png',
              'assets/images/social-media/zomato_08.png',
              'assets/images/social-media/zomato_09.png'
            ],
            aspectRatio: '1 / 1'
          },
          {
            label: 'Drive Iceland — 7 Nights / 8 Days',
            carousel: [
              'assets/images/social-media/iceland2_01.jpg',
              'assets/images/social-media/iceland2_02.jpg',
              'assets/images/social-media/iceland2_03.jpg',
              'assets/images/social-media/iceland2_04.jpg',
              'assets/images/social-media/iceland2_05.jpg',
              'assets/images/social-media/iceland2_06.jpg'
            ],
            aspectRatio: '1 / 1'
          },
          'assets/images/social-media/hampi_post.jpg',
          'assets/images/social-media/pedalstart_webinar.jpg',
          {
            label: 'Adventures Overland — Brand Carousel',
            carousel: [
              'assets/images/social-media/brand_01.jpg',
              'assets/images/social-media/brand_02.jpg',
              'assets/images/social-media/brand_03.jpg',
              'assets/images/social-media/brand_04.jpg',
              'assets/images/social-media/brand_05.jpg',
              'assets/images/social-media/brand_06.jpg',
              'assets/images/social-media/brand_07.jpg',
              'assets/images/social-media/brand_08.jpg'
            ],
            aspectRatio: '1 / 1'
          },
          {
            label: 'Morocco',
            carousel: [
              'assets/images/social-media/morocco_01.png',
              'assets/images/social-media/morocco_02.png',
              'assets/images/social-media/morocco_03.png',
              'assets/images/social-media/morocco_04.png',
              'assets/images/social-media/morocco_05.png',
              'assets/images/social-media/morocco_06.png',
              'assets/images/social-media/morocco_07.png',
              'assets/images/social-media/morocco_08.png',
              'assets/images/social-media/morocco_09.png',
              'assets/images/social-media/morocco_10.png',
              'assets/images/social-media/morocco_11.png',
              'assets/images/social-media/morocco_12.png',
              'assets/images/social-media/morocco_13.png',
              'assets/images/social-media/morocco_14.png'
            ],
            aspectRatio: '4 / 5'
          },
          'assets/images/social-media/iceland_post_01.jpg'
        ],
        col3: [
          {
            label: 'Costa Rica — 6 Nights, 7 Days',
            carousel: [
              'assets/images/social-media/cr3_01.mp4',
              'assets/images/social-media/cr3_02.mp4',
              'assets/images/social-media/cr3_03.png',
              'assets/images/social-media/cr3_04.png',
              'assets/images/social-media/cr3_05.mp4',
              'assets/images/social-media/cr3_06.mp4'
            ],
            aspectRatio: '4 / 5'
          },
          {
            label: 'Trezi — Take Metaverse to Your Clients',
            carousel: [
              'assets/images/social-media/trezi_meta_01.jpg',
              'assets/images/social-media/trezi_meta_02.jpg',
              'assets/images/social-media/trezi_meta_03.jpg',
              'assets/images/social-media/trezi_meta_04.jpg',
              'assets/images/social-media/trezi_meta_05.jpg'
            ],
            aspectRatio: '1 / 1'
          },
          {
            label: 'Extraordinary Experience',
            carousel: [
              'assets/images/social-media/experience_01.png',
              'assets/images/social-media/experience_02.png',
              'assets/images/social-media/experience_03.png',
              'assets/images/social-media/experience_04.png',
              'assets/images/social-media/experience_05.png',
              'assets/images/social-media/experience_06.png',
              'assets/images/social-media/experience_07.png',
              'assets/images/social-media/experience_08.png',
              'assets/images/social-media/experience_09.png',
              'assets/images/social-media/experience_10.png',
              'assets/images/social-media/experience_11.png',
              'assets/images/social-media/experience_12.png',
              'assets/images/social-media/experience_13.png',
              'assets/images/social-media/experience_14.png'
            ],
            aspectRatio: '4 / 5'
          },
          'assets/images/social-media/iceland_post_02.jpg',
          {
            label: 'Songdew — Important Update for Artists',
            carousel: [
              'assets/images/social-media/songdew_update_01.jpg',
              'assets/images/social-media/songdew_update_02.jpg',
              'assets/images/social-media/songdew_update_03.jpg',
              'assets/images/social-media/songdew_update_04.jpg'
            ],
            aspectRatio: '4 / 5'
          },
          'assets/images/social-media/trezi_christmas.jpg'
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
  let activeSlideshowIntervals = [];

  function clearSlideshows() {
    activeSlideshowIntervals.forEach(id => clearInterval(id));
    activeSlideshowIntervals = [];
    if (projectMediaGrid) {
      projectMediaGrid.querySelectorAll('video').forEach(video => {
        video.pause();
      });
    }
  }

  function createMediaCard(item, altText, classes = ['project-media-card']) {
    const card = document.createElement('div');
    if (item && typeof item === 'object' && Array.isArray(item.carousel) && item.carousel.length) {
      const extraClass = item.className ? [item.className] : [];
      card.className = [...classes, 'project-media-carousel', ...extraClass].join(' ');
      if (item.aspectRatio) {
        card.style.aspectRatio = item.aspectRatio;
      }

      const track = document.createElement('div');
      track.className = 'carousel-track';
      const slideLabel = item.label || altText;
      const slideEls = item.carousel.map((src, i) => {
        const isVideo = /\.(mp4|webm|mov)$/i.test(src);
        if (isVideo) {
          const video = document.createElement('video');
          video.src = src;
          video.muted = true;
          video.defaultMuted = true;
          video.setAttribute('muted', '');
          video.volume = 0;
          video.loop = true;
          video.setAttribute('loop', '');
          video.playsInline = true;
          video.setAttribute('playsinline', '');
          video.preload = i === 0 ? 'auto' : 'metadata';
          video.setAttribute('aria-label', `${slideLabel} — Slide ${i + 1}`);
          video.className = 'carousel-slide-media carousel-slide-video';
          video.draggable = false;
          if (i === 0) {
            video.autoplay = true;
            video.setAttribute('autoplay', '');
          }
          // Keep audio permanently silenced even if toggled externally
          video.addEventListener('volumechange', () => {
            if (!video.muted || video.volume !== 0) {
              video.muted = true;
              video.volume = 0;
            }
          });
          track.appendChild(video);
          return video;
        }

        const img = document.createElement('img');
        img.src = src;
        img.alt = `${slideLabel} — Slide ${i + 1}`;
        img.loading = i === 0 ? 'eager' : 'lazy';
        img.draggable = false;
        img.className = 'carousel-slide-media carousel-slide-img';
        track.appendChild(img);
        return img;
      });
      card.appendChild(track);

      const total = item.carousel.length;
      let index = 0;

      const prevBtn = document.createElement('button');
      prevBtn.type = 'button';
      prevBtn.className = 'carousel-nav-btn carousel-prev';
      prevBtn.setAttribute('aria-label', 'Previous slide');
      prevBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>';

      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'carousel-nav-btn carousel-next';
      nextBtn.setAttribute('aria-label', 'Next slide');
      nextBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>';

      const scrim = document.createElement('div');
      scrim.className = 'carousel-bottom-scrim';
      scrim.setAttribute('aria-hidden', 'true');

      const dotsWrap = document.createElement('div');
      dotsWrap.className = 'carousel-dots';
      dotsWrap.setAttribute('role', 'tablist');
      dotsWrap.setAttribute('aria-label', 'Carousel pagination');

      const dotBtns = item.carousel.map((_, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = i === 0 ? 'carousel-dot active' : 'carousel-dot';
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
        dot.addEventListener('click', (e) => {
          e.stopPropagation();
          goToSlide(i);
        });
        dotsWrap.appendChild(dot);
        return dot;
      });

      function updateUI() {
        track.style.transform = `translateX(-${index * 100}%)`;
        slideEls.forEach((el, i) => {
          if (el.tagName === 'VIDEO') {
            if (i === index) {
              el.muted = true;
              el.volume = 0;
              el.play().catch(() => {});
            } else {
              el.pause();
            }
          }
        });
        dotBtns.forEach((dot, i) => {
          const isActive = i === index;
          dot.classList.toggle('active', isActive);
          dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });
        const activeDot = dotBtns[index];
        if (activeDot && dotsWrap.scrollWidth > dotsWrap.clientWidth) {
          const targetLeft = activeDot.offsetLeft - (dotsWrap.clientWidth / 2) + (activeDot.offsetWidth / 2);
          dotsWrap.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
        }
        prevBtn.hidden = index === 0;
        nextBtn.hidden = index === total - 1;
      }

      function goToSlide(nextIdx) {
        index = Math.max(0, Math.min(total - 1, nextIdx));
        updateUI();
      }

      prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        goToSlide(index - 1);
      });
      nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        goToSlide(index + 1);
      });

      // Swipe / drag support
      let startX = null;
      card.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button')) return;
        startX = e.clientX;
      });
      card.addEventListener('pointerup', (e) => {
        if (startX === null) return;
        const dx = e.clientX - startX;
        startX = null;
        if (Math.abs(dx) > 40) {
          goToSlide(dx < 0 ? index + 1 : index - 1);
        }
      });
      card.addEventListener('pointercancel', () => {
        startX = null;
      });

      if (total > 1) {
        card.appendChild(prevBtn);
        card.appendChild(nextBtn);
        card.appendChild(scrim);
        card.appendChild(dotsWrap);
        updateUI();
      }
      return card;
    }

    if (item && typeof item === 'object' && Array.isArray(item.stack) && item.stack.length) {
      card.className = [...classes, 'project-media-stack'].join(' ');
      if (item.aspectRatio) {
        card.style.aspectRatio = item.aspectRatio;
      }

      if (item.background) {
        const bgImg = document.createElement('img');
        bgImg.src = item.background;
        bgImg.alt = altText;
        bgImg.loading = 'eager';
        bgImg.className = 'stack-bg-img';
        card.appendChild(bgImg);

        const scrim = document.createElement('div');
        scrim.className = 'stack-bg-scrim';
        scrim.setAttribute('aria-hidden', 'true');
        card.appendChild(scrim);
      }

      const stage = document.createElement('div');
      stage.className = 'stack-stage';

      const stackEls = item.stack.map((src, i) => {
        const img = document.createElement('img');
        img.src = src;
        img.alt = altText;
        img.loading = 'eager';
        img.className = i === 0 ? 'stack-item-img is-visible' : 'stack-item-img';
        stage.appendChild(img);
        return img;
      });
      card.appendChild(stage);

      if (stackEls.length > 1) {
        let current = 0;
        const intervalMs = typeof item.interval === 'number' ? item.interval : 500;
        const timerId = setInterval(() => {
          stackEls[current].classList.remove('is-visible');
          current = (current + 1) % stackEls.length;
          stackEls[current].classList.add('is-visible');
        }, intervalMs);
        activeSlideshowIntervals.push(timerId);
      }
      return card;
    }

    if (item && typeof item === 'object' && Array.isArray(item.slides) && item.slides.length) {
      card.className = [...classes, 'project-media-slideshow'].join(' ');
      if (item.aspectRatio) {
        card.style.aspectRatio = item.aspectRatio;
      }
      const slideEls = item.slides.map((src, i) => {
        const img = document.createElement('img');
        img.src = src;
        img.alt = altText;
        img.loading = 'eager';
        img.className = i === 0 ? 'slide-img active' : 'slide-img';
        card.appendChild(img);
        return img;
      });
      if (slideEls.length > 1) {
        let current = 0;
        const intervalMs = typeof item.interval === 'number' ? item.interval : 500;
        const timerId = setInterval(() => {
          slideEls[current].classList.remove('active');
          current = (current + 1) % slideEls.length;
          slideEls[current].classList.add('active');
        }, intervalMs);
        activeSlideshowIntervals.push(timerId);
      }
      return card;
    }

    card.className = classes.join(' ');
    const img = document.createElement('img');
    img.src = item;
    img.alt = altText;
    img.loading = 'lazy';
    card.appendChild(img);
    return card;
  }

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
    clearSlideshows();
    if (embedResizeObserver) {
      embedResizeObserver.disconnect();
      embedResizeObserver = null;
    }

    if (projectMediaGrid) {
      projectMediaGrid.innerHTML = '';

      if (data.embedUrl) {
        projectMediaGrid.classList.add('single-card-mode');
        projectMediaGrid.classList.remove('three-col-mode');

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
        const hasCol3 = Array.isArray(data.images.col3) && data.images.col3.length > 0;
        projectMediaGrid.classList.toggle('three-col-mode', hasCol3);

        // Column 1
        const col1Div = document.createElement('div');
        col1Div.className = 'project-media-col';
        data.images.col1.forEach((item, index) => {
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
          col1Div.appendChild(createMediaCard(item, data.title, classes));
        });

        // Column 2
        const col2Div = document.createElement('div');
        col2Div.className = 'project-media-col';
        data.images.col2.forEach(item => {
          const classes = projectId === 'p9'
            ? ['project-media-card', 'project-media-white']
            : ['project-media-card'];
          col2Div.appendChild(createMediaCard(item, data.title, classes));
        });

        projectMediaGrid.appendChild(col1Div);
        projectMediaGrid.appendChild(col2Div);

        // Optional Column 3 (Instagram-style 3-up grid)
        if (hasCol3) {
          const col3Div = document.createElement('div');
          col3Div.className = 'project-media-col';
          data.images.col3.forEach(item => {
            col3Div.appendChild(createMediaCard(item, data.title, ['project-media-card']));
          });
          projectMediaGrid.appendChild(col3Div);
        }

        // Optional full-width cards placed at the bottom across both columns
        if (Array.isArray(data.images.fullWidth) && data.images.fullWidth.length) {
          data.images.fullWidth.forEach(imgSrc => {
            const card = document.createElement('div');
            card.className = 'project-media-card project-media-full';
            const img = document.createElement('img');
            img.src = imgSrc;
            img.alt = data.title;
            img.loading = 'lazy';
            card.appendChild(img);
            projectMediaGrid.appendChild(card);
          });
        }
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
        clearSlideshows();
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
