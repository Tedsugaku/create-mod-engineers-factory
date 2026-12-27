/* =====================================================================
   CREATE // ARCHIVE — Focused Tabbed App Controller
   ===================================================================== */

(() => {
  const DATA = window.CREATE_DATA;
  const SFX = window.CreateAudio;
  const ART = window.CreateArt;

  let engineerLens = false;
  let activeTab = 'overview';
  let partFilter = 'All';
  let activeMission = 0;
  let activeApproach = 0;
  let activeVibe = 'factories';

  // Toast
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2000);
  }

  // Wrench badge spin
  const wrenchBtn = document.getElementById('wrenchSpinBtn');
  wrenchBtn.addEventListener('click', () => {
    wrenchBtn.classList.toggle('spun');
    SFX.ratchet();
    showToast('WRENCHED! +16 STYLE');
  });

  // SFX toggle
  const soundToggle = document.getElementById('soundToggle');
  const soundIcon = document.getElementById('soundIcon');
  soundToggle.addEventListener('click', () => {
    const on = SFX.toggle();
    soundToggle.setAttribute('aria-pressed', String(on));
    soundIcon.textContent = on ? '🔊' : '🔇';
  });

  // Engineer Lens toggle (swaps card prose between teen-friendly & engineering terms!)
  const engineerToggle = document.getElementById('engineerToggle');
  const modeSub = document.getElementById('modeSub');
  engineerToggle.addEventListener('change', () => {
    engineerLens = engineerToggle.checked;
    modeSub.textContent = engineerLens ? 'ON · Real physics terms' : 'OFF · Teen-friendly mode';
    SFX.click();
    renderCoreCards();
    renderParts();
    renderPonderCopy();
  });

  // Tab switching
  const tabBtns = Array.from(document.querySelectorAll('.tab-btn'));
  const tabViews = Array.from(document.querySelectorAll('.tab-view'));
  function switchTab(name) {
    if (searchInput.value) { searchInput.value = ''; runSearch(); }
    activeTab = name;
    tabBtns.forEach(b => {
      const act = b.dataset.tab === name;
      b.classList.toggle('active', act);
      b.setAttribute('aria-selected', String(act));
    });
    tabViews.forEach(v => { v.hidden = v.id !== `view-${name}`; });
    SFX.click();
  }
  tabBtns.forEach(b => b.addEventListener('click', () => switchTab(b.dataset.tab)));

  // ---------- TAB 1: OVERVIEW ----------
  const coreCardsGrid = document.getElementById('coreCardsGrid');
  function renderCoreCards() {
    coreCardsGrid.innerHTML = DATA.coreCards.map(c => `
      <article class="info-card">
        <span class="tag-pill ${engineerLens ? 'tag-terra' : ''}">${c.tag}</span>
        <h3>${c.title}</h3>
        <p>${engineerLens ? c.eng : c.teen}</p>
      </article>
    `).join('');
  }
  renderCoreCards();

  // Compact Ponder Canvas
  const ponderViz = ART.initPonderCanvas(document.getElementById('ponderCanvas'));
  const ponderStepTag = document.getElementById('ponderStepTag');
  const ponderTitle = document.getElementById('ponderTitle');
  const ponderText = document.getElementById('ponderText');
  const ponderSkill = document.getElementById('ponderSkill');
  const ponderMetrics = document.getElementById('ponderMetrics');
  const stepPills = Array.from(document.querySelectorAll('.step-pill'));
  const explodeToggle = document.getElementById('explodeToggle');
  let ponderIdx = 0;

  function renderPonderCopy() {
    const s = DATA.ponderSteps[ponderIdx];
    ponderStepTag.textContent = s.tag;
    ponderTitle.textContent = s.title;
    ponderText.textContent = engineerLens ? s.eng : s.teen;
    ponderSkill.textContent = s.skill;
    ponderMetrics.innerHTML = `RPM: <strong>${s.rpm}</strong> · LOAD: <strong>${s.su} SU</strong>`;
    stepPills.forEach((p, i) => p.classList.toggle('active', i === ponderIdx));
  }

  function setPonder(idx, sound = false) {
    ponderIdx = ((idx % DATA.ponderSteps.length) + DATA.ponderSteps.length) % DATA.ponderSteps.length;
    if (ponderViz) ponderViz.setStep(ponderIdx);
    renderPonderCopy();
    if (sound) SFX.ponderStep(ponderIdx);
  }
  stepPills.forEach(p => p.addEventListener('click', () => setPonder(Number(p.dataset.step), true)));
  explodeToggle.addEventListener('click', () => {
    const on = explodeToggle.getAttribute('aria-pressed') !== 'true';
    explodeToggle.setAttribute('aria-pressed', String(on));
    if (ponderViz) ponderViz.setExploded(on);
    SFX.ratchet();
  });

  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    if (e.key.toLowerCase() === 'w' && !document.activeElement.matches('input:not([type="checkbox"]), textarea, select')) {
      if (activeTab !== 'overview') switchTab('overview');
      setPonder(ponderIdx + 1, true);
      showToast(`[W] PONDER → STEP 0${ponderIdx + 1}`);
    }
  });
  setPonder(0, false);

  // ---------- TAB 2: PARTS GUIDE ----------
  const partFilters = document.getElementById('partFilters');
  const partsGrid = document.getElementById('partsGrid');
  const categories = ['All', 'Power', 'Motion', 'Machine', 'Logic'];

  function renderPartFilters() {
    partFilters.innerHTML = categories.map(cat => `
      <button type="button" class="pill-btn ${partFilter === cat ? 'active' : ''}" data-cat="${cat}">${cat}</button>
    `).join('');
    partFilters.querySelectorAll('.pill-btn').forEach(b => {
      b.addEventListener('click', () => {
        partFilter = b.dataset.cat;
        SFX.click();
        renderPartFilters();
        renderParts();
      });
    });
  }
  function renderParts() {
    const list = partFilter === 'All' ? DATA.parts : DATA.parts.filter(p => p.cat === partFilter);
    partsGrid.innerHTML = list.map(p => `
      <article class="info-card">
        <span class="tag-pill ${p.cat === 'Power' ? 'tag-brass' : p.cat === 'Machine' ? 'tag-terra' : ''}">${p.cat}</span>
        <h3><span class="card-icon">${p.icon}</span>${p.name}</h3>
        <p>${engineerLens ? p.eng : p.teen}</p>
      </article>
    `).join('');
  }
  renderPartFilters();
  renderParts();

  // ---------- TAB 3: GEAR LAB ----------
  const labViz = ART.initLabChain(document.getElementById('labChainSvg'));
  const sourceSelector = document.getElementById('sourceSelector');
  const stageASelect = document.getElementById('stageASelect');
  const stageBSelect = document.getElementById('stageBSelect');
  const machineSelector = document.getElementById('machineSelector');
  const presetBtns = Array.from(document.querySelectorAll('[data-preset]'));
  const labVisualCard = document.getElementById('labVisualCard');
  const labStatusBanner = document.getElementById('labStatusBanner');
  const labStatusText = document.getElementById('labStatusText');
  const labReadoutMini = document.getElementById('labReadoutMini');
  const stressNeedle = document.getElementById('stressNeedle');
  const gaugePercent = document.getElementById('gaugePercent');
  const labDiagnosis = document.getElementById('labDiagnosis');

  const lab = { sourceId: 'water', stageA: 1, stageB: 1, machineIds: new Set(['press']) };
  let wasOver = false;

  function renderLabControls() {
    sourceSelector.innerHTML = DATA.sources.map(s => `
      <button type="button" class="source-btn ${lab.sourceId === s.id ? 'active' : ''}" data-source="${s.id}">
        <strong>${s.icon} ${s.name}</strong>
        <span>${s.rpm} RPM · ${s.maxSu} SU</span>
      </button>
    `).join('');
    sourceSelector.querySelectorAll('.source-btn').forEach(b => {
      b.addEventListener('click', () => {
        lab.sourceId = b.dataset.source;
        presetBtns.forEach(p => p.classList.remove('active'));
        SFX.click();
        renderLabControls();
        updateLab();
      });
    });

    machineSelector.innerHTML = DATA.machines.map(m => {
      const on = lab.machineIds.has(m.id);
      return `
        <button type="button" class="machine-btn ${on ? 'active' : ''}" data-m="${m.id}">
          <span>${m.emoji} ${m.name}</span>
          <span class="machine-cost">${m.baseSu} SU</span>
        </button>
      `;
    }).join('');
    machineSelector.querySelectorAll('.machine-btn').forEach(b => {
      b.addEventListener('click', () => {
        const id = b.dataset.m;
        if (lab.machineIds.has(id)) lab.machineIds.delete(id);
        else lab.machineIds.add(id);
        presetBtns.forEach(p => p.classList.remove('active'));
        SFX.click();
        renderLabControls();
        updateLab();
      });
    });
    stageASelect.value = String(lab.stageA);
    stageBSelect.value = String(lab.stageB);
  }

  function updateLab() {
    const source = DATA.sources.find(s => s.id === lab.sourceId) || DATA.sources[1];
    const finalRpm = Math.max(2, Math.round(source.rpm * lab.stageA * lab.stageB));
    const activeMachines = DATA.machines.filter(m => lab.machineIds.has(m.id));
    const totalSu = activeMachines.reduce((sum, m) => sum + Math.round(m.baseSu * (finalRpm / 16)), 0);
    const pct = Math.round((totalSu / source.maxSu) * 100);
    const over = totalSu > source.maxSu;
    const warn = !over && pct >= 78;

    const deg = Math.min(86, Math.max(-84, -84 + (Math.min(120, pct) / 100) * 168));
    stressNeedle.setAttribute('transform', `translate(110, 108) rotate(${deg})`);
    gaugePercent.textContent = `${pct}%`;
    labReadoutMini.textContent = `${finalRpm} RPM · ${totalSu} / ${source.maxSu} SU`;

    labVisualCard.classList.toggle('is-overstressed', over);
    labStatusBanner.classList.toggle('status-error', over);
    labStatusBanner.classList.toggle('status-warn', warn);

    if (over) {
      labStatusText.textContent = 'OVERSTRESSED — LOCKED!';
      labDiagnosis.textContent = `Load (${totalSu} SU) beats your ${source.name} (${source.maxSu} SU). Gear down for torque, drop a machine, or upgrade power!`;
      if (!wasOver) SFX.overstress();
    } else if (activeMachines.length === 0) {
      labStatusText.textContent = 'FREE-SPINNING';
      labDiagnosis.textContent = 'Zero load! Toggle on a machine to see torque demand climb.';
    } else {
      labStatusText.textContent = warn ? 'RUNNING HOT' : 'SMOOTH OPERATION';
      labDiagnosis.textContent = `Nice balance — running ${activeMachines.length} machine${activeMachines.length > 1 ? 's' : ''} at ${finalRpm} RPM with ${source.maxSu - totalSu} SU free.`;
    }
    wasOver = over;
    if (labViz) labViz.render({ source, stageA: lab.stageA, stageB: lab.stageB, finalRpm, activeMachines, overstressed: over });
  }

  stageASelect.addEventListener('change', () => { lab.stageA = Number(stageASelect.value); presetBtns.forEach(p => p.classList.remove('active')); SFX.ratchet(); updateLab(); });
  stageBSelect.addEventListener('change', () => { lab.stageB = Number(stageBSelect.value); presetBtns.forEach(p => p.classList.remove('active')); SFX.ratchet(); updateLab(); });
  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const p = DATA.presets[btn.dataset.preset];
      presetBtns.forEach(b => b.classList.toggle('active', b === btn));
      lab.sourceId = p.source; lab.stageA = p.stageA; lab.stageB = p.stageB; lab.machineIds = new Set(p.machines);
      SFX.ratchet();
      renderLabControls();
      updateLab();
    });
  });
  renderLabControls();
  updateLab();

  // ---------- TAB 4: MISSIONS ----------
  const missionTabs = document.getElementById('missionTabs');
  const missionCode = document.getElementById('missionCode');
  const missionTitle = document.getElementById('missionTitle');
  const missionPrompt = document.getElementById('missionPrompt');
  const missionConstraints = document.getElementById('missionConstraints');
  const approachBtns = Array.from(document.querySelectorAll('#approachTabs .pill-btn'));
  const solutionCard = document.getElementById('solutionCard');

  function renderMissions() {
    missionTabs.innerHTML = DATA.missions.map((m, i) => `
      <button type="button" class="pill-btn ${i === activeMission ? 'active' : ''}" data-mi="${i}">${m.title}</button>
    `).join('');
    missionTabs.querySelectorAll('.pill-btn').forEach(b => {
      b.addEventListener('click', () => {
        activeMission = Number(b.dataset.mi); activeApproach = 0; SFX.click(); renderMissions();
      });
    });

    const m = DATA.missions[activeMission];
    const ap = m.approaches[activeApproach];
    missionCode.textContent = m.code;
    missionTitle.textContent = m.title;
    missionPrompt.textContent = m.prompt;
    missionConstraints.innerHTML = m.constraints.map(c => `<span class="constraint-chip">✓ ${c}</span>`).join('');
    approachBtns.forEach((b, i) => b.classList.toggle('active', i === activeApproach));
    solutionCard.innerHTML = `
      <h4>${ap.name}</h4>
      <p>${ap.desc}</p>
      <div class="solution-lesson"><strong>Takeaway:</strong> ${ap.lesson}</div>
    `;
  }
  approachBtns.forEach(b => b.addEventListener('click', () => { activeApproach = Number(b.dataset.approach); SFX.ratchet(); renderMissions(); }));
  renderMissions();

  // ---------- TAB 5: PATHWAY & VIBES ----------
  document.getElementById('pathwayGrid').innerHTML = DATA.pathway.map(p => `
    <article class="info-card">
      <span class="tag-pill tag-brass">${p.age}</span>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
    </article>
  `).join('');

  const vibeBtns = document.getElementById('vibeBtns');
  const vibeOut = document.getElementById('vibeOut');
  function renderVibes() {
    vibeBtns.innerHTML = DATA.vibes.map(v => `
      <button type="button" class="vibe-btn ${v.id === activeVibe ? 'active' : ''}" data-v="${v.id}">${v.label}</button>
    `).join('');
    vibeBtns.querySelectorAll('.vibe-btn').forEach(b => {
      b.addEventListener('click', () => { activeVibe = b.dataset.v; SFX.click(); renderVibes(); });
    });
    const cur = DATA.vibes.find(v => v.id === activeVibe);
    vibeOut.innerHTML = `<span class="pixel-micro" style="color:#A7D5F0">REAL-WORLD MATCH</span><h3>${cur.title}</h3><p>${cur.desc}</p>`;
  }
  renderVibes();

  // ---------- LIVE GLOBAL SEARCH ----------
  const searchInput = document.getElementById('searchInput');
  const searchClear = document.getElementById('searchClear');
  const searchPanel = document.getElementById('searchPanel');
  const searchCount = document.getElementById('searchCount');
  const searchResults = document.getElementById('searchResults');
  const mainContent = document.getElementById('mainContent');

  function getSearchIndex() {
    return [
      ...DATA.coreCards.map(c => ({ tag: 'SKILL', title: c.title, body: engineerLens ? c.eng : c.teen, tab: 'overview' })),
      ...DATA.parts.map(p => ({ tag: `PART · ${p.cat}`, title: `${p.icon} ${p.name}`, body: engineerLens ? p.eng : p.teen, tab: 'parts' })),
      ...DATA.missions.map(m => ({ tag: m.code, title: m.title, body: m.prompt, tab: 'missions' })),
      ...DATA.pathway.map(p => ({ tag: p.age, title: p.title, body: p.desc, tab: 'pathway' }))
    ];
  }

  function runSearch() {
    const q = searchInput.value.trim().toLowerCase();
    searchClear.hidden = !q;
    if (!q) {
      searchPanel.hidden = true;
      searchResults.innerHTML = '';
      mainContent.hidden = false;
      return;
    }
    const hits = getSearchIndex().filter(item =>
      item.title.toLowerCase().includes(q) || item.body.toLowerCase().includes(q) || item.tag.toLowerCase().includes(q)
    );
    mainContent.hidden = true;
    searchPanel.hidden = false;
    searchCount.textContent = `${hits.length} match${hits.length === 1 ? '' : 'es'}`;
    searchResults.innerHTML = hits.length
      ? hits.map(h => `
          <article class="info-card" style="cursor:pointer" data-goto="${h.tab}">
            <span class="tag-pill">${h.tag}</span>
            <h3>${h.title}</h3>
            <p>${h.body}</p>
          </article>
        `).join('')
      : `<p class="panel-sub">No matches for “${q.replace(/&/g, '&amp;').replace(/</g, '&lt;')}”. Try “gear”, “water”, “press”, or “train”.</p>`;

    searchResults.querySelectorAll('[data-goto]').forEach(el => {
      el.addEventListener('click', () => {
        searchInput.value = '';
        runSearch();
        switchTab(el.dataset.goto);
      });
    });
  }
  searchInput.addEventListener('input', runSearch);
  searchClear.addEventListener('click', () => { searchInput.value = ''; runSearch(); searchInput.focus(); });

  // ---------- FOOTER HEX SWATCHES ----------
  document.querySelectorAll('.sw-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      navigator.clipboard?.writeText(dot.dataset.hex).catch(() => {});
      SFX.click();
      showToast(`COPIED ${dot.dataset.hex}`);
    });
  });
})();