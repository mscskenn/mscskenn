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
          rotY += speed;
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
})();
