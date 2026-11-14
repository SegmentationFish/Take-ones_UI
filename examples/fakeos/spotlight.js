let spotlightEl = null;
let spotIndex = 0;
let spotResults = [];

const COMMANDS = [
  { kind: 'app', id: 'files', name: '文件', meta: '应用', keys: 'files 文件 文稿' },
  { kind: 'app', id: 'notes', name: '备忘录', meta: '应用', keys: 'notes 备忘录 笔记' },
  { kind: 'app', id: 'terminal', name: '终端', meta: '应用', keys: 'terminal 终端 shell 命令行' },
  { kind: 'app', id: 'tuner', name: '调音器', meta: '应用', keys: 'tuner 调音器 音准' },
  { kind: 'app', id: 'monitor', name: '系统监视器', meta: '应用', keys: 'monitor 监视器 性能' },
  { kind: 'app', id: 'settings', name: '设置', meta: '应用', keys: 'settings 设置 偏好' },
  { kind: 'app', id: 'spec', name: '关于本机', meta: '应用', keys: 'about 关于 规格 本机' },
  { kind: 'cmd', id: 'theme', name: '切换浅色 / 深色外观', meta: '外观', keys: 'dark light theme 主题 深色 浅色' },
  { kind: 'cmd', id: 'overview', name: '显示调度中心', meta: '窗口', keys: 'mission control 调度 概览' },
  { kind: 'cmd', id: 'tidy', name: '重新排列窗口', meta: '窗口', keys: 'tidy 排列' },
  { kind: 'cmd', id: 'closeAll', name: '关闭全部窗口', meta: '窗口', keys: 'close 关闭 全部' },
  { kind: 'cmd', id: 'doc', name: '打开设计规范 DESIGN.md', meta: '文档', keys: 'design 规范 文档' }
];

function openSpotlight() {
  if (spotlightEl) return;
  closeMenu();
  const scrim = el('div', { class: 'spotlight-scrim' });
  const box = el('div', {
    class: 'spotlight',
    role: 'dialog',
    'aria-modal': 'true',
    'aria-label': '搜索'
  });
  box.innerHTML = `
    <div class="spot-input-row">
      ${icon('search', 'icon')}
      <input class="spot-input caret-color" type="text" placeholder="搜索应用、命令与文档" aria-label="搜索" autocomplete="off" spellcheck="false">
      <span class="spot-esc">ESC</span>
    </div>
    <div class="spot-results" role="listbox" aria-label="结果"></div>
    <div class="spot-foot">
      <span><span class="kbd">↑</span><span class="kbd">↓</span>移动</span>
      <span><span class="kbd">↵</span>打开</span>
      <span><span class="kbd">ESC</span>关闭</span>
    </div>
  `;
  scrim.append(box);
  document.body.append(scrim);
  spotlightEl = scrim;

  const input = $('.spot-input', box);
  input.addEventListener('input', () => renderSpotResults(input.value));
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      moveSpot(1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      moveSpot(-1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      activateSpot();
    }
  });
  scrim.addEventListener('mousedown', e => {
    if (e.target === scrim) closeSpotlight();
  });
  renderSpotResults('');
  input.focus();
}

function fuzzy(haystack, needle) {
  const h = haystack.toLowerCase();
  const n = needle.toLowerCase();
  if (!n) return true;
  if (h.includes(n)) return true;
  let i = 0;
  for (const ch of h) {
    if (ch === n[i]) i += 1;
    if (i === n.length) return true;
  }
  return false;
}

function renderSpotResults(query) {
  const listEl = $('.spot-results', spotlightEl);
  const q = query.trim();
  spotResults = COMMANDS.filter(c => fuzzy(c.name + ' ' + c.keys, q));
  spotIndex = 0;
  if (!spotResults.length) {
    listEl.innerHTML = `<div class="spot-empty"><strong>没有匹配 “${escapeHtml(q)}”</strong>试试 “文件”、“外观” 或 “调度”。</div>`;
  } else {
    listEl.innerHTML = '';
    spotResults.forEach((c, i) => {
      const row = el('button', {
        class: 'spot-row',
        role: 'option',
        'aria-selected': i === spotIndex ? 'true' : 'false'
      });
      const lead =
        c.kind === 'app'
          ? tile(c.id, 'app-tile')
          : `<span class="app-tile" data-style="border" style="--app-tile-bg:var(--surface-2);--app-tile-ink:var(--text-muted)">${icon('chevron')}</span>`;
      row.innerHTML = lead + `<span>${c.name}</span><span class="spot-meta">${c.meta}</span>`;
      row.addEventListener('mousemove', () => {
        spotIndex = i;
        paintSpotSelection();
      });
      row.addEventListener('click', () => {
        spotIndex = i;
        activateSpot();
      });
      listEl.append(row);
    });
  }
  paintSpotSelection();
}

function paintSpotSelection() {
  $$('.spot-row', spotlightEl).forEach((r, i) => {
    r.setAttribute('aria-selected', i === spotIndex ? 'true' : 'false');
    if (i === spotIndex) r.scrollIntoView({ block: 'nearest' });
  });
}

function moveSpot(dir) {
  if (!spotResults.length) return;
  spotIndex = (spotIndex + dir + spotResults.length) % spotResults.length;
  paintSpotSelection();
}

function activateSpot() {
  const item = spotResults[spotIndex];
  closeSpotlight();
  if (!item) return;
  if (item.kind === 'app') return openApp(item.id);
  switch (item.id) {
    case 'theme':
      return toggleTheme();
    case 'overview':
      return toggleOverview();
    case 'tidy':
      return tidyWindows();
    case 'closeAll':
      return runAction('closeAll');
    case 'doc':
      return toast('DESIGN.md 在仓库根目录下');
    default:
      return;
  }
}

function closeSpotlight() {
  if (!spotlightEl) return;
  spotlightEl.remove();
  spotlightEl = null;
  spotIndex = 0;
  spotResults = [];
}

function escapeHtml(s) {
  return String(s).replace(
    /[&<>"']/g,
    ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])
  );
}
