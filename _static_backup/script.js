// Products: Individual / Enterprise plan toggle.
(() => {
  const section = document.querySelector('.products');
  if (!section) return;
  const opts = section.querySelectorAll('.plan-opt');
  opts.forEach(btn => {
    btn.addEventListener('click', () => {
      const plan = btn.dataset.plan;
      section.dataset.plan = plan;
      opts.forEach(b => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
    });
  });
})();

// Scroll-spy for the fixed nav. Mirrors the hover treatment on the link that
// corresponds to the section currently under the header.
(() => {
  const header = document.querySelector('.nav');
  const links = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  if (!header || links.length === 0) return;

  const items = links
    .map(link => {
      const section = document.querySelector(link.getAttribute('href'));
      return section ? { link, section } : null;
    })
    .filter(Boolean);

  if (items.length === 0) return;

  const setActive = activeLink => {
    links.forEach(link => {
      const active = link === activeLink;
      link.classList.toggle('is-active', active);
      if (active) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const updateActiveLink = () => {
    const probeY = window.scrollY + header.offsetHeight + 56;
    let activeLink = null;

    for (const item of items) {
      const top = item.section.offsetTop;
      const bottom = top + item.section.offsetHeight;
      if (probeY >= top && probeY < bottom) {
        activeLink = item.link;
      }
    }

    setActive(activeLink);
  };

  let ticking = false;
  const requestUpdate = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      updateActiveLink();
      ticking = false;
    });
  };

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  window.addEventListener('load', updateActiveLink);
  updateActiveLink();
})();

// Cursor glow — a soft cyan radial that follows the cursor.
// --mx / --my on <html> drive the glow's position (rAF-throttled).
(() => {
  const fineHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced   = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!fineHover || reduced) return;

  const cursorGlow = document.querySelector('.cursor-glow');
  if (!cursorGlow) return;
  const root = document.documentElement;

  let targetX = 0, targetY = 0;
  let curX = 0, curY = 0;
  let active = false;

  const activate   = () => { if (!active) { active = true; cursorGlow.classList.add('is-active'); } };
  const deactivate = () => { active = false; cursorGlow.classList.remove('is-active'); };

  document.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    activate();
  }, { passive: true });
  document.addEventListener('mouseleave', deactivate);
  window.addEventListener('blur', deactivate);

  const tick = () => {
    curX += (targetX - curX) * 0.20;
    curY += (targetY - curY) * 0.20;
    root.style.setProperty('--mx', `${curX.toFixed(1)}px`);
    root.style.setProperty('--my', `${curY.toFixed(1)}px`);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();

// Reveal-on-scroll for top-level sections and key cards.
(() => {
  const targets = document.querySelectorAll(
    'section, .step, .cap-card, .region, .stat, .val, .legacy-card, .quote-band, .profile-card'
  );
  targets.forEach(el => el.classList.add('reveal'));

  const io = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  targets.forEach(el => io.observe(el));

  // Hero headline: split into per-character spans, then run a left-to-right
  // cyan scanner across letters. Spaces preserved (so the browser still wraps
  // naturally), italics preserved, accessible (h1 carries aria-label; per-char
  // spans are decorative).
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hero = document.querySelector('.hero-title');

  if (hero && !reduceMotion) {
    const allChars = [];

    const wrapTextNode = (node, parent) => {
      const text = node.nodeValue;
      const frag = document.createDocumentFragment();
      for (const ch of text) {
        if (ch === ' ' || ch === '\n' || ch === '\t') {
          // Keep raw whitespace so line-wrapping behaves like normal text.
          frag.appendChild(document.createTextNode(ch));
        } else {
          const span = document.createElement('span');
          span.className = 'ht-char';
          span.textContent = ch;
          span.setAttribute('aria-hidden', 'true');
          frag.appendChild(span);
          allChars.push(span);
        }
      }
      parent.replaceChild(frag, node);
    };

    const walk = (el) => {
      const kids = Array.from(el.childNodes);
      for (const node of kids) {
        if (node.nodeType === Node.TEXT_NODE) {
          wrapTextNode(node, el);
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          walk(node); // recurse into <em>
        }
      }
    };

    walk(hero);

    // Tight lit window so only ~1–2 chars glow at any moment — reads as a
    // moving point, not a word-by-word flash.
    const startDelay   = 1100;  // after the rise settles
    const litDuration  = 140;   // ms each char stays cyan
    const stridePerChar = 55;   // ms between char activations

    const runSweep = () => {
      allChars.forEach((span, i) => {
        const t = i * stridePerChar;
        setTimeout(() => {
          span.classList.add('is-lit');
          setTimeout(() => span.classList.remove('is-lit'), litDuration);
        }, t);
      });
    };

    setTimeout(runSweep, startDelay);
  }

  // Hero video — be defensive about autoplay restrictions.
  const v = document.querySelector('.hero-video');
  if (v) {
    v.muted = true;
    v.play().catch(() => { /* user gesture required; first scroll/click will resume */ });
    const resume = () => v.play().catch(() => {});
    window.addEventListener('scroll', resume, { once: true, passive: true });
    window.addEventListener('click', resume, { once: true });
  }

  // Subtle parallax on hero scrim
  const scrim = document.querySelector('.hero-scrim');
  if (scrim && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 600);
        scrim.style.transform = `translateY(${y * 0.15}px)`;
        ticking = false;
      });
    }, { passive: true });
  }
})();
