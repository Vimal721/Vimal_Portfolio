/* ==========================================================================
   script.js: all behaviour for the portfolio.

   Contents (each part is one small module with one job)
     1. config       site content: text, links, images, icons
     2. utils        shared helpers
     3. hero         typing headline and title sizing
     4. navigation   mobile menu, scroll progress, back-to-top, slanted titles
     5. projects     project cards, carousels, details dialog
     6. sections     services, process steps, copy email
     7. background   growing forest and sparkle cursor
     8. animations   scroll reveal animations (GSAP)
     9. main         starts everything
   ========================================================================== */

/* ==========================================================================
   config.js: all site content and settings in one place.
   Edit text, links, images and icons here instead of hunting through the code.
   ========================================================================== */
(function () {
  'use strict';

  const App = (window.App = window.App || { modules: {} });

  /** Build an array by calling fn(1), fn(2) ... fn(count). */
  const range = (count, fn) => Array.from({ length: count }, (_, i) => fn(i + 1));
  const pad = (number, length = 2) => String(number).padStart(length, '0');

  App.config = {
    email: 'vimal07021@gmail.com',

    /** Words typed (and deleted) after "Websites for" in the hero. */
    typedWords: ['clinics.', 'studios.', 'shops.', 'cafes.', 'brands.'],

    services: [
      { icon: 'layers', text: 'Business websites that showcase your services' },
      { icon: 'zap', text: 'Minimal text animation and smooth scrolling' },
      { icon: 'type', text: 'Fonts and styling chosen to fit your brand' },
      { icon: 'phone', text: 'Fast and responsive on every screen' },
      { icon: 'search', text: 'SEO-friendly setup with meta tags and keywords' },
    ],

    steps: [
      { icon: 'chat', title: 'Talk', text: 'Share your details, ideas, the services you want to present, the pages you need and your budget.' },
      { icon: 'pen', title: 'Design', text: 'I build the website and share the finished design for your approval.' },
      { icon: 'check', title: 'Refine', text: 'If you need any changes, let me know and I will customise them.' },
      { icon: 'globe', title: 'Domain', text: 'After the design is finalised, you buy your own domain using your business email. I will guide you.' },
      { icon: 'cloud', title: 'Hosting', text: 'Buy hosting if you need it, or use free hosting on Cloudflare.' },
      { icon: 'send', title: 'Launch', text: 'Your website goes live.' },
    ],

    projects: [
      {
        id: 'alder-oak',
        title: 'Alder & Oak Interiors',
        status: 'Live',
        summary: 'Website for an interior design studio in Nagercoil, covering homes, offices and retail spaces.',
        highlights: [
          'Hero slider, services and why-choose-us sections',
          'Swipeable project gallery with browse-by-room filters',
          'Process steps, client reviews, FAQs and an enquiry form',
          'Responsive from desktop to mobile, with WhatsApp chat',
        ],
        url: 'https://vimal721.github.io/Sample-Interior-Design/',
        gallery: {
          desktop: range(10, (i) => `images/alder-oak/desktop-${pad(i)}.jpg`),
          mobile: range(9, (i) => `images/alder-oak/mobile-${pad(i)}.jpg`),
        },
      },
      {
        id: 'kanya-smile',
        title: 'Kanya Smile Dental Care',
        status: 'In progress',
        summary: 'Website for a dental clinic in Nagercoil, built to explain treatments, introduce the doctors and encourage consultations.',
        highlights: [
          'Hero slider, about the clinic and founder profile',
          'Service cards, each with its own treatment page',
          'Doctor profiles that open in a popup',
          'Patient testimonials, a transparency promise and a booking call to action',
        ],
        url: '', // add the live link here when the site is published
        gallery: {
          desktop: range(13, (i) => `images/kanya-smile/${pad(i)}.jpg`),
          mobile: [],
        },
      },
    ],

    /** SVG path data for every icon (24x24 grid, stroke style). */
    icons: {
      chat: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
      pen: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
      check: 'M20 6 9 17l-5-5',
      globe: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20',
      send: 'M22 2 11 13M22 2l-7 20-4-9-9-4z',
      layers: 'M12 2 2 7l10 5 10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
      phone: 'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM12 18h.01',
      type: 'M4 7V4h16v3M9 20h6M12 4v16',
      zap: 'M13 2 3 14h9l-1 8 10-12h-9z',
      cloud: 'M18 10h-1.3A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z',
      search: 'M11 3a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM21 21l-4.3-4.3',
      instagram: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM17.5 6.5h.01',
      github: 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22',
      copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
      menu: 'M3 6h18M3 12h18M3 18h18',
      close: 'M18 6 6 18M6 6l12 12',
      up: 'M12 19V5M5 12l7-7 7 7'
    },
  };
})();

/* ==========================================================================
   utils.js: small helpers shared by every module.
   ========================================================================== */
(function () {
  'use strict';

  const App = window.App;

  const qs = (selector, root = document) => root.querySelector(selector);
  const qsa = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /** Resolve an image path. A build step may provide App.assetMap to inline assets. */
  const assetUrl = (path) => (App.assetMap && App.assetMap[path]) || path;

  /** SVG markup for a named icon from config.icons. */
  const icon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${App.config.icons[name]}"/></svg>`;

  /** Fill every [data-icon] element inside root with its SVG. */
  const renderIcons = (root = document) => {
    qsa('[data-icon]', root).forEach((el) => { el.innerHTML = icon(el.dataset.icon); });
  };

  /** Run fn at most once per animation frame (for scroll / pointer handlers). */
  const onNextFrame = (fn) => {
    let queued = false;
    return (...args) => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; fn(...args); });
    };
  };

  App.utils = { qs, qsa, clamp, prefersReducedMotion, hasFinePointer, assetUrl, icon, renderIcons, onNextFrame };
})();

/* ==========================================================================
   hero.js: typing headline and automatic title sizing.
   ========================================================================== */
(function () {
  'use strict';

  const { qs, prefersReducedMotion } = App.utils;
  const { typedWords } = App.config;

  const TYPE_DELAY_MS = 95;
  const DELETE_DELAY_MS = 45;
  const PAUSE_AFTER_WORD_MS = 1500;
  const PAUSE_BEFORE_NEXT_MS = 350;
  const ONE_LINE_MIN_WIDTH = 481;   // below this width the typed word goes on its own line (see style.css)

  /** Types each word, pauses, deletes it, then moves to the next one. */
  function startTyping() {
    const target = qs('#hero-typed');
    if (prefersReducedMotion) { target.textContent = typedWords[0]; return; }

    let wordIndex = 0;
    let charCount = 0;
    let isDeleting = false;

    (function step() {
      const word = typedWords[wordIndex];
      charCount += isDeleting ? -1 : 1;
      target.textContent = word.slice(0, charCount);

      let delay = isDeleting ? DELETE_DELAY_MS : TYPE_DELAY_MS;
      if (!isDeleting && charCount === word.length) {
        isDeleting = true;
        delay = PAUSE_AFTER_WORD_MS;
      } else if (isDeleting && charCount === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % typedWords.length;
        delay = PAUSE_BEFORE_NEXT_MS;
      }
      setTimeout(step, delay);
    })();
  }

  /**
   * Screens 481px and wider: choose the largest font size at which the longest possible
   * headline ("Websites for <longest word>") still fits on one line.
   */
  function fitTitleToOneLine() {
    const title = qs('.hero__title');
    if (window.innerWidth < ONE_LINE_MIN_WIDTH) { title.style.fontSize = ''; return; }

    const longestWord = typedWords.reduce((a, b) => (b.length > a.length ? b : a));
    const probe = document.createElement('span');
    probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font-size:100px';
    probe.textContent = `Websites for ${longestWord}`;
    title.appendChild(probe);
    const widthAt100px = probe.offsetWidth;
    title.removeChild(probe);

    if (widthAt100px) {
      const MAX_FONT_PX = 84;
      const MIN_FONT_PX = 16;
      let size = Math.min((title.clientWidth / widthAt100px) * 100 * 0.9, MAX_FONT_PX);
      title.style.fontSize = `${size}px`;
      // Safety net: shrink a little more if the text still spills out of its column
      while (title.scrollWidth > title.clientWidth + 1 && size > MIN_FONT_PX) {
        size *= 0.97;
        title.style.fontSize = `${size}px`;
      }
    }
  }

  App.modules.hero = {
    init() {
      startTyping();
      fitTitleToOneLine();
      window.addEventListener('resize', fitTitleToOneLine);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitTitleToOneLine);
    },
  };
})();

/* ==========================================================================
   navigation.js: mobile menu, scroll progress, back-to-top button and the
   section titles that straighten when the cursor gets close.
   ========================================================================== */
(function () {
  'use strict';

  const { qs, qsa, icon, hasFinePointer, onNextFrame } = App.utils;

  const BACK_TO_TOP_AFTER_PX = 500;
  const NEAR_MARGIN_X = 30;
  const NEAR_MARGIN_Y = 24;

  function initMobileMenu() {
    const toggle = qs('#menu-toggle');
    const panel = qs('#menu-panel');
    const backdrop = qs('#menu-backdrop');

    const setOpen = (isOpen) => {
      panel.classList.toggle('is-open', isOpen);
      backdrop.classList.toggle('is-open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
      toggle.innerHTML = icon(isOpen ? 'close' : 'menu');
    };

    setOpen(false);
    toggle.addEventListener('click', () => setOpen(!panel.classList.contains('is-open')));
    backdrop.addEventListener('click', () => setOpen(false));
    panel.addEventListener('click', (event) => { if (event.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') setOpen(false); });
  }

  function initScrollUi() {
    const progress = qs('#scroll-progress');
    const backToTop = qs('#back-to-top');

    const update = onNextFrame(() => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${maxScroll > 0 ? window.scrollY / maxScroll : 0})`;
      backToTop.classList.toggle('is-visible', window.scrollY > BACK_TO_TOP_AFTER_PX);
    });

    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /** Section titles stay slanted; they straighten while the cursor is near them. */
  function initTitleProximity() {
    if (!hasFinePointer) return;
    const titles = qsa('.section__title');

    window.addEventListener('pointermove', (event) => {
      titles.forEach((title) => {
        const box = title.getBoundingClientRect();
        const isNear =
          event.clientX > box.left - NEAR_MARGIN_X && event.clientX < box.right + NEAR_MARGIN_X &&
          event.clientY > box.top - NEAR_MARGIN_Y && event.clientY < box.bottom + NEAR_MARGIN_Y;
        title.classList.toggle('is-near', isNear);
      });
    });
  }

  App.modules.navigation = {
    init() {
      initMobileMenu();
      initScrollUi();
      initTitleProximity();
    },
  };
})();

/* ==========================================================================
   projects.js: project cards, image carousels and the details dialog.
   ========================================================================== */
(function () {
  'use strict';

  const { qs, qsa, assetUrl, icon, hasFinePointer, prefersReducedMotion } = App.utils;
  const { projects } = App.config;

  const SLIDE_INTERVAL_MS = 3200;
  const TILT_DEGREES = 10;

  /** Markup for an auto-playing carousel. Use modifier "carousel--phone" for mobile shots. */
  function carouselMarkup(imagePaths, modifier = '') {
    const slides = imagePaths
      .map((path, i) => `<img class="carousel__slide${i === 0 ? ' is-active' : ''}" src="${assetUrl(path)}" alt="Project screenshot ${i + 1}">`)
      .join('');
    const dots = imagePaths.map((_, i) => `<i class="carousel__dot${i === 0 ? ' is-active' : ''}"></i>`).join('');
    return `<div class="carousel ${modifier}">${slides}<div class="carousel__dots">${dots}</div></div>`;
  }

  /** Move every carousel on the page to its next slide. */
  function advanceCarousels() {
    qsa('.carousel').forEach((carousel) => {
      const slides = qsa('.carousel__slide', carousel);
      const dots = qsa('.carousel__dot', carousel);
      const current = Math.max(0, slides.findIndex((slide) => slide.classList.contains('is-active')));
      const next = (current + 1) % slides.length;
      slides[current].classList.remove('is-active');
      dots[current].classList.remove('is-active');
      slides[next].classList.add('is-active');
      dots[next].classList.add('is-active');
    });
  }

  function renderCards() {
    qs('#projects').innerHTML = projects
      .map((project) => `
        <button class="project-card" type="button" data-project="${project.id}" aria-label="Open ${project.title} details">
          ${carouselMarkup(project.gallery.desktop)}
          <h3 class="project-card__title">${project.title}</h3>
          <p class="project-card__summary">${project.summary}</p>
          <span class="badge">${project.status}</span>
          <span class="badge badge--view">View details</span>
        </button>`)
      .join('');
  }

  /** Cards tilt slightly towards the cursor (desktop only). */
  function enableCardTilt() {
    if (!hasFinePointer || prefersReducedMotion) return;
    qsa('.project-card').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const box = card.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - 0.5;
        const y = (event.clientY - box.top) / box.height - 0.5;
        card.style.transform = `rotateY(${x * TILT_DEGREES}deg) rotateX(${-y * TILT_DEGREES}deg) scale(1.02)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }

  function initDialog() {
    const dialog = qs('#project-dialog');
    const body = qs('#dialog-body');
    const root = document.documentElement;

    const open = (project) => {
      const hasPhoneShots = project.gallery.mobile.length > 0;
      const gallery = hasPhoneShots
        ? carouselMarkup(project.gallery.desktop) + carouselMarkup(project.gallery.mobile, 'carousel--phone')
        : carouselMarkup(project.gallery.desktop);
      const action = project.url
        ? `<a class="btn" href="${project.url}" target="_blank" rel="noopener">Visit live site</a>`
        : '<span class="badge">Launching soon</span>';

      body.innerHTML = `
        <div class="project-dialog__gallery${hasPhoneShots ? '' : ' project-dialog__gallery--single'}">${gallery}</div>
        <h3 class="project-dialog__title">${project.title}</h3>
        <p class="project-dialog__summary">${project.summary}</p>
        <ul class="project-dialog__highlights">${project.highlights.map((item) => `<li>${item}</li>`).join('')}</ul>
        ${action}`;

      dialog.showModal();
      root.classList.add('is-scroll-locked');   // the page behind must not scroll
    };

    qs('#projects').addEventListener('click', (event) => {
      const card = event.target.closest('.project-card');
      if (card) open(projects.find((project) => project.id === card.dataset.project));
    });

    qs('#dialog-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => root.classList.remove('is-scroll-locked'));
  }

  App.modules.projects = {
    init() {
      renderCards();
      enableCardTilt();
      initDialog();
      setInterval(advanceCarousels, SLIDE_INTERVAL_MS);
    },
  };
})();

/* ==========================================================================
   sections.js: services list, process steps (with the scroll-following line)
   and the contact copy button.
   ========================================================================== */
(function () {
  'use strict';

  const { qs, clamp, icon, prefersReducedMotion } = App.utils;
  const { services, steps, email } = App.config;

  const TOAST_DURATION_MS = 2200;
  const LINE_EASING = 0.12;
  const LINE_TRIGGER_RATIO = 0.65;   // the line reaches a step when it is 65% down the screen

  function renderServices() {
    qs('#services-list').innerHTML = services
      .map((item) => `<li class="service"><span class="icon-circle">${icon(item.icon)}</span>${item.text}</li>`)
      .join('');
  }

  function renderSteps() {
    qs('#steps-list').innerHTML = steps
      .map((step) => `
        <li class="step">
          <span class="icon-circle step__icon">${icon(step.icon)}</span>
          <div>
            <h3 class="step__title">${step.title}</h3>
            <p class="step__text">${step.text}</p>
          </div>
        </li>`)
      .join('');
  }

  /**
   * The glowing line and dot follow the scroll position in both directions:
   * they grow downwards while scrolling down and shrink back up while scrolling up.
   */
  function followScroll() {
    const container = qs('#steps');
    const line = qs('#steps-line');
    const dot = qs('#steps-dot');
    let current = 0;
    let target = 0;
    let isAnimating = false;

    const paint = () => {
      line.style.transform = `scaleY(${current.toFixed(4)})`;
      dot.style.top = `${current * 100}%`;
    };

    const animate = () => {
      current += (target - current) * LINE_EASING;
      if (Math.abs(target - current) < 0.001) current = target;
      paint();
      if (current !== target) requestAnimationFrame(animate); else isAnimating = false;
    };

    const update = () => {
      const box = container.getBoundingClientRect();
      target = clamp((window.innerHeight * LINE_TRIGGER_RATIO - box.top) / box.height, 0, 1);
      if (prefersReducedMotion) { current = target; paint(); return; }
      if (!isAnimating) { isAnimating = true; requestAnimationFrame(animate); }
    };

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  function initCopyEmail() {
    const toast = qs('#toast');
    const showToast = (message) => {
      toast.textContent = message;
      toast.classList.add('is-visible');
      setTimeout(() => toast.classList.remove('is-visible'), TOAST_DURATION_MS);
    };

    qs('#copy-email').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(email);
        showToast('Email copied');
      } catch (error) {
        showToast('Select the email and copy it');
      }
    });
  }

  App.modules.sections = {
    init() {
      renderServices();
      renderSteps();
      followScroll();
      initCopyEmail();
    },
  };
})();

/* ==========================================================================
   background.js: the living forest (trees grow as you scroll) and the
   sparkle trail that follows the cursor.
   ========================================================================== */
(function () {
  'use strict';

  const { qs, clamp, prefersReducedMotion, hasFinePointer } = App.utils;
  const rootElement = document.documentElement;

  /* ---------------------------------------------------------------- Forest */
  function initForest() {
    const canvas = qs('#forest-canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const MAX_DEPTH = 7;              // how many times each branch splits
    const FRAME_INTERVAL_MS = 50;     // about 20 frames per second (lighter on the GPU)
    const SPORE_COUNT = 45;
    const SHAKE_RADIUS = 0.22;        // trees shake when the cursor is within 22% of screen width

    const state = { width: 0, height: 0, time: 0, growth: 0.35, leaf: 0, lastFrame: 0, pointer: { x: -999, y: -999 } };

    // Seeded random numbers: the forest looks the same on every visit.
    let seed = 7;
    const random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const branchSpread = Array.from({ length: 300 }, () => 0.26 + random() * 0.34);
    const branchShrink = Array.from({ length: 300 }, () => 0.7 + random() * 0.12);

    const branchColour = Array.from({ length: MAX_DEPTH + 1 }, (_, depth) =>
      `hsla(${145 + depth * 2}, ${60 + depth * 4}%, ${9 + depth * 4}%, 0.9)`);

    // x: horizontal position (0-1), scale: size, lean: tilt towards the centre, alpha: far trees are fainter
    const trees = [
      { x: 0.3, scale: 0.42, lean: 0.4, alpha: 0.5, shake: 0 },
      { x: 0.72, scale: 0.46, lean: -0.4, alpha: 0.5, shake: 0 },
      { x: 0.06, scale: 1, lean: 1, alpha: 1, shake: 0 },
      { x: 0.94, scale: 0.95, lean: -1, alpha: 1, shake: 0 },
    ];

    const spores = Array.from({ length: SPORE_COUNT }, () => ({
      x: random(), y: random(), radius: 0.6 + random() * 1.8, speed: 0.02 + random() * 0.06, phase: random() * 6,
    }));

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio, 1.25);
      state.width = window.innerWidth;
      state.height = window.innerHeight;
      canvas.width = state.width * ratio;
      canvas.height = state.height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    /** Draws one branch, then its two child branches (recursion). */
    function drawBranch(tree, index, x, y, angle, length, depth, lineWidth) {
      const growth = clamp((state.growth - (depth / (MAX_DEPTH + 1)) * 0.75) / 0.25, 0, 1);
      if (growth === 0) return;

      // Gentle wind sway, plus a quick shake when the cursor is near this tree
      angle += Math.sin(state.time * 0.7 + depth * 0.5 + index * 0.3) * 0.012 * (depth + 1);
      angle += Math.sin(state.time * 18 + depth * 1.7 + index) * 0.006 * (depth + 1) * tree.shake;

      const endX = x + Math.cos(angle) * length * growth;
      const endY = y + Math.sin(angle) * length * growth;
      ctx.strokeStyle = branchColour[depth];
      ctx.lineWidth = lineWidth;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(endX, endY);
      ctx.stroke();
      if (growth < 1) return;

      if (depth >= MAX_DEPTH - 2 && state.leaf > 0) {   // glowing leaves on the outer branches
        ctx.fillStyle = `${index % 3 ? 'rgba(141,255,158,' : 'rgba(25,230,92,'}${0.5 * state.leaf})`;
        ctx.beginPath();
        ctx.arc(endX, endY, (1.6 + branchSpread[index] * 5) * state.leaf, 0, Math.PI * 2);
        ctx.fill();
      }

      if (depth < MAX_DEPTH) {
        const spread = branchSpread[index];
        const childLength = length * branchShrink[index];
        drawBranch(tree, 2 * index + 1, endX, endY, angle - spread, childLength, depth + 1, lineWidth * 0.72);
        drawBranch(tree, 2 * index + 2, endX, endY, angle + spread * 0.9, childLength * 0.96, depth + 1, lineWidth * 0.72);
      }
    }

    function drawSpores() {
      spores.forEach((spore) => {
        spore.y -= spore.speed * 0.033;
        if (spore.y < -0.02) spore.y = 1.02;

        let px = spore.x * state.width + Math.sin(state.time * 0.5 + spore.phase) * 20;
        let py = spore.y * state.height;
        const dx = px - state.pointer.x;
        const dy = py - state.pointer.y;
        const distanceSquared = dx * dx + dy * dy;
        if (distanceSquared < 28000) {   // spores drift away from the cursor
          const push = 0.18 * (1 - distanceSquared / 28000);
          px -= dx * push;
          py -= dy * push;
        }

        ctx.fillStyle = `rgba(170,255,185,${0.3 + 0.4 * Math.sin(state.time * 1.2 + spore.phase)})`;
        ctx.beginPath();
        ctx.arc(px, py, spore.radius, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function draw() {
      ctx.clearRect(0, 0, state.width, state.height);

      const maxScroll = rootElement.scrollHeight - window.innerHeight;
      const scrollRatio = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      const growthTarget = 0.35 + 0.65 * clamp(scrollRatio, 0, 1);
      state.growth = prefersReducedMotion ? growthTarget : state.growth + (growthTarget - state.growth) * 0.06;
      state.leaf = clamp((state.growth - 0.55) / 0.4, 0, 1);

      ctx.lineCap = 'round';
      trees.forEach((tree) => {
        const shakeTarget = hasFinePointer ? clamp(1 - Math.abs(state.pointer.x / state.width - tree.x) / SHAKE_RADIUS, 0, 1) : 0;
        tree.shake += (shakeTarget - tree.shake) * 0.15;
        ctx.globalAlpha = tree.alpha;
        drawBranch(tree, 0, state.width * tree.x, state.height + 4, -Math.PI / 2 + tree.lean * 0.22, state.height * 0.2 * tree.scale, 0, 15 * tree.scale);
      });
      ctx.globalAlpha = 1;
      drawSpores();
    }

    function loop(timestamp) {
      requestAnimationFrame(loop);
      const dialogIsOpen = rootElement.classList.contains('is-scroll-locked');   // save power while a dialog is open
      if (timestamp - state.lastFrame < FRAME_INTERVAL_MS || dialogIsOpen) return;
      state.lastFrame = timestamp;
      state.time = timestamp / 1000;
      draw();
    }

    resize();
    window.addEventListener('resize', () => { resize(); if (prefersReducedMotion) draw(); });
    window.addEventListener('pointermove', (event) => { state.pointer.x = event.clientX; state.pointer.y = event.clientY; });

    if (prefersReducedMotion) {
      draw();
      window.addEventListener('scroll', draw, { passive: true });
    } else {
      requestAnimationFrame(loop);
    }
  }

  /* -------------------------------------------------------------- Sparkles */
  function initSparkles() {
    if (!hasFinePointer) return;

    const canvas = qs('#sparkle-canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const MAX_PARTICLES = 90;
    const MIN_MOVE_SQUARED = 64;      // spawn only after the cursor moved about 8px
    const particles = [];
    let lastX = -99;
    let lastY = -99;
    let isRunning = false;
    let colour = '#7dffa0';

    const readColour = () => {
      colour = getComputedStyle(rootElement).getPropertyValue('--color-sparkle').trim() || colour;
    };

    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };

    function render() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = colour;

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.life -= 1;
        if (p.life <= 0) { particles.splice(i, 1); continue; }

        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.004;
        ctx.globalAlpha = p.alpha * Math.min(1, (p.life / p.maxLife) * 1.6) * (0.65 + 0.35 * Math.sin(p.life * 0.3 + p.phase));

        if (p.isStar) {   // tiny "+" shaped sparkle
          ctx.fillRect(p.x - p.radius * 2.2, p.y - 0.4, p.radius * 4.4, 0.8);
          ctx.fillRect(p.x - 0.4, p.y - p.radius * 2.2, 0.8, p.radius * 4.4);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (particles.length) {
        requestAnimationFrame(render);
      } else {
        isRunning = false;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }

    window.addEventListener('pointermove', (event) => {
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      if (dx * dx + dy * dy < MIN_MOVE_SQUARED) return;
      lastX = event.clientX;
      lastY = event.clientY;

      for (let n = 0; n < 2; n += 1) {
        const life = 40 + Math.random() * 30;
        particles.push({
          x: event.clientX + (Math.random() - 0.5) * 10,
          y: event.clientY + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.4,
          radius: 0.6 + Math.random() * 1.4,
          life,
          maxLife: life,
          alpha: 0.45 + Math.random() * 0.1,   // about 50% opacity
          isStar: Math.random() < 0.3,
          phase: Math.random() * 6,
        });
      }
      if (particles.length > MAX_PARTICLES) particles.splice(0, particles.length - MAX_PARTICLES);
      if (!isRunning) { isRunning = true; requestAnimationFrame(render); }
    });

    readColour();
    resize();
    window.addEventListener('resize', resize);
  }

  App.modules.background = {
    init() {
      initForest();
      initSparkles();
    },
  };
})();

/* ==========================================================================
   animations.js: scroll-triggered reveals (GSAP + ScrollTrigger).
   Without GSAP the page simply shows everything without animation.
   ========================================================================== */
(function () {
  'use strict';

  const { qsa, prefersReducedMotion } = App.utils;

  /** Wrap every word of the section titles so each one can slide up on its own. */
  function splitTitleWords() {
    qsa('.section__title').forEach((title) => {
      title.innerHTML = title.textContent
        .split(' ')
        .map((word) => `<span class="title-word"><span class="title-word__inner">${word}</span></span>`)
        .join(' ');
    });
  }

  /** ScrollTrigger settings: play when entering, reverse when scrolling back above. */
  const trigger = (element, start) => ({ trigger: element, start, toggleActions: 'play none none reverse' });

  function animateFully() {
    gsap.from('.hero__title, .hero__intro, .hero .btn', { y: 40, opacity: 0, duration: 1.1, ease: 'power3.out', stagger: 0.18, delay: 0.15 });
    gsap.to('.hero__title, .hero__intro', {
      yPercent: -25, ease: 'none',
      scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true },
    });

    qsa('.section__title').forEach((title) => {
      gsap.from(qsa('.title-word__inner', title), {
        yPercent: 110, rotate: 6, duration: 1, ease: 'power4.out', stagger: 0.08,
        scrollTrigger: trigger(title, 'top 88%'),
      });
    });

    qsa('.project-card').forEach((card, i) => {
      gsap.from(card, {
        x: i ? 90 : -90, rotateY: i ? -18 : 18, opacity: 0, duration: 1.1, ease: 'power3.out', transformPerspective: 1000,
        scrollTrigger: trigger(card, 'top 90%'),
      });
    });

    gsap.from('.service', { x: -70, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out', scrollTrigger: trigger('.services', 'top 80%') });
    gsap.from('.service .icon-circle', { scale: 0, rotate: -180, duration: 0.9, stagger: 0.12, ease: 'back.out(2)', scrollTrigger: trigger('.services', 'top 80%') });

    qsa('.step').forEach((step, i) => {
      const scrollTrigger = trigger(step, 'top 88%');
      gsap.from(step, { x: i % 2 ? 80 : -80, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger });
      gsap.from(qsa('.icon-circle', step), { scale: 0, rotate: -120, duration: 0.9, ease: 'back.out(2.4)', scrollTrigger });
    });

    gsap.from('.contact__links > *', { y: 40, opacity: 0, duration: 0.9, stagger: 0.12, scrollTrigger: trigger('.contact__links', 'top 90%') });
  }

  /** Reduced-motion visitors get a gentle fade only, with no movement. */
  function animateGently() {
    qsa('.section__title, .project-card, .service, .step').forEach((element) => {
      gsap.from(element, { opacity: 0, duration: 0.8, scrollTrigger: trigger(element, 'top 90%') });
    });
  }

  App.modules.animations = {
    init() {
      splitTitleWords();
      if (!window.gsap || !window.ScrollTrigger) return;
      gsap.registerPlugin(ScrollTrigger);
      if (prefersReducedMotion) animateGently(); else animateFully();
    },
  };
})();

/* ==========================================================================
   main.js: starts every module once the page has loaded.
   Modules register themselves on window.App.modules (see each file).
   ========================================================================== */
(function () {
  'use strict';

  const INIT_ORDER = ['hero', 'navigation', 'projects', 'sections', 'background', 'animations'];

  document.addEventListener('DOMContentLoaded', () => {
    App.utils.renderIcons();                       // icons in the static HTML
    INIT_ORDER.forEach((name) => App.modules[name].init());
  });
})();
