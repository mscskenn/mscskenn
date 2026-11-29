/* ==========================================================================
   John Kenneth Moscosa — Portfolio Interactions
   - Inertial 3D Hardware Orbit (Phone & Desktop Display)
   - Home Screen Switcher
   - Case Study Side-by-Side Screen Rail + Keyboard Navigation
   - Expandable Milestones Accordion & Email Copy
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Monolith Curtain Case Study Opening Transition & Scroll Memory ---------- */

  const TX_KEY = 'km_case_tx';
  const SCROLL_KEY = 'km_home_scroll';
  const isCasePage = Boolean(document.querySelector('.case-main'));
  const curtain = document.getElementById('pageCurtain');
  const curtainLabel = curtain ? curtain.querySelector('.page-curtain-label') : null;

  function labelForPath(pathname) {
    const p = (pathname || '').toLowerCase();
    if (p.includes('siloed')) return '<span class="accent">01</span> // SILOED';
    if (p.includes('thready')) return '<span class="accent">02</span> // thReady';
    if (p.includes('resibilis')) return '<span class="accent">03</span> // RESIBILIS';
    return '<span class="accent">00</span> // PORTFOLIO';
  }

  function resetCurtain() {
    document.documentElement.classList.remove('tx-entering');
    if (!curtain) return;
    curtain.classList.remove('entering', 'lifting');
  }

  // Restore exact scroll position on homepage when returning from a case study; reset to top on reload
  let restoredScrollY = null;
  if (!isCasePage) {
    const navEntry = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    const isReload = Boolean(navEntry && navEntry.type === 'reload');

    if (isReload) {
      if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
      document.documentElement.style.scrollBehavior = 'auto';
      const forceTop = () => {
        window.scrollTo(0, 0);
        const hdr = document.getElementById('siteHeader');
        if (hdr) hdr.classList.remove('scrolled');
      };
      forceTop();
      requestAnimationFrame(forceTop);
      window.addEventListener('load', () => {
        forceTop();
        window.setTimeout(() => {
          forceTop();
          document.documentElement.style.scrollBehavior = '';
        }, 40);
      }, { once: true });
    } else {
      let savedY = null;
      try {
        const rawScroll = sessionStorage.getItem(SCROLL_KEY);
        if (rawScroll !== null) {
          sessionStorage.removeItem(SCROLL_KEY);
          const parsedY = Number(rawScroll);
          if (Number.isFinite(parsedY) && parsedY >= 0) savedY = parsedY;
        }
      } catch (e) { /* ignore */ }

      const jumpInstant = (y) => {
        document.documentElement.style.scrollBehavior = 'auto';
        window.scrollTo(0, y);
        restoredScrollY = y;
        if (y > 120) document.documentElement.classList.add('tx-skip-hero');
      };

      if (savedY !== null) {
        jumpInstant(savedY);
      } else if (window.location.hash === '#work') {
        const workEl = document.getElementById('work');
        if (workEl) jumpInstant(workEl.getBoundingClientRect().top + window.scrollY);
      }
    }
  }

  function liftCurtainCleanly() {
    if (!curtain) return;
    let lifted = false;
    const doLift = () => {
      if (lifted) return;
      lifted = true;
      if (restoredScrollY !== null) {
        window.scrollTo(0, restoredScrollY);
        const hdr = document.getElementById('siteHeader');
        if (hdr) hdr.classList.toggle('scrolled', restoredScrollY > 24);
      }
      requestAnimationFrame(() => {
        if (restoredScrollY !== null) window.scrollTo(0, restoredScrollY);
        document.documentElement.classList.remove('tx-entering');
        curtain.classList.add('lifting');
        window.setTimeout(() => {
          curtain.classList.remove('lifting');
          document.documentElement.style.scrollBehavior = '';
          if ('scrollRestoration' in history) history.scrollRestoration = 'auto';
        }, 460);
      });
    };

    if (document.readyState === 'complete') {
      requestAnimationFrame(doLift);
    } else {
      window.addEventListener('load', doLift, { once: true });
      window.setTimeout(doLift, 140);
    }
  }

  if (curtain && !prefersReducedMotion) {
    let incoming = null;
    try {
      const raw = sessionStorage.getItem(TX_KEY);
      if (raw) {
        sessionStorage.removeItem(TX_KEY);
        const parsed = JSON.parse(raw);
        if (parsed && Date.now() - parsed.ts < 5000) incoming = parsed;
      }
    } catch (e) { /* ignore storage restrictions */ }

    if (incoming) {
      if (curtainLabel) curtainLabel.innerHTML = incoming.html || labelForPath(window.location.pathname);
      liftCurtainCleanly();
    } else {
      resetCurtain();
      if (restoredScrollY !== null) {
        requestAnimationFrame(() => {
          window.scrollTo(0, restoredScrollY);
          document.documentElement.style.scrollBehavior = '';
          if ('scrollRestoration' in history) history.scrollRestoration = 'auto';
        });
      }
    }

    // Ensure browser Back/Forward (bfcache) never leaves curtain covering the page
    window.addEventListener('pageshow', (e) => {
      if (e.persisted) resetCurtain();
    });

    // Intercept same-origin HTML page navigations (e.g. opening/exiting a case study)
    document.addEventListener('click', (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target && e.target.closest('a[href]');
      if (!link) return;
      if (link.target && link.target !== '_self') return;
      if (link.hasAttribute('download')) return;

      const rawHref = link.getAttribute('href');
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) return;

      let dest;
      try {
        dest = new URL(link.href, window.location.href);
      } catch (err) {
        return;
      }
      if (dest.origin !== window.location.origin) return;
      if (dest.pathname === window.location.pathname) return;
      if (/\.pdf($|\?)/i.test(dest.pathname)) return;

      e.preventDefault();
      const labelHtml = labelForPath(dest.pathname);
      if (curtainLabel) curtainLabel.innerHTML = labelHtml;
      curtain.classList.remove('lifting');
      curtain.classList.add('entering');

      const destIsCase = /\/projects\//i.test(dest.pathname);
      try {
        sessionStorage.setItem(TX_KEY, JSON.stringify({ html: labelHtml, ts: Date.now() }));
        if (!isCasePage) {
          sessionStorage.setItem(SCROLL_KEY, String(Math.round(window.scrollY)));
        } else if (!destIsCase && !dest.hash) {
          // Brand/home click without #work returns cleanly to the top of the portfolio
          sessionStorage.removeItem(SCROLL_KEY);
        }
      } catch (err) { /* ignore */ }

      window.setTimeout(() => {
        window.location.href = dest.href;
      }, 260);
    });
  } else {
    resetCurtain();
    if (restoredScrollY !== null) {
      requestAnimationFrame(() => {
        window.scrollTo(0, restoredScrollY);
        document.documentElement.style.scrollBehavior = '';
        if ('scrollRestoration' in history) history.scrollRestoration = 'auto';
      });
    }
    // Still save scroll position on reduced-motion clicks from homepage to case studies
    if (!isCasePage) {
      document.addEventListener('click', (e) => {
        const link = e.target && e.target.closest('a[href]');
        if (!link) return;
        try {
          const dest = new URL(link.href, window.location.href);
          if (dest.origin === window.location.origin && dest.pathname !== window.location.pathname) {
            sessionStorage.setItem(SCROLL_KEY, String(Math.round(window.scrollY)));
          }
        } catch (err) { /* ignore */ }
      });
    }
  }

  /* ---------- Sticky Header Scroll State & Hero 3D Parallax ---------- */

  const siteHeader = document.getElementById('siteHeader');
  if (siteHeader) {
    const syncHeader = () => siteHeader.classList.toggle('scrolled', window.scrollY > 24);
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  const heroBackdrop = document.getElementById('heroBackdrop');
  if (heroBackdrop && !prefersReducedMotion) {
    window.addEventListener('pointermove', (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 20;
      const ny = (e.clientY / window.innerHeight - 0.5) * 16;
      heroBackdrop.style.transform = `translate3d(${(-nx).toFixed(1)}px, ${(-ny).toFixed(1)}px, 0)`;
    }, { passive: true });
  }

  /* ---------- Hero Subtitle Precision Decode (Non-Blocking) ---------- */

  const heroSubtitle = document.getElementById('heroSubtitle');
  if (heroSubtitle && !prefersReducedMotion) {
    const finalText = heroSubtitle.dataset.decode || heroSubtitle.textContent;
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_';
    let frame = 0;
    const totalFrames = 34;
    window.setTimeout(() => {
      const timer = window.setInterval(() => {
        frame += 1;
        const progress = frame / totalFrames;
        const settled = Math.floor(progress * finalText.length);
        let out = '';
        for (let i = 0; i < finalText.length; i += 1) {
          const ch = finalText[i];
          if (ch === ' ' || ch === ',' || ch === '&' || ch === '.' || i < settled) {
            out += ch;
          } else {
            out += chars[(frame + i * 7) % chars.length];
          }
        }
        heroSubtitle.textContent = out;
        if (frame >= totalFrames) {
          heroSubtitle.textContent = finalText;
          window.clearInterval(timer);
        }
      }, 34);
    }, 320);
  }

  /* ---------- Hero Metrics Smooth Count-Up ---------- */

  if (!prefersReducedMotion) {
    document.querySelectorAll('[data-count]').forEach((el) => {
      const target = Number(el.dataset.count);
      if (!Number.isFinite(target)) return;
      const duration = 900;
      const start = performance.now() + 450;
      function step(now) {
        if (now < start) { requestAnimationFrame(step); return; }
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString();
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  /* ---------- Scroll-Triggered Section Reveals ---------- */

  const revealTargets = document.querySelectorAll('.pillar, .featured-split, .project-card, .stack-group, .cert-card, .cert-tracks-bar, .track-grid, .contact-grid, .case-video-section, .case-details, .case-bottom-nav');
  if (revealTargets.length && !prefersReducedMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach((el) => {
      if (restoredScrollY !== null && el.getBoundingClientRect().top < window.innerHeight * 1.05) {
        return;
      }
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  /* ---------- Purposeful Context-Aware Cursor Reticle + Obsidian Spotlight ---------- */

  if (!prefersReducedMotion && window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const ring = document.createElement('div');
    ring.className = 'cursor-ring';
    ring.setAttribute('aria-hidden', 'true');
    const lbl = document.createElement('span');
    lbl.className = 'cursor-ring-label';
    ring.appendChild(lbl);
    document.body.appendChild(ring);

    function resolveCursorCue(el) {
      if (!el || !el.closest) return '';
      const explicit = el.closest('[data-cursor]');
      if (explicit) return explicit.dataset.cursor;
      if (el.closest('.phone-scene, .display-scene')) return 'DRAG 3D';
      if (el.closest('.shot-frame') || el.closest('a[href*="projects/"]')) return 'VIEW CASE →';
      if (el.closest('#copyEmailBtn')) return 'COPY';
      if (el.closest('a[target="_blank"]')) return 'OPEN ↗';
      if (el.closest('a[download]')) return 'DOWNLOAD ↓';
      return '';
    }

    let tx = -100, ty = -100, cx = -100, cy = -100;
    window.addEventListener('pointermove', (e) => {
      tx = e.clientX;
      ty = e.clientY;
      ring.classList.add('visible');

      const card = e.target && e.target.closest ? e.target.closest('.pillar, .cert-card, .stack-group, .contact-composer') : null;
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      }
    }, { passive: true });
    document.addEventListener('pointerleave', () => ring.classList.remove('visible'));
    document.addEventListener('pointerdown', () => ring.classList.add('pressed'));
    document.addEventListener('pointerup', () => ring.classList.remove('pressed'));

    document.addEventListener('pointerover', (e) => {
      const cue = resolveCursorCue(e.target);
      if (cue) {
        lbl.textContent = cue;
        ring.classList.add('active');
      } else {
        ring.classList.remove('active');
      }
    });

    function followCursor() {
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;
      const isActive = ring.classList.contains('active');
      const ox = isActive ? 16 : -(ring.offsetWidth || 28) / 2;
      const oy = isActive ? 16 : -(ring.offsetHeight || 28) / 2;
      ring.style.transform = `translate3d(${(cx + ox).toFixed(1)}px, ${(cy + oy).toFixed(1)}px, 0)`;
      requestAnimationFrame(followCursor);
    }
    requestAnimationFrame(followCursor);
  }

  /* ---------- Stack Category Filter ---------- */

  const stackFilterBtns = document.querySelectorAll('.stack-filter-btn');
  const stackGroups = document.querySelectorAll('.stack-group');
  if (stackFilterBtns.length) {
    stackFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const f = btn.dataset.filter;
        stackFilterBtns.forEach((b) => b.classList.toggle('active', b === btn));
        stackGroups.forEach((g) => {
          g.classList.toggle('hidden', f !== 'all' && g.dataset.cat !== f);
        });
      });
    });
  }

  /* ---------- Inertial 3D Hardware Orbit Controller ---------- */

  function initOrbitStage(sceneEl, opts) {
    if (!sceneEl) return null;
    const rigEl = sceneEl.querySelector('.rig-3d');
    if (!rigEl) return null;

    const angleEl = opts.angleSelector ? document.querySelector(opts.angleSelector) : null;
    const glareEl = sceneEl.querySelector('.dynamic-glare');
    const toggleBtn = opts.toggleSelector ? document.querySelector(opts.toggleSelector) : null;

    let rotY = opts.initY ?? -16;
    let rotX = opts.initX ?? 5;
    let velY = 0;
    let autoSpin = !prefersReducedMotion;
    let dragging = false;
    let startX = 0;
    let startY = 0;
    const speed = opts.speed ?? 0.26;

    function render() {
      rigEl.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      if (angleEl) {
        const norm = (((Math.round(rotY) % 360) + 360) % 360);
        angleEl.textContent = `${norm}°`;
      }
      if (glareEl) {
        const shift = Math.sin((rotY * Math.PI) / 180) * 30;
        glareEl.style.setProperty('--glare-x', `${shift.toFixed(1)}%`);
      }
    }

    render();

    function tick() {
      if (!dragging) {
        if (Math.abs(velY) > 0.04) {
          rotY += velY;
          velY *= 0.93;
          render();
        } else if (autoSpin) {
          const facingFront = Math.cos((rotY * Math.PI) / 180);
          const backFactor = Math.max(0, (0.35 - facingFront) / 1.35);
          const step = speed + backFactor * backFactor * (speed * 6.8);
          rotY += step;
          rotX = 4 + Math.sin(rotY * 0.018) * 3;
          render();
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    sceneEl.addEventListener('pointerdown', (e) => {
      dragging = true;
      velY = 0;
      startX = e.clientX;
      startY = e.clientY;
      sceneEl.setPointerCapture(e.pointerId);
    });

    sceneEl.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      velY = dx * 0.42;
      rotY += dx * 0.55;
      rotX = Math.max(-22, Math.min(22, rotX - dy * 0.28));
      startX = e.clientX;
      startY = e.clientY;
      render();
    });

    const stopDrag = () => { dragging = false; };
    sceneEl.addEventListener('pointerup', stopDrag);
    sceneEl.addEventListener('pointercancel', stopDrag);

    if (toggleBtn) {
      if (!autoSpin) toggleBtn.textContent = 'Resume Orbit';
      toggleBtn.addEventListener('click', () => {
        autoSpin = !autoSpin;
        toggleBtn.textContent = autoSpin ? 'Pause Orbit' : 'Resume Orbit';
      });
    }

    return {
      faceFront() {
        velY = 0;
        rigEl.classList.add('smooth');
        rotY = -10;
        rotX = 4;
        render();
        window.setTimeout(() => rigEl.classList.remove('smooth'), 600);
      }
    };
  }

  /* ---------- Home Page: Siloed 3D Phone & Screen Tabs ---------- */

  const homePhoneScene = document.getElementById('homePhoneScene');
  if (homePhoneScene) {
    const homeOrbit = initOrbitStage(homePhoneScene, {
      angleSelector: '#homePhoneAngle',
      toggleSelector: '#toggleHomePhoneSpin',
      speed: 0.26
    });

    const phoneImg = document.getElementById('homePhoneImg');
    const tabs = document.querySelectorAll('.tab-chip[data-img]');
    tabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextSrc = btn.dataset.img;
        const nextAlt = btn.dataset.alt || 'Siloed app screen';
        if (phoneImg && nextSrc) {
          phoneImg.style.opacity = '0.25';
          window.setTimeout(() => {
            phoneImg.src = nextSrc;
            phoneImg.alt = nextAlt;
            phoneImg.style.opacity = '1';
          }, 100);
        }
        tabs.forEach((t) => {
          const active = t === btn;
          t.classList.toggle('active', active);
          t.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        if (homeOrbit) homeOrbit.faceFront();
      });
    });
  }

  /* ---------- Case Study Page: 3D Stage + Side-by-Side Rail ---------- */

  const caseScene = document.getElementById('case3dScene');
  if (caseScene) {
    const isDesktop = caseScene.classList.contains('display-scene');
    const caseOrbit = initOrbitStage(caseScene, {
      angleSelector: '#csAngle',
      toggleSelector: '#toggleCaseSpin',
      speed: isDesktop ? 0.20 : 0.26
    });

    const stageImg = document.getElementById('caseStageImg');
    const counterEl = document.getElementById('csCounter');
    const titleEl = document.getElementById('csActiveTitle');
    const captionEl = document.getElementById('csActiveCaption');
    const railItems = Array.from(document.querySelectorAll('.rail-item[data-src]'));
    const prevBtn = document.getElementById('csPrevScreen');
    const nextBtn = document.getElementById('csNextScreen');

    let activeIdx = 0;

    function selectScreen(idx, animate) {
      if (!railItems.length) return;
      activeIdx = (idx + railItems.length) % railItems.length;
      const item = railItems[activeIdx];
      const src = item.dataset.src;
      const title = item.dataset.title || '';
      const caption = item.dataset.caption || '';

      if (stageImg && src) {
        if (animate) {
          stageImg.style.opacity = '0.25';
          window.setTimeout(() => {
            stageImg.src = src;
            stageImg.alt = title;
            stageImg.style.opacity = '1';
          }, 90);
        } else {
          stageImg.src = src;
          stageImg.alt = title;
          stageImg.style.opacity = '1';
        }
      }

      if (counterEl) {
        counterEl.textContent = `${String(activeIdx + 1).padStart(2, '0')} / ${String(railItems.length).padStart(2, '0')}`;
      }
      if (titleEl) titleEl.textContent = title;
      if (captionEl) captionEl.textContent = caption;

      railItems.forEach((btn, i) => {
        const isCurrent = i === activeIdx;
        btn.classList.toggle('active', isCurrent);
        btn.setAttribute('aria-current', isCurrent ? 'true' : 'false');
        if (isCurrent && animate) {
          btn.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
        }
      });

      if (animate && caseOrbit) caseOrbit.faceFront();
    }

    railItems.forEach((btn, i) => {
      btn.addEventListener('click', () => selectScreen(i, true));
    });

    if (prevBtn) prevBtn.addEventListener('click', () => selectScreen(activeIdx - 1, true));
    if (nextBtn) nextBtn.addEventListener('click', () => selectScreen(activeIdx + 1, true));

    window.addEventListener('keydown', (e) => {
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (e.key === 'ArrowLeft') selectScreen(activeIdx - 1, true);
      if (e.key === 'ArrowRight') selectScreen(activeIdx + 1, true);
    });
  }

  /* ---------- Expandable Milestones Accordion ---------- */

  document.querySelectorAll('.exp-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.exp-item');
      if (!item) return;
      const isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      const icon = btn.querySelector('.exp-icon');
      if (icon) icon.textContent = isOpen ? '−' : '+';
    });
  });

  /* ---------- Copy Email Helper ---------- */

  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const email = copyBtn.dataset.email || 'moscosajohnkenneth1@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(() => {
          const orig = copyBtn.textContent;
          copyBtn.textContent = 'Copied ✓';
          window.setTimeout(() => { copyBtn.textContent = orig; }, 1800);
        });
      }
    });
  }

  /* ---------- Contact Quick Message Composer ---------- */

  const composerForm = document.getElementById('contactComposer');
  if (composerForm) {
    const emailTo = 'moscosajohnkenneth1@gmail.com';
    const topicChips = Array.from(composerForm.querySelectorAll('.topic-chip[data-subject]'));
    const nameInput = document.getElementById('senderName');
    const msgInput = document.getElementById('senderMessage');
    const gmailBtn = document.getElementById('openGmailBtn');

    let currentSubject = topicChips[0] ? topicChips[0].dataset.subject : 'Portfolio Inquiry — John Kenneth Moscosa';

    function buildBody() {
      const name = nameInput ? nameInput.value.trim() : '';
      const msg = msgInput ? msgInput.value.trim() : '';
      const parts = [];
      if (msg) parts.push(msg);
      if (name) parts.push(`— ${name}`);
      return parts.join('\n\n');
    }

    function syncGmailHref() {
      if (!gmailBtn) return;
      const params = new URLSearchParams({
        view: 'cm',
        fs: '1',
        to: emailTo,
        su: currentSubject,
        body: buildBody()
      });
      gmailBtn.href = `https://mail.google.com/mail/?${params.toString()}`;
    }

    topicChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        topicChips.forEach((c) => c.classList.toggle('active', c === chip));
        currentSubject = chip.dataset.subject || currentSubject;
        syncGmailHref();
      });
    });

    if (nameInput) nameInput.addEventListener('input', syncGmailHref);
    if (msgInput) msgInput.addEventListener('input', syncGmailHref);
    syncGmailHref();

    composerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const mailto = `mailto:${emailTo}?subject=${encodeURIComponent(currentSubject)}&body=${encodeURIComponent(buildBody())}`;
      window.location.href = mailto;
    });
  }
})();
