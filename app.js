// StadiumSense AI - Operating System Mock JS Interactions

document.addEventListener('DOMContentLoaded', () => {
  initShellNavigation();
  initThemeAndAccessibility();
  initCommandPalette();
  initSimulatedNavigation();
  initKPICards();
  initAIPanel();
  initRipples();
  initChatbotSimulator();
  initMapNavigation();
  initCrowdSimulation();
  initEmergencyCenter();
  initOrganizerDashboard();
  initExtras();
});

// ==========================================
// 1. TOP SHELL NAVIGATION & THEME CONTROLS
// ==========================================
function initShellNavigation() {
  const tabs = document.querySelectorAll('.view-tab');
  const sections = document.querySelectorAll('.view-section');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetView = tab.getAttribute('data-view');
      
      // Update tabs active state
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Update sections active state
      sections.forEach(sec => {
        sec.classList.remove('active');
        if (sec.id === targetView) {
          sec.classList.add('active');
        }
      });
    });
  });
}

function initThemeAndAccessibility() {
  const themeToggle = document.getElementById('theme-toggle');
  const accessToggle = document.getElementById('access-toggle');

  // Theme support (apply stored theme even if controls are not present)
  const storedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', storedTheme);
  updateThemeIcon(storedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      updateThemeIcon(newTheme);
    });
  }

  // High contrast support
  const storedAccess = localStorage.getItem('accessibility') || 'normal';
  if (storedAccess === 'high-contrast') {
    document.documentElement.setAttribute('data-accessibility', 'high-contrast');
  }

  if (accessToggle) {
    accessToggle.addEventListener('click', () => {
      const currentAccess = document.documentElement.getAttribute('data-accessibility');
      const newAccess = currentAccess === 'high-contrast' ? 'normal' : 'high-contrast';
      
      if (newAccess === 'high-contrast') {
        document.documentElement.setAttribute('data-accessibility', 'high-contrast');
      } else {
        document.documentElement.removeAttribute('data-accessibility');
      }
      localStorage.setItem('accessibility', newAccess);
    });
  }
}

function updateThemeIcon(theme) {
  const icon = document.querySelector('#theme-toggle i');
  if (!icon) return; // guard if control missing
  if (theme === 'dark') {
    icon.className = 'fas fa-sun';
  } else {
    icon.className = 'fas fa-moon';
  }
}

// ==========================================
// 2. COMMAND PALETTE (CMD + K)
// ==========================================
function initCommandPalette() {
  const backdrop = document.getElementById('cmd-palette');
  const input = document.getElementById('cmd-input');
  const resultsContainer = document.querySelector('.cmd-palette-results');
  
  if (!backdrop || !input || !resultsContainer) return; // graceful guard if DOM missing
  
  const commands = [
    { title: 'Landing Page Showcase', shortcut: 'G + L', action: () => switchSimPage('landing-page') },
    { title: 'Fan Dashboard Mockup', shortcut: 'G + F', action: () => switchSimPage('fan-dashboard') },
    { title: 'AI Assistant Interface', shortcut: 'G + A', action: () => switchSimPage('ai-assistant') },
    { title: 'Indoor Map & Seat Finder', shortcut: 'G + I', action: () => switchSimPage('indoor-navigation') },
    { title: 'Live Crowd Density Analytics', shortcut: 'G + C', action: () => switchSimPage('crowd-intelligence') },
    { title: 'SOS Emergency Dashboard', shortcut: 'G + E', action: () => switchSimPage('emergency-center') },
    { title: 'Tournament Operations Hub', shortcut: 'G + O', action: () => switchSimPage('organizer-dashboard') },
    { title: 'Operational Analytics & Reports', shortcut: 'G + Y', action: () => switchSimPage('analytics-dashboard') },
    { title: 'System & Profile Settings', shortcut: 'G + S', action: () => switchSimPage('settings-page') },
    { title: 'Toggle Light/Dark Theme', shortcut: 'T', action: () => document.getElementById('theme-toggle').click() },
    { title: 'Toggle High Contrast Mode', shortcut: 'H', action: () => document.getElementById('access-toggle').click() }
  ];

  // Shortcut keys listeners
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      togglePalette();
    }
    if (e.key === 'Escape' && backdrop.classList.contains('active')) {
      backdrop.classList.remove('active');
    }
  });

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) backdrop.classList.remove('active');
  });

  function togglePalette() {
    backdrop.classList.toggle('active');
    if (backdrop.classList.contains('active')) {
      input.value = '';
      renderResults(commands);
      setTimeout(() => input.focus(), 50);
    }
  }

  // Live filter results
  input.addEventListener('input', () => {
    const query = input.value.toLowerCase().trim();
    if (!query) {
      renderResults(commands);
      return;
    }
    const filtered = commands.filter(cmd => cmd.title.toLowerCase().includes(query));
    renderResults(filtered);
  });

  function renderResults(list) {
    resultsContainer.innerHTML = '';
    if (list.length === 0) {
      resultsContainer.innerHTML = '<div style="padding: 16px 24px; font-size: 0.85rem; color: var(--text-muted);">No commands found matching query.</div>';
      return;
    }
    list.forEach((item, index) => {
      const div = document.createElement('div');
      div.className = `cmd-result-item ${index === 0 ? 'selected' : ''}`;
      div.innerHTML = `
        <span>${item.title}</span>
        <span class="cmd-result-shortcut">${item.shortcut}</span>
      `;
      div.addEventListener('click', () => {
        item.action();
        backdrop.classList.remove('active');
      });
      resultsContainer.appendChild(div);
    });
  }
}

// ==========================================
// 3. HIGH-FIDELITY APP SIMULATOR NAVIGATION
// ==========================================
function initSimulatedNavigation() {
  const navItems = document.querySelectorAll('.sim-nav-item');
  const simPages = document.querySelectorAll('.sim-page');

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const pageId = item.getAttribute('data-page');
      switchSimPage(pageId);
    });
  });

  // Also hook floating AI assistant button to switch to assistant tab
  const floatAiBtn = document.getElementById('float-ai-widget');
  if (floatAiBtn) {
    floatAiBtn.addEventListener('click', () => {
      // Go to interactive app first
      document.querySelector('[data-view="interactive-app"]').click();
      // Switch simulator screen to AI Assistant
      switchSimPage('ai-assistant');
    });
  }
}

function switchSimPage(pageId) {
  const navItems = document.querySelectorAll('.sim-nav-item');
  const simPages = document.querySelectorAll('.sim-page');

  // Update nav highlight
  navItems.forEach(nav => {
    nav.classList.remove('active');
    if (nav.getAttribute('data-page') === pageId) {
      nav.classList.add('active');
    }
  });

  // Switch pages
  simPages.forEach(p => {
    p.classList.remove('active');
    if (p.id === pageId) {
      p.classList.add('active');
    }
  });

  // Auto-scroll simulation view back to top
  const mainPanel = document.querySelector('.sim-main-panel');
  if (mainPanel) mainPanel.scrollTop = 0;
}

// ==========================================
// LIVE KPI CARDS (Animated counters + micro-drag)
// ==========================================
function initKPICards() {
  const cards = document.querySelectorAll('.kpi-card');
  if (!cards || cards.length === 0) return;

  cards.forEach((card, idx) => {
    // subtle staggered entrance animation
    setTimeout(() => card.classList.add('animated'), idx * 140);

    const valueEl = card.querySelector('.kpi-value');
    if (!valueEl) return;

    const rawTarget = valueEl.getAttribute('data-value') ?? valueEl.textContent.trim();
    const target = Number(rawTarget);
    const suffix = (valueEl.textContent || '').replace(/\d+/g, '').trim();

    // animate numeric counter from 0 to target
    const duration = 1200 + (idx * 150);
    const start = 0;
    let startTime = null;

    function step(ts) {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const current = Math.round(start + (target - start) * progress);

      valueEl.textContent = suffix ? `${current} ${suffix}` : `${current}`;
      valueEl.classList.add('pulse');

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        // ensure final value
        valueEl.textContent = suffix ? `${target} ${suffix}` : `${target}`;
        setTimeout(() => valueEl.classList.remove('pulse'), 500);
      }
    }

    // Kick off animation
    requestAnimationFrame(step);

    // Simple pointer-based micro-drag: moves card while pressed and snaps back on release
    let dragging = false;
    let startX = 0; let startY = 0;

    card.style.touchAction = 'none';

    card.addEventListener('pointerdown', (e) => {
      dragging = true;
      startX = e.clientX; startY = e.clientY;
      card.classList.add('dragging');
      card.setPointerCapture(e.pointerId);
    });

    card.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX; const dy = e.clientY - startY;
      card.style.transform = `translate(${dx}px, ${dy}px)`;
    });

    function release(e) {
      if (!dragging) return;
      dragging = false;
      card.classList.remove('dragging');
      // animate back to origin
      card.style.transition = 'transform 420ms cubic-bezier(.2,.9,.2,1)';
      card.style.transform = '';
      setTimeout(() => { card.style.transition = ''; }, 430);
    }

    card.addEventListener('pointerup', release);
    card.addEventListener('pointercancel', release);

    // tiny click to focus interaction: click a KPI to jump to related simulator page
    card.addEventListener('click', (e) => {
      const k = card.getAttribute('data-kpi');
      if (k === 'crowd-density') switchSimPage('crowd-intelligence');
      if (k === 'parking') switchSimPage('organizer-dashboard');
      if (k === 'security-alerts' || k === 'medical-requests') switchSimPage('emergency-center');
      if (k === 'avg-queue') switchSimPage('fan-dashboard');
    });
  });
}

// ==========================================
// BUTTON RIPPLE EFFECT
// ==========================================
function initRipples() {
  const selectors = ['button', '.feature-card', '.kpi-card', '.insight-item', '.btn-icon', '.floating-ai-btn'];
  const elems = document.querySelectorAll(selectors.join(','));
  if (!elems || elems.length === 0) return;
  elems.forEach(el => {
    el.addEventListener('pointerdown', (e) => {
      const rect = el.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      const size = Math.max(rect.width, rect.height) * 1.2;
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size/2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size/2) + 'px';
      ripple.style.position = 'absolute';
      ripple.style.pointerEvents = 'none';
      // Only set relative if element currently has static positioning
      const computed = window.getComputedStyle(el).position;
      if (!el.style.position && computed === 'static') el.style.position = 'relative';
      el.appendChild(ripple);
      setTimeout(() => { ripple.remove(); }, 700);
    });
  });
}


// ==========================================
// AI OVERVIEW PANEL (Landing Hero)
// ==========================================
function initAIPanel() {
  const panel = document.querySelector('.ai-overview-panel');
  if (!panel) return;
  const insightsContainer = document.getElementById('ai-insights');
  if (!insightsContainer) return;

  // Rotate insights periodically
  function rotate() {
    const first = insightsContainer.firstElementChild;
    if (!first) return;
    first.style.animation = 'insightSlideUp 700ms ease-in-out forwards';
    setTimeout(() => {
      first.style.animation = '';
      insightsContainer.appendChild(first);
    }, 700);
  }

  let rotTimer = setInterval(rotate, 4200);
  panel.addEventListener('mouseenter', () => clearInterval(rotTimer));
  panel.addEventListener('focusin', () => clearInterval(rotTimer));
  panel.addEventListener('mouseleave', () => { rotTimer = setInterval(rotate, 4200); });
  panel.addEventListener('focusout', () => { rotTimer = setInterval(rotate, 4200); });

  // Actions
  const openBtn = document.getElementById('ai-open-assistant');
  openBtn?.addEventListener('click', () => {
    document.querySelector('[data-view="interactive-app"]').click();
    switchSimPage('ai-assistant');
  });

  const navBtn = document.getElementById('ai-action-navigate');
  navBtn?.addEventListener('click', () => {
    document.querySelector('[data-view="interactive-app"]').click();
    switchSimPage('indoor-navigation');
  });

  const broadcastBtn = document.getElementById('ai-action-broadcast');
  broadcastBtn?.addEventListener('click', () => {
    // Use existing UI affordance: open organizer dashboard and show a small alert
    document.querySelector('[data-view="interactive-app"]').click();
    switchSimPage('crowd-intelligence');
    setTimeout(() => alert('Broadcasting recommendation to signage (simulated).'), 300);
  });

  const dispatchBtn = document.getElementById('ai-action-dispatch');
  dispatchBtn?.addEventListener('click', () => {
    // Reuse SOS button behavior
    const sos = document.getElementById('sos-btn');
    if (sos) sos.click();
  });

  // Keyboard navigation inside panel
  panel.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
      rotate();
      e.preventDefault();
    }
    if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      // rotate backwards
      const last = insightsContainer.lastElementChild;
      if (last) insightsContainer.insertBefore(last, insightsContainer.firstElementChild);
      e.preventDefault();
    }
    if (e.key === 'Enter') {
      openBtn?.click();
    }
  });

  // Set confidence visual hints
  insightsContainer.querySelectorAll('.insight-item').forEach(item => {
    const conf = parseFloat(item.getAttribute('data-confidence') || '0') || 0;
    const badge = item.querySelector('.badge-confidence');
    if (badge) {
      if (conf >= 0.9) badge.style.color = 'var(--color-accent)';
      else if (conf >= 0.8) badge.style.color = 'var(--color-secondary)';
      else if (conf >= 0.7) badge.style.color = 'var(--color-alert)';
      else badge.style.color = 'var(--text-muted)';
    }
  });
}

// ==========================================
// 4. AI ASSISTANT SIMULATOR
// ==========================================
function initChatbotSimulator() {
  const history = document.getElementById('chat-history');
  const input = document.getElementById('chat-input');
  const sendBtn = document.getElementById('chat-send-btn');
  const promptButtons = document.querySelectorAll('.prompt-btn');
  const speechBtn = document.getElementById('speech-btn');

  // Responses dictionary
  const responses = {
    "gate": "Your ticket indicates Gate D. The shortest path from your current GPS position is via North Boulevard. Total walking time is approx. 4 minutes, and crowd density along this route is currently Green (Low).",
    "seat": "You are seated in Section 104, Row G, Seat 14. This is on the lower tier. Proceed through Gate D and follow the cyan pedestrian guidance indicators on the floor. Take Elevator 3 if wheelchair access is required.",
    "crowd": "Current crowd prediction indicates peak congestion at Gate A between 18:30 and 19:00. We recommend utilizing Gate D or Gate E. Food courts on Level 2 currently have an average queue time of 2 minutes.",
    "emergency": "ALERT: Safe exits are indicated by flashing green directional lines. Exit Gate D and Gate F immediately. Avoid North Boulevard corridor due to congestion. Emergency response teams have been dispatched.",
    "default": "StadiumSense AI: I can help you with gate locations, seat routing, real-time wait times, nearby food options, and translation. What is your inquiry?"
  };

  function appendBubble(sender, text) {
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${sender}`;
    bubble.innerText = text;
    
    // Add micro-translation button for AI responses
    if (sender === 'ai') {
      const translationBar = document.createElement('div');
      translationBar.style = 'font-size: 0.7rem; color: var(--text-muted); margin-top: 4px; display: flex; gap: 8px; justify-content: flex-end; border-top: 1px solid var(--border-color); padding-top: 2px;';
      translationBar.innerHTML = `
        <span style="cursor:pointer;" class="translate-btn" data-lang="es">ES</span> | 
        <span style="cursor:pointer;" class="translate-btn" data-lang="ar">AR</span> | 
        <span style="cursor:pointer;" class="translate-btn" data-lang="pt">PT</span>
      `;
      bubble.appendChild(translationBar);

      // Handle translation click simulation
      translationBar.querySelectorAll('.translate-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const lang = btn.getAttribute('data-lang');
          let translatedText = text;
          if (lang === 'es') translatedText = "[ES] " + text + " (Traducción simulada)";
          if (lang === 'ar') translatedText = "[AR] " + text + " (ترجمة محاكاة)";
          if (lang === 'pt') translatedText = "[PT] " + text + " (Tradução simulada)";
          bubble.firstChild.textContent = translatedText;
        });
      });
    }

    history.appendChild(bubble);
    history.scrollTop = history.scrollHeight;
  }

  function simulateAiReply(userText) {
    // Show typing loader
    const loader = document.createElement('div');
    loader.className = 'ai-typing-loader';
    loader.innerHTML = `
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
    `;
    history.appendChild(loader);
    history.scrollTop = history.scrollHeight;

    // Simulate response delay
    setTimeout(() => {
      loader.remove();
      const cleanText = userText.toLowerCase();
      let response = responses.default;
      
      if (cleanText.includes('gate')) response = responses.gate;
      else if (cleanText.includes('seat')) response = responses.seat;
      else if (cleanText.includes('crowd') || cleanText.includes('wait')) response = responses.crowd;
      else if (cleanText.includes('emergency') || cleanText.includes('sos') || cleanText.includes('exit')) response = responses.emergency;

      appendBubble('ai', response);
    }, 1200);
  }

  function handleSend() {
    const text = input.value.trim();
    if (!text) return;
    appendBubble('user', text);
    input.value = '';
    simulateAiReply(text);
  }

  sendBtn.addEventListener('click', handleSend);
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSend();
  });

  promptButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.innerText;
      appendBubble('user', text);
      simulateAiReply(text);
    });
  });

  // Speech button animation helper
  speechBtn.addEventListener('click', () => {
    speechBtn.style.background = 'var(--color-danger)';
    speechBtn.style.color = 'white';
    input.placeholder = "Listening...";
    setTimeout(() => {
      speechBtn.style.background = '';
      speechBtn.style.color = '';
      input.placeholder = "Type your request...";
      input.value = "Show me gate status";
      handleSend();
    }, 2000);
  });
}

// ==========================================
// 5. INDOOR NAVIGATION (MAP DRAWING / ROUTING)
// ==========================================
function initMapNavigation() {
  const searchMap = document.getElementById('map-search-btn');
  const inputMap = document.getElementById('map-search-input');
  const pathOutline = document.getElementById('nav-path-outline');
  const targetPin = document.getElementById('map-target-pin');
  const routeDetail = document.getElementById('nav-route-detail');

  // Map toggles (Vector outline vs. 3D blueprint)
  const btnVector = document.getElementById('btn-map-vector');
  const btn3d = document.getElementById('btn-map-3d');
  const vectorView = document.getElementById('map-vector-view');
  const vectorLegend = document.getElementById('vector-map-legend');
  const view3d = document.getElementById('map-3d-view');

  // Guard against missing map elements in trimmed variants
  if (!searchMap || !inputMap || !pathOutline || !targetPin || !routeDetail) return;

  if (btnVector && btn3d && vectorView && vectorLegend && view3d) {
    btnVector.addEventListener('click', () => {
      btnVector.classList.add('active');
      btn3d.classList.remove('active');
      vectorView.style.display = 'block';
      vectorLegend.style.display = 'flex';
      view3d.style.display = 'none';
    });

    btn3d.addEventListener('click', () => {
      btn3d.classList.add('active');
      btnVector.classList.remove('active');
      vectorView.style.display = 'none';
      vectorLegend.style.display = 'none';
      view3d.style.display = 'block';
    });
  }

  searchMap.addEventListener('click', handleMapSearch);
  inputMap.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleMapSearch();
  });

  function handleMapSearch() {
    const term = inputMap.value.trim().toLowerCase();
    if (!term) return;

    if (term.includes('seat') || term.includes('104')) {
      // Highlight Seat Section 104
      pathOutline.setAttribute('d', 'M 250 250 L 320 180 L 350 220');
      pathOutline.style.strokeDasharray = '8, 4';
      pathOutline.style.animation = 'dashAnimation 1.5s infinite linear';
      targetPin.setAttribute('cx', '350');
      targetPin.setAttribute('cy', '220');
      targetPin.style.display = 'block';
      routeDetail.innerHTML = `
        <div style="background: var(--bg-surface); border: 1px solid var(--border-color); padding: 12px; border-radius: 8px; margin-top: 16px;">
          <h5 style="color: var(--color-secondary);">Route found to Seat 104</h5>
          <p style="font-size:0.75rem; color:var(--text-secondary); margin-top:4px;">
            Entrance via Gate D. Walk straight 120m, take Elevator 3 to Upper Tier. Seat is in Row G, number 14.
          </p>
          <div style="font-size:0.75rem; font-weight:600; display:flex; gap:16px; margin-top:8px;">
            <span>🚶 3 min walk</span>
            <span>♿ Accessible Route</span>
          </div>
        </div>
      `;
    } else if (term.includes('gate') || term.includes('d')) {
      // Highlight Gate D path
      pathOutline.setAttribute('d', 'M 250 250 L 150 180 L 120 150');
      pathOutline.style.strokeDasharray = '8, 4';
      pathOutline.style.animation = 'dashAnimation 1.5s infinite linear';
      targetPin.setAttribute('cx', '120');
      targetPin.setAttribute('cy', '150');
      targetPin.style.display = 'block';
      routeDetail.innerHTML = `
        <div style="background: var(--bg-surface); border: 1px solid var(--border-color); padding: 12px; border-radius: 8px; margin-top: 16px;">
          <h5 style="color: var(--color-secondary);">Route found to Gate D</h5>
          <p style="font-size:0.75rem; color:var(--text-secondary); margin-top:4px;">
            Walk along West Boulevard. Pathway is completely clear.
          </p>
          <div style="font-size:0.75rem; font-weight:600; display:flex; gap:16px; margin-top:8px;">
            <span>🚶 4 min walk</span>
            <span>🟢 Normal Flow</span>
          </div>
        </div>
      `;
    } else {
      routeDetail.innerHTML = `<div style="font-size:0.8rem; color:var(--color-danger); margin-top:12px;">Destinations not found. Try searching for 'Seat 104' or 'Gate D'.</div>`;
    }
  }

  // Zoom controls simulation
  const zoomIn = document.getElementById('map-zoom-in');
  const zoomOut = document.getElementById('map-zoom-out');
  if (zoomIn) zoomIn.addEventListener('click', () => { alert("Map zooming in (Simulator simulation)"); });
  if (zoomOut) zoomOut.addEventListener('click', () => { alert("Map zooming out (Simulator simulation)"); });
}

// ==========================================
// 6. CROWD INTELLIGENCE HEATMAPS
// ==========================================
function initCrowdSimulation() {
  const circles = document.querySelectorAll('.heatmap-circle');
  
  // Crowd view toggles (Radar vs. Dashboard metrics image)
  const btnRadar = document.getElementById('btn-crowd-radar');
  const btnMetrics = document.getElementById('btn-crowd-metrics');
  const radarView = document.getElementById('crowd-radar-view');
  const radarLegend = document.getElementById('crowd-map-legend');
  const metricsView = document.getElementById('crowd-metrics-view');

  if (btnRadar && btnMetrics) {
    btnRadar.addEventListener('click', () => {
      btnRadar.classList.add('active');
      btnMetrics.classList.remove('active');
      radarView.style.display = 'block';
      radarLegend.style.display = 'flex';
      metricsView.style.display = 'none';
    });

    btnMetrics.addEventListener('click', () => {
      btnMetrics.classList.add('active');
      btnRadar.classList.remove('active');
      radarView.style.display = 'none';
      radarLegend.style.display = 'none';
      metricsView.style.display = 'block';
    });
  }

  // Animate map crowd density nodes dynamically
  setInterval(() => {
    circles.forEach(c => {
      const radius = parseFloat(c.getAttribute('r'));
      const delta = (Math.random() - 0.5) * 5;
      const newRadius = Math.max(10, Math.min(80, radius + delta));
      c.setAttribute('r', newRadius.toString());
    });
  }, 3000);
}

// ==========================================
// 7. EMERGENCY EVACUATION (SOS ACTION)
// ==========================================
function initEmergencyCenter() {
  const sosBtn = document.getElementById('sos-btn');
  const overlay = document.getElementById('emergency-overlay');
  const cancelEvac = document.getElementById('cancel-evacuation');

  if (!sosBtn || !overlay) return;

  sosBtn.addEventListener('click', () => {
    overlay.classList.add('active');
    
    // Play alert tick sound simulator via console logs
    console.warn("EMERGENCY PROTOCOL ACTIVATED. EVACUATION PATHWAYS DISPLAYED ON MAIN PORTALS.");
  });

  if (cancelEvac) {
    cancelEvac.addEventListener('click', () => {
      overlay.classList.remove('active');
    });
  }
}

// ==========================================
// 8. TOURNAMENT ORGANIZER COMMAND DECK
// ==========================================
function initOrganizerDashboard() {
  const recommendationBtn = document.getElementById('run-ai-ops-report');
  
  if (recommendationBtn) {
    recommendationBtn.addEventListener('click', () => {
      recommendationBtn.innerText = "Analyzing ops metrics...";
      recommendationBtn.disabled = true;
      
      setTimeout(() => {
        const dialog = document.getElementById('ops-ai-report-dialog');
        if (dialog) {
          dialog.showModal();
        }
        recommendationBtn.innerText = "Generate AI Operations Report";
        recommendationBtn.disabled = false;
      }, 1500);
    } );
  }
}

// ==========================================
// Extras: UI interactions for new pages
// ==========================================
function initExtras() {
  // Seat finder quick search
  const findSeatBtn = document.getElementById('find-seat-btn');
  const seatSearch = document.getElementById('seat-search');
  if (findSeatBtn && seatSearch) {
    findSeatBtn.addEventListener('click', () => {
      const term = seatSearch.value.trim();
      if (!term) return;
      // Simulate route by switching to indoor navigation and drawing a simple path
      switchSimPage('indoor-navigation');
      setTimeout(() => {
        const path = document.getElementById('nav-path-outline');
        const pin = document.getElementById('map-target-pin');
        if (path && pin) {
          // simple demo path depending on seat number
          path.setAttribute('d', 'M 250 250 L 300 200 L 340 220');
          path.style.strokeDasharray = '6,3';
          pin.setAttribute('cx', '340');
          pin.setAttribute('cy', '220');
          pin.style.display = 'block';
        }
      }, 200);
    });
  }

  // Language search
  const langSearch = document.getElementById('lang-search');
  const langItems = document.querySelectorAll('.lang-item');
  if (langSearch && langItems) {
    langSearch.addEventListener('input', () => {
      const q = langSearch.value.trim().toLowerCase();
      langItems.forEach(li => {
        const txt = li.textContent.toLowerCase();
        li.style.display = txt.includes(q) ? 'inline-flex' : 'none';
      });
    });
  }

  // Login simulation
  const loginBtn = document.getElementById('login-btn');
  const googleSign = document.getElementById('google-signin');
  if (loginBtn) {
    loginBtn.addEventListener('click', () => {
      // Simulate login and navigate to fan dashboard
      switchSimPage('fan-dashboard');
      // small visual success
      alert('Signed in (simulated)');
    });
  }
  if (googleSign) {
    googleSign.addEventListener('click', () => {
      switchSimPage('fan-dashboard');
      alert('Google sign-in (simulated)');
    });
  }

  // Add to cart simple animation for food and store
  document.querySelectorAll('.add-to-cart, .product-card .btn-primary').forEach(btn => {
    btn.addEventListener('click', (e) => {
      btn.disabled = true;
      btn.innerText = 'Added';
      setTimeout(() => { btn.disabled = false; btn.innerText = btn.classList.contains('add-to-cart') ? 'Add' : 'Buy'; }, 900);
    });
  });

  // Simple match countdown (demo)
  const cdEl = document.getElementById('match-countdown');
  if (cdEl) {
    // Just a demo decrement every minute
    let mins = 192; // 3h12m
    setInterval(() => {
      if (mins <= 0) return;
      mins -= 1;
      const h = Math.floor(mins/60); const m = mins%60;
      cdEl.textContent = `${h}h ${m}m`;
    }, 60000);
  }
}
