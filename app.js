(() => {
  'use strict';

  /* ========================================================================
     Mobile Navigation Toggle
     ======================================================================== */
  const navToggle = document.getElementById('nav-toggle');
  const siteNav = document.getElementById('site-nav');

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      siteNav.classList.toggle('is-open', !expanded);
    });

    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        siteNav.classList.remove('is-open');
      });
    });
  }

  /* ========================================================================
     Toast & Modal Helpers
     ======================================================================== */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 3400);
  }

  const modal = document.getElementById('notice-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');
  const modalOk = document.getElementById('modal-ok');
  let lastFocusedEl = null;

  function openModal(title, paragraphs) {
    if (!modal || !modalTitle || !modalBody) return;
    lastFocusedEl = document.activeElement;
    modalTitle.textContent = title;
    modalBody.innerHTML = '';
    paragraphs.forEach((text) => {
      const p = document.createElement('p');
      p.textContent = text;
      modalBody.appendChild(p);
    });
    modal.hidden = false;
    if (modalOk) modalOk.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalOk) modalOk.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });
  }

  /* ========================================================================
     Interactive PulseClick Windows UI Simulator & CPS Tester
     ======================================================================== */
  const sim = {
    mode: 'mouse',
    running: false,
    intervalMs: 50,
    hotkeys: ['F6', 'F7', 'F8', 'F9'],
    hotkeyIndex: 0,
    hits: 0,
    startTime: 0,
    timerId: null,
    clockId: null,
    manualWindow: [],
    lastPulseTs: 0,
  };

  const tabButtons = document.querySelectorAll('.mode-tab');
  const panelMouse = document.getElementById('panel-mouse');
  const panelKeyboard = document.getElementById('panel-keyboard');
  const intervalInput = document.getElementById('sim-interval');
  const rateHint = document.getElementById('sim-rate-hint');
  const presetChips = document.querySelectorAll('.chip[data-preset]');
  const buttonSelect = document.getElementById('sim-button');
  const clickTypeSelect = document.getElementById('sim-click-type');
  const keySelect = document.getElementById('sim-key');
  const keyModeSelect = document.getElementById('sim-key-mode');
  const repeatModeSelect = document.getElementById('sim-repeat-mode');
  const repeatCountWrap = document.getElementById('sim-count-wrap');
  const repeatCountInput = document.getElementById('sim-repeat-count');
  const locationWrap = document.getElementById('sim-location-wrap');
  const locationSelect = document.getElementById('sim-location');
  const toggleBtn = document.getElementById('sim-toggle-btn');
  const hotkeyBtn = document.getElementById('sim-hotkey-btn');
  const resetBtn = document.getElementById('sim-reset-btn');
  const testPad = document.getElementById('sim-test-pad');
  const pulseRing = document.getElementById('sim-pulse-ring');
  const padTitle = document.getElementById('sim-pad-title');
  const padLast = document.getElementById('sim-pad-last');
  const countVal = document.getElementById('sim-count-val');
  const cpsVal = document.getElementById('sim-cps-val');
  const timeVal = document.getElementById('sim-time-val');
  const statusDot = document.getElementById('sim-status-dot');
  const statusLabel = document.getElementById('sim-status-label');
  const hotkeyTexts = document.querySelectorAll('.sim-hotkey-text');

  function getCurrentHotkey() {
    return sim.hotkeys[sim.hotkeyIndex];
  }

  function describeAction() {
    if (sim.mode === 'mouse') {
      const btn = buttonSelect ? buttonSelect.value : 'Left';
      const type = clickTypeSelect ? clickTypeSelect.value : 'Single';
      const pos = locationSelect && locationSelect.value === 'fixed' ? 'Fixed (960, 540)' : 'Cursor';
      return `${btn} · ${type} · ${pos}`;
    }
    const key = keySelect ? keySelect.value : 'Space';
    const mode = keyModeSelect ? keyModeSelect.value : 'Tap';
    return `Key: ${key} · ${mode}`;
  }

  function updateIntervalDisplay() {
    const raw = Number(intervalInput ? intervalInput.value : 50);
    const clamped = Number.isFinite(raw) ? Math.min(10000, Math.max(1, Math.round(raw))) : 50;
    sim.intervalMs = clamped;
    if (rateHint) {
      const cps = 1000 / clamped;
      rateHint.textContent = `Target: ${cps >= 100 ? Math.round(cps) : cps.toFixed(1)} CPS`;
    }
    presetChips.forEach((chip) => {
      chip.classList.toggle('is-active', Number(chip.dataset.preset) === clamped);
    });
  }

  function triggerVisualPulse() {
    if (!testPad || !pulseRing) return;
    const now = performance.now();
    if (now - sim.lastPulseTs < 45) return;
    sim.lastPulseTs = now;
    testPad.classList.add('is-pulsing');
    pulseRing.classList.remove('animate');
    void pulseRing.offsetWidth;
    pulseRing.classList.add('animate');
    window.setTimeout(() => {
      if (testPad) testPad.classList.remove('is-pulsing');
    }, 90);
  }

  function renderMetrics(elapsedSec, cps) {
    if (countVal) countVal.textContent = sim.hits.toLocaleString('en-US');
    if (cpsVal) cpsVal.textContent = `${cps.toFixed(1)} CPS`;
    if (timeVal) timeVal.textContent = `${elapsedSec.toFixed(1)}s`;
  }

  function stopSimulation(reasonText) {
    if (!sim.running) return;
    sim.running = false;
    window.clearInterval(sim.timerId);
    window.clearInterval(sim.clockId);
    sim.timerId = null;
    sim.clockId = null;

    if (statusDot) statusDot.classList.remove('is-running');
    if (statusLabel) {
      statusLabel.classList.remove('is-running');
      statusLabel.textContent = reasonText || 'Stopped';
    }
    if (toggleBtn) {
      toggleBtn.classList.remove('btn-danger');
      toggleBtn.classList.add('btn-primary');
      toggleBtn.innerHTML = `Start Preview (<span class="sim-hotkey-text">${getCurrentHotkey()}</span>)`;
    }
    if (padTitle) {
      padTitle.textContent = 'Click here manually or press Start Preview';
    }
  }

  function startSimulation() {
    if (sim.running) return;
    updateIntervalDisplay();
    sim.running = true;
    sim.hits = 0;
    sim.manualWindow = [];
    sim.startTime = performance.now();

    const fixedMode = repeatModeSelect && repeatModeSelect.value === 'fixed';
    const maxHits = fixedMode ? Math.max(1, Number(repeatCountInput ? repeatCountInput.value : 50) || 50) : Infinity;

    if (statusDot) statusDot.classList.add('is-running');
    if (statusLabel) {
      statusLabel.classList.add('is-running');
      statusLabel.textContent = 'Running';
    }
    if (toggleBtn) {
      toggleBtn.classList.remove('btn-primary');
      toggleBtn.classList.add('btn-danger');
      toggleBtn.innerHTML = `Stop Preview (<span class="sim-hotkey-text">${getCurrentHotkey()}</span>)`;
    }
    if (padTitle) {
      padTitle.textContent = `Simulating ${sim.mode === 'mouse' ? 'Mouse Clicks' : 'Key Presses'}...`;
    }
    if (padLast) {
      padLast.textContent = `Active · ${describeAction()}`;
    }

    const effectiveTick = Math.max(10, sim.intervalMs);
    const hitsPerTick = sim.intervalMs < 10 ? Math.round(effectiveTick / sim.intervalMs) : 1;

    sim.timerId = window.setInterval(() => {
      const increment = sim.mode === 'mouse' && clickTypeSelect && clickTypeSelect.value === 'Double'
        ? hitsPerTick * 2
        : hitsPerTick;
      sim.hits = Math.min(maxHits, sim.hits + increment);
      triggerVisualPulse();

      const elapsed = Math.max(0.05, (performance.now() - sim.startTime) / 1000);
      renderMetrics(elapsed, sim.hits / elapsed);

      if (sim.hits >= maxHits) {
        stopSimulation('Completed');
        if (padLast) padLast.textContent = `Completed ${maxHits} hits · ${describeAction()}`;
      }
    }, effectiveTick);

    sim.clockId = window.setInterval(() => {
      if (!sim.running) return;
      const elapsed = Math.max(0.05, (performance.now() - sim.startTime) / 1000);
      renderMetrics(elapsed, sim.hits / elapsed);
    }, 100);
  }

  function resetSimulation() {
    stopSimulation('Idle');
    sim.hits = 0;
    sim.manualWindow = [];
    sim.startTime = 0;
    renderMetrics(0, 0);
    if (padLast) padLast.textContent = `Ready · ${describeAction()}`;
  }

  tabButtons.forEach((tab) => {
    tab.addEventListener('click', () => {
      const nextMode = tab.dataset.mode;
      if (!nextMode || nextMode === sim.mode) return;
      if (sim.running) stopSimulation('Idle');

      sim.mode = nextMode;
      tabButtons.forEach((btn) => {
        const active = btn.dataset.mode === nextMode;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      if (panelMouse) panelMouse.hidden = nextMode !== 'mouse';
      if (panelKeyboard) panelKeyboard.hidden = nextMode !== 'keyboard';
      if (locationWrap && repeatModeSelect && repeatModeSelect.value !== 'fixed') {
        locationWrap.hidden = nextMode !== 'mouse';
      }
      if (padLast) padLast.textContent = `Ready · ${describeAction()}`;
    });
  });

  if (intervalInput) {
    intervalInput.addEventListener('input', updateIntervalDisplay);
    intervalInput.addEventListener('change', () => {
      updateIntervalDisplay();
      intervalInput.value = String(sim.intervalMs);
    });
  }

  presetChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      if (!intervalInput) return;
      intervalInput.value = chip.dataset.preset || '50';
      updateIntervalDisplay();
      if (sim.running) {
        stopSimulation('Idle');
        startSimulation();
      }
    });
  });

  [buttonSelect, clickTypeSelect, keySelect, keyModeSelect, locationSelect].forEach((el) => {
    if (!el) return;
    el.addEventListener('change', () => {
      if (padLast) {
        padLast.textContent = `${sim.running ? 'Active' : 'Ready'} · ${describeAction()}`;
      }
    });
  });

  if (repeatModeSelect) {
    repeatModeSelect.addEventListener('change', () => {
      const isFixed = repeatModeSelect.value === 'fixed';
      if (repeatCountWrap) repeatCountWrap.hidden = !isFixed;
      if (locationWrap) locationWrap.hidden = isFixed || sim.mode !== 'mouse';
    });
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      if (sim.running) {
        stopSimulation('Stopped');
      } else {
        startSimulation();
      }
    });
  }

  if (hotkeyBtn) {
    hotkeyBtn.addEventListener('click', () => {
      sim.hotkeyIndex = (sim.hotkeyIndex + 1) % sim.hotkeys.length;
      const hk = getCurrentHotkey();
      document.querySelectorAll('.sim-hotkey-text').forEach((el) => {
        el.textContent = hk;
      });
      showToast(`Preview hotkey set to ${hk}`);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', resetSimulation);
  }

  if (testPad) {
    testPad.addEventListener('click', () => {
      if (sim.running) return;
      const now = performance.now();
      if (sim.hits === 0 || (sim.manualWindow.length > 0 && now - sim.manualWindow[sim.manualWindow.length - 1] > 3000)) {
        sim.hits = 0;
        sim.manualWindow = [];
        sim.startTime = now;
      }
      sim.hits += 1;
      sim.manualWindow.push(now);
      sim.manualWindow = sim.manualWindow.filter((ts) => now - ts <= 1000);

      const elapsed = Math.max(0.1, (now - sim.startTime) / 1000);
      triggerVisualPulse();
      renderMetrics(elapsed, sim.manualWindow.length);
      if (padLast) padLast.textContent = `Manual CPS test · ${sim.manualWindow.length} clicks in last 1s`;
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal && !modal.hidden) {
      closeModal();
      return;
    }

    const activeTag = document.activeElement ? document.activeElement.tagName : '';
    if (activeTag === 'INPUT' || activeTag === 'SELECT' || activeTag === 'TEXTAREA') {
      return;
    }

    if (testPad && event.key === getCurrentHotkey()) {
      event.preventDefault();
      if (sim.running) {
        stopSimulation('Stopped');
      } else {
        startSimulation();
      }
    }
  });

  // Initialize simulator display
  updateIntervalDisplay();
  if (hotkeyTexts.length) {
    hotkeyTexts.forEach((el) => {
      el.textContent = getCurrentHotkey();
    });
  }

  /* ========================================================================
     Accessible FAQ Accordion
     ======================================================================== */
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;

      trigger.setAttribute('aria-expanded', String(!expanded));
      if (panel) {
        panel.hidden = expanded;
      }
    });
  });

  /* ========================================================================
     Copy SHA-256 Verification Command
     ======================================================================== */
  const copyHashBtn = document.getElementById('copy-hash-btn');
  const copyHashLabel = document.getElementById('copy-hash-label');
  const copyTargetId = copyHashBtn ? copyHashBtn.getAttribute('data-copy-target') : null;
  const shaSnippet = copyTargetId ? document.getElementById(copyTargetId) : document.getElementById('sha256-snippet');

  if (copyHashBtn && shaSnippet) {
    copyHashBtn.addEventListener('click', async () => {
      const command = copyTargetId === 'sha256-portable'
        ? 'Get-FileHash .\\PulseClick-Portable-x64.zip -Algorithm SHA256'
        : 'Get-FileHash .\\PulseClick-Setup-x64.exe -Algorithm SHA256';
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(command);
        } else {
          const ta = document.createElement('textarea');
          ta.value = command;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        }
        if (copyHashLabel) copyHashLabel.textContent = 'Copied!';
        showToast('PowerShell SHA-256 command copied to clipboard.');
        window.setTimeout(() => {
          if (copyHashLabel) copyHashLabel.textContent = 'Copy PowerShell Check';
        }, 2200);
      } catch {
        showToast('Could not access clipboard. Select and copy the command manually.');
      }
    });
  }

  /* ========================================================================
     Download Link Check (Graceful Notice When Placeholder Binary Isn't Added)
     ======================================================================== */
  document.querySelectorAll('[data-download-link]').forEach((link) => {
    link.addEventListener('click', async (event) => {
      const href = link.getAttribute('href');
      const label = link.getAttribute('data-file-label') || 'PulseClick package';
      if (!href) return;

      // On local file:// previews, fetch HEAD is blocked by browser security;
      // show a helpful toast while letting standard link behavior proceed if file exists.
      if (window.location.protocol === 'file:') {
        event.preventDefault();
        openModal('Release Binary Placeholder', [
          `This download button is wired to ${href} (${label}).`,
          'Place your compiled Windows release build into the ./downloads/ folder and update the SHA-256 checksum on this page before publishing.',
        ]);
        return;
      }

      event.preventDefault();
      try {
        const res = await fetch(href, { method: 'HEAD', cache: 'no-store' });
        if (res.ok) {
          const tempLink = document.createElement('a');
          tempLink.href = href;
          tempLink.download = label;
          document.body.appendChild(tempLink);
          tempLink.click();
          document.body.removeChild(tempLink);
          showToast(`Starting download: ${label}`);
        } else {
          openModal('Release Binary Not Uploaded Yet', [
            `The file ${href} is not present on this server yet.`,
            'Upload your Windows release build to ./downloads/ and update the SHA-256 verification hash before going live.',
          ]);
        }
      } catch {
        openModal('Release Binary Placeholder', [
          `Could not verify ${href}. Ensure your Windows build file (${label}) has been uploaded to the ./downloads/ directory.`,
        ]);
      }
    });
  });

  /* ========================================================================
     Footer Info Placeholders (Privacy / Terms / Contact)
     ======================================================================== */
  const infoContent = {
    privacy: {
      title: 'Privacy Policy (Placeholder)',
      paragraphs: [
        'PulseClick desktop software runs locally on Windows 11 and Windows 10 without requiring user accounts or cloud sign-in.',
        'Replace this placeholder notice with your site-specific Privacy Policy URL or dedicated privacy.html page before launching publicly.',
      ],
    },
    terms: {
      title: 'Terms of Use (Placeholder)',
      paragraphs: [
        'PulseClick is provided as a general-purpose Windows automation utility. Users are responsible for complying with the terms of service of any applications or games they automate.',
        'Replace this placeholder notice with your site-specific Terms of Use before publishing.',
      ],
    },
    contact: {
      title: 'Contact & Support (Placeholder)',
      paragraphs: [
        'Replace this modal or link with your support email address (e.g., support@example.com) or issue tracker before publishing.',
      ],
    },
  };

  document.querySelectorAll('[data-info-modal]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const key = link.getAttribute('data-info-modal');
      const data = key ? infoContent[key] : null;
      if (data) openModal(data.title, data.paragraphs);
    });
  });
})();
