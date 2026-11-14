let winSeq = 0;

const winLayer = $('#win-layer');

function openApp(appId, options = {}) {
  const { forceNew = false, silent = false } = options;
  const app = appMeta(appId);
  if (!app) return;
  if (!forceNew) {
    const existing = [...state.windows.values()].find(w => w.appId === appId && w.state !== 'closing');
    if (existing) {
      if (state.overview) {
        exitOverview();
        cameraOverview(null);
      }
      if (existing.state === 'minimised') restoreWindow(existing.id);
      focusWindow(existing.id);
      return;
    }
  }
  const node = createWindow(app);
  winLayer.append(node);
  requestAnimationFrame(() => node.classList.add('is-shown'));
  if (!silent) {
    closeMenu();
    const dockBtn = document.querySelector(`.dock-item[data-app="${appId}"]`);
    if (dockBtn && !reducedMotion() && state.windows.size <= 1) {
      cameraOpen();
    }
  }
  refreshDock();
  updateOverview();
}

function createWindow(app) {
  const id = 'w' + ++winSeq;
  const W = window.innerWidth;
  const H = window.innerHeight;
  const margin = W < 720 ? 10 : 16;
  const width = Math.min(app.w, W - margin * 2);
  const height = Math.min(app.h, H - 140);
  const room = W - width - margin * 2;
  const step = W < 720 ? 0 : 26;
  const offset = (state.cascade % 4) * Math.min(step, Math.max(0, room));
  state.cascade += 1;
  const left = Math.max(margin, Math.round((W - width) / 2) + offset - step);
  const top = Math.max(40, Math.round((H - height) / 2) - 12 + offset * 0.6);

  const node = el('section', {
    class: 'win',
    'data-id': id,
    'data-app': app.id,
    role: 'dialog',
    'aria-label': app.name,
    tabindex: '-1'
  });
  node.style.left = left + 'px';
  node.style.top = top + 'px';
  node.style.width = width + 'px';
  node.style.height = height + 'px';
  node.style.zIndex = String(++state.zTop);

  const titlebar = el('header', { class: 'win-titlebar' });
  titlebar.innerHTML = `
    <div class="traffic">
      <button class="tl" data-tl="close" aria-label="关闭">${icon('x', 'icon-sm')}</button>
      <button class="tl" data-tl="min" aria-label="最小化">${icon('minus', 'icon-sm')}</button>
      <button class="tl" data-tl="max" aria-label="缩放">${icon('maximize', 'icon-sm')}</button>
    </div>
    <div class="win-title">${tile(app.id, 'app-tile')}<span>${app.name}</span></div>
    <div class="win-actions"></div>
  `;

  const body = el('div', { class: 'win-body' });
  const resize = el('div', { class: 'win-resize' });

  node.append(titlebar, body, resize);
  const record = { id, appId: app.id, el: node, body, state: 'open' };
  state.windows.set(id, record);

  titlebar.addEventListener('mousedown', e => {
    if (e.target.closest('button')) return;
    startDrag(e, record);
  });
  titlebar.addEventListener('dblclick', e => {
    if (e.target.closest('button')) return;
    toggleZoom(record);
  });
  node.addEventListener('mousedown', () => focusWindow(id), true);
  node.addEventListener('focusin', () => focusWindow(id));
  resize.addEventListener('mousedown', e => startResize(e, record));

  $('.tl[data-tl="close"]', titlebar).addEventListener('click', () => closeWindow(id));
  $('.tl[data-tl="min"]', titlebar).addEventListener('click', () => minimiseWindow(id));
  $('.tl[data-tl="max"]', titlebar).addEventListener('click', () => toggleZoom(record));

  const mount = {
    files: mountFiles,
    notes: mountNotes,
    terminal: mountTerminal,
    tuner: mountTuner,
    monitor: mountMonitor,
    settings: mountSettings,
    spec: mountSpec
  }[app.id];

  if (mount) mount(body, record, $('.win-actions', titlebar));

  node.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !$('.spotlight-scrim')) closeWindow(id);
  });

  return node;
}

function closeWindow(id) {
  const w = state.windows.get(id);
  if (!w || w.state === 'closing') return;
  w.state = 'closing';
  cancelCamera();
  w.el.classList.remove('is-shown');
  w.el.classList.add('is-closing');
  refreshDock();
  setTimeout(() => {
    w.el.remove();
    state.windows.delete(id);
    refreshDock();
    updateOverview();
    const next = [...state.windows.values()].filter(x => x.state === 'open').pop();
    if (next) focusWindow(next.id);
  }, 200);
}

function closeFocused() {
  const w = focusedWindow();
  if (w) closeWindow(w.id);
}

function minimiseWindow(id) {
  const w = state.windows.get(id);
  if (!w || w.state !== 'open') return;
  const dockBtn = document.querySelector(`.dock-item[data-app="${w.appId}"]`);
  w.state = 'minimised';

  const finish = () => {
    w.el.classList.remove('is-shown');
    w.el.classList.add('is-minimising');
    w.el.setAttribute('aria-hidden', 'true');
    setTimeout(() => {
      w.el.style.display = 'none';
      w.el.classList.remove('is-minimising');
      updateOverview();
    }, reducedMotion() ? 0 : 320);
  };

  if (dockBtn && !reducedMotion()) {
    flyToWidget(w.el, 480, finish);
  } else {
    finish();
  }
  refreshDock();
}

function minimiseFocused() {
  const w = focusedWindow();
  if (w) minimiseWindow(w.id);
}

function restoreWindow(id) {
  const w = state.windows.get(id);
  if (!w) return;
  w.state = 'open';
  w.el.style.display = '';
  w.el.classList.remove('is-minimising');
  requestAnimationFrame(() => {
    w.el.classList.add('is-shown');
    w.el.removeAttribute('aria-hidden');
  });
  cameraOpen();
  focusWindow(id);
  refreshDock();
  updateOverview();
}

function zoomFocused() {
  const w = focusedWindow();
  if (w) toggleZoom(w);
}

function toggleZoom(w) {
  const maxed = w.el.dataset.max === '1';
  if (maxed) {
    w.el.dataset.max = '0';
    const r = w.restoreRect || { left: 80, top: 64, width: 820, height: 560 };
    w.el.style.left = r.left + 'px';
    w.el.style.top = r.top + 'px';
    w.el.style.width = r.width + 'px';
    w.el.style.height = r.height + 'px';
  } else {
    w.restoreRect = {
      left: parseInt(w.el.style.left, 10),
      top: parseInt(w.el.style.top, 10),
      width: parseInt(w.el.style.width, 10),
      height: parseInt(w.el.style.height, 10)
    };
    w.el.dataset.max = '1';
    w.el.style.left = '0px';
    w.el.style.top = '0px';
    w.el.style.width = '100%';
    w.el.style.height = '100%';
  }
  updateOverview();
}

function startDrag(e, w) {
  if (w.el.dataset.max === '1') return;
  if (reducedMotion() === false && state.overview) return;
  e.preventDefault();
  const sx = e.clientX;
  const sy = e.clientY;
  const l0 = parseInt(w.el.style.left, 10);
  const t0 = parseInt(w.el.style.top, 10);
  const move = ev => {
    const dx = ev.clientX - sx;
    const dy = ev.clientY - sy;
    w.el.style.left = clamp2(l0 + dx, -w.el.offsetWidth + 120, window.innerWidth - 120) + 'px';
    w.el.style.top = clamp2(t0 + dy, 28, window.innerHeight - 80) + 'px';
  };
  const up = () => {
    document.removeEventListener('mousemove', move);
    document.removeEventListener('mouseup', up);
    document.body.style.userSelect = '';
  };
  document.body.style.userSelect = 'none';
  document.addEventListener('mousemove', move);
  document.addEventListener('mouseup', up);
}

function clamp2(v, lo, hi) {
  return Math.min(hi, Math.max(lo, v));
}

function startResize(e, w) {
  e.preventDefault();
  e.stopPropagation();
  const sx = e.clientX;
  const sy = e.clientY;
  const w0 = w.el.offsetWidth;
  const h0 = w.el.offsetHeight;
  const move = ev => {
    const nw = Math.max(420, w0 + ev.clientX - sx);
    const nh = Math.max(320, h0 + ev.clientY - sy);
    w.el.style.width = Math.min(nw, window.innerWidth - parseInt(w.el.style.left, 10)) + 'px';
    w.el.style.height = Math.min(nh, window.innerHeight - parseInt(w.el.style.top, 10) - 8) + 'px';
  };
  const up = () => {
    document.removeEventListener('mousemove', move);
    document.removeEventListener('mouseup', up);
    document.body.style.userSelect = '';
    updateOverview();
  };
  document.body.style.userSelect = 'none';
  document.addEventListener('mousemove', move);
  document.addEventListener('mouseup', up);
}

function setTitle(w, text, meta) {
  const t = $('.win-title span:last-child', w.el);
  if (t) t.textContent = text;
  if (meta !== undefined) {
    let sub = $('.win-title-sub', w.el);
    if (!sub) {
      sub = el('span', { class: 'win-title-sub' });
      $('.win-title', w.el).append(sub);
    }
    sub.textContent = meta;
  }
}
