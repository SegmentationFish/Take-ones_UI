const worldEl = $('#world');
const desktopEl = $('#desktop');
const dockEl = $('#dock');
const toastStack = $('#toasts');

const CAMERA = { x: 0, y: 0, scale: 1 };

function setCamera(x, y, scale, animate = true) {
  CAMERA.x = x;
  CAMERA.y = y;
  CAMERA.scale = scale;
  if (!animate) worldEl.classList.add('no-transition');
  worldEl.style.setProperty('--cam-x', x + 'px');
  worldEl.style.setProperty('--cam-y', y + 'px');
  worldEl.style.setProperty('--cam-scale', scale);
  if (!animate) {
    void worldEl.offsetWidth;
    worldEl.classList.remove('no-transition');
  }
}

function flyToWidget(winEl, duration, done) {
  if (reducedMotion()) {
    if (done) done();
    return;
  }
  const w = winEl.getBoundingClientRect();
  const d = dockEl.getBoundingClientRect();
  const cx = d.left + d.width / 2;
  const cy = d.top + d.height / 2;
  const tx = Math.round(cx - (w.left + w.width / 2));
  const ty = Math.round(cy - (w.top + w.height / 2));
  setCamera(tx, ty, 0.08, true);
  setTimeout(() => done && done(), duration);
}

function cameraOpen() {
  setCamera(0, 0, 1, true);
}

function cameraOverview(originEl) {
  const scale = clamp(Math.min(window.innerWidth / 2100, window.innerHeight / 1400), 0.30, 0.62);
  let x = 0;
  let y = 0;
  if (originEl) {
    const r = originEl.getBoundingClientRect();
    x = Math.round((window.innerWidth / 2 - (r.left + r.width / 2)) * scale);
    y = Math.round((window.innerHeight / 2 - (r.top + r.height / 2)) * scale - 24);
  }
  setCamera(clamp(x, -420, 420), clamp(y, -240, 240), scale, true);
}

function toggleOverview() {
  if (overviewOn) return exitOverview();
  overviewOn = true;
  desktopEl.classList.add('is-overview');
  $('#overview').classList.add('is-open');
  $('#overview').setAttribute('aria-hidden', 'false');
  state.overview = true;
  const focused = focusedWindow();
  const anchor = focused ? focused.el : null;
  cameraOverview(anchor);
  updateOverview();
}

function exitOverview() {
  overviewOn = false;
  desktopEl.classList.remove('is-overview');
  $('#overview').classList.remove('is-open');
  $('#overview').setAttribute('aria-hidden', 'true');
  state.overview = false;
  cameraOpen();
}

function updateOverview() {
  const grid = $('#ov-grid');
  const empty = $('#ov-empty');
  if (!grid) return;
  grid.innerHTML = '';
  const list = [...state.windows.values()].filter(w => w.state !== 'closing');
  empty.hidden = list.length > 0;
  for (const w of list) {
    const app = appMeta(w.appId);
    const focused = w.el.classList.contains('is-focused');
    const tileEl = el('button', { class: 'ov-item' + (focused ? ' is-focused' : ''), type: 'button' });
    const preview = el('div', { class: 'ov-preview' });
    const clone = w.el.cloneNode(true);
    clone.className = 'win is-shown ov-clone';
    clone.removeAttribute('data-id');
    clone.removeAttribute('tabindex');
    clone.querySelectorAll('[id]').forEach(n => n.removeAttribute('id'));
    preview.append(clone);
    const cap = el('div', { class: 'ov-caption' });
    cap.innerHTML = tile(w.appId, 'app-tile') + `<span>${app.name}</span>`;
    tileEl.append(preview, cap);
    tileEl.addEventListener('click', () => {
      exitOverview();
      focusWindow(w.id);
    });
    grid.append(tileEl);
  }
}

function buildDock() {
  dockEl.innerHTML = '';
  for (const app of APPS.filter(a => a.dock)) {
    const b = el('button', {
      class: 'dock-item',
      type: 'button',
      'data-app': app.id,
      'aria-label': app.name
    });
    b.innerHTML = tile(app.id) + `<span class="dock-tip">${app.name}</span><span class="dock-dot"></span>`;
    b.addEventListener('click', () => openApp(app.id));
    dockEl.append(b);
  }
  dockEl.append(el('div', { class: 'dock-sep' }));
  const trash = el('button', { class: 'dock-item', type: 'button', 'aria-label': '废纸篓' });
  trash.innerHTML =
    `<span class="app-tile" data-style="border" style="--app-tile-ink:#5b6472">${icon('trash')}</span>` +
    `<span class="dock-tip">废纸篓</span>`;
  trash.addEventListener('click', () => toast('废纸篓是空的'));
  dockEl.append(trash);
  refreshDock();
}

function refreshDock() {
  $$('.dock-item[data-app]').forEach(b => {
    const running = [...state.windows.values()].some(w => w.appId === b.dataset.app && w.state !== 'closing');
    b.classList.toggle('is-running', running);
    b.setAttribute('aria-pressed', running ? 'true' : 'false');
  });
}

function toast(message, iconName = 'check') {
  const node = el('div', { class: 'toast', role: 'status' });
  node.innerHTML = icon(iconName) + `<span>${message}</span>`;
  toastStack.append(node);
  setTimeout(() => {
    node.classList.add('is-out');
    setTimeout(() => node.remove(), 240);
  }, 2600);
}

function focusWindow(id) {
  const w = state.windows.get(id);
  if (!w) return;
  if (w.state === 'minimised') restoreWindow(id);
  state.zTop += 1;
  w.el.style.zIndex = String(state.zTop);
  for (const other of state.windows.values()) {
    other.el.classList.toggle('is-focused', other.id === id);
  }
  state.lastFocus = w.el;
  refreshMenus();
}

function focusedWindow() {
  return [...state.windows.values()].find(w => w.el.classList.contains('is-focused')) || null;
}

function refreshMenus() {
  buildMenubar();
  startClock();
}

function cycleWindows() {
  const list = [...state.windows.values()].filter(w => w.state === 'open');
  if (list.length < 2) return;
  list.sort((a, b) => Number(b.el.style.zIndex) - Number(a.el.style.zIndex));
  focusWindow(list[1].id);
}

function layoutAll() {
  const W = window.innerWidth;
  const H = window.innerHeight;
  for (const w of state.windows.values()) {
    if (w.state === 'closing') continue;
    if (w.el.dataset.max === '1') {
      w.el.style.left = '0px';
      w.el.style.top = '0px';
      w.el.style.width = '100%';
      w.el.style.height = '100%';
      continue;
    }
    const app = appMeta(w.appId);
    const margin = W < 720 ? 10 : 16;
    const maxW = Math.max(300, W - margin * 2);
    const maxH = Math.max(260, H - 128);
    const cw = parseInt(w.el.style.width, 10) || app.w;
    const ch = parseInt(w.el.style.height, 10) || app.h;
    const nw = Math.min(cw, maxW);
    const nh = Math.min(ch, maxH);
    w.el.style.width = nw + 'px';
    w.el.style.height = nh + 'px';
    const cl = parseInt(w.el.style.left, 10);
    const ct = parseInt(w.el.style.top, 10);
    if (cl + nw > W - margin) w.el.style.left = Math.max(margin, W - nw - margin) + 'px';
    if (ct + 56 > H) w.el.style.top = Math.max(32, H - 116) + 'px';
    if (cl < margin) w.el.style.left = margin + 'px';
  }
  updateOverview();
}

function tidyWindows() {
  const list = [...state.windows.values()].filter(w => w.state === 'open');
  const W = window.innerWidth;
  const H = window.innerHeight;
  list.forEach((w, i) => {
    const app = appMeta(w.appId);
    const width = Math.min(app.w, W - 96);
    const height = Math.min(app.h, H - 160);
    const perRow = Math.max(1, Math.floor((W - 96) / (width * 0.42 + 32)));
    const col = i % perRow;
    const row = Math.floor(i / perRow);
    w.el.style.left = Math.round(56 + col * (width * 0.42 + 32)) + 'px';
    w.el.style.top = Math.round(64 + row * 40) + 'px';
    w.el.style.width = width + 'px';
    w.el.style.height = height + 'px';
  });
  toast('桌面已重新排列');
}

function bindGlobalKeys() {
  document.addEventListener('click', () => closeMenu());
  document.addEventListener('keydown', e => {
    const meta = e.metaKey || e.ctrlKey;
    if (e.key === 'Escape') {
      if ($('.spotlight-scrim')) return closeSpotlight();
      if (openMenuId) return closeMenu();
      if (overviewOn) return exitOverview();
    }
    if (meta && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      return openSpotlight();
    }
    if (meta && e.key.toLowerCase() === 'n') {
      e.preventDefault();
      const app = focusedWindow() ? focusedWindow().appId : 'notes';
      return openApp(app, { forceNew: true });
    }
    if (meta && e.key.toLowerCase() === 'w') {
      e.preventDefault();
      return e.altKey ? runAction('closeAll') : closeFocused();
    }
    if (meta && e.key.toLowerCase() === 'm') {
      e.preventDefault();
      return minimiseFocused();
    }
    if (meta && e.key === '`') {
      e.preventDefault();
      return cycleWindows();
    }
    if (e.key === 'F3') {
      e.preventDefault();
      return toggleOverview();
    }
  });
  window.addEventListener('resize', () => {
    if (overviewOn) cameraOverview(null);
    layoutAll();
  });
}

function seedWindows() {
  openApp('files', { silent: true });
  const first = [...state.windows.values()][0];
  if (first) focusWindow(first.id);
  setTimeout(() => setCamera(0, 0, 1, true), 60);
  window.openApp = openApp;
  window.setTheme = setTheme;
  window.toggleTheme = toggleTheme;
  window.toggleOverview = toggleOverview;
  window.tidyWindows = tidyWindows;
}
