const FS = {
  root: [
    { name: '设计稿', kind: 'folder', size: '—', modified: '今天 09:12' },
    { name: '参考资料', kind: 'folder', size: '—', modified: '昨天 21:40' },
    { name: 'DESIGN.md', kind: 'doc', size: '8 KB', modified: '今天 22:58' },
    { name: 'tokens.css', kind: 'code', size: '3.4 KB', modified: '今天 22:41' },
    { name: 'tokens.json', kind: 'code', size: '5.1 KB', modified: '今天 21:16' },
    { name: 'wall-1440.svg', kind: 'image', size: '12 KB', modified: '11月12日' },
    { name: 'wall-2880.svg', kind: 'image', size: '18 KB', modified: '11月12日' },
    { name: 'app-tiles.svg', kind: 'image', size: '6 KB', modified: '11月10日' },
    { name: 'notes-today.md', kind: 'doc', size: '1.2 KB', modified: '今天 08:03' },
    { name: 'changelog.md', kind: 'doc', size: '2.7 KB', modified: '11月09日' }
  ]
};

const FILE_ICON = { folder: 'folder', doc: 'doc', code: 'code', image: 'image' };

function mountFiles(body, win, actions) {
  body.classList.add('is-pane-body');
  body.innerHTML = '';
  const pane = el('div', { class: 'files-pane' });

  const toolbar = el('div', { class: 'files-toolbar' });
  toolbar.innerHTML = `
    <div class="crumbs"><button aria-current="true">文稿</button></div>
    <div style="margin-left:auto;display:flex;gap:8px">
      <button class="btn btn-ghost" data-act="grid">${icon('grid')}<span>图标</span></button>
      <button class="btn" data-act="new">${icon('plus')}<span>新建文件夹</span></button>
    </div>
  `;

  const grid = el('div', { class: 'files-grid', role: 'listbox', 'aria-label': '文稿列表', tabindex: '0' });
  const status = el('div', { class: 'files-status' });

  let selected = -1;

  const render = () => {
    grid.innerHTML = '';
    FS.root.forEach((f, i) => {
      const item = el('button', {
        class: 'file',
        type: 'button',
        role: 'option',
        'data-kind': f.kind,
        'aria-selected': i === selected ? 'true' : 'false'
      });
      item.innerHTML = `
        <span class="file-thumb">${icon(FILE_ICON[f.kind])}</span>
        <span class="file-name">${f.name}</span>
        <span class="file-meta">${f.size}</span>
      `;
      item.addEventListener('click', () => {
        selected = i;
        render();
        setPreview(f);
      });
      item.addEventListener('dblclick', () => openItem(f));
      grid.append(item);
    });
    status.innerHTML = `<span>${FS.root.length} 个项目</span><span class="mono">${selected >= 0 ? FS.root[selected].modified : '今日 22:58'}</span>`;
  };

  const setPreview = f => {
    const aside = $('.preview-sheet .preview-meta', body);
    if (aside) {
      aside.innerHTML = `
        <div class="row-label">${f.name}</div>
        <div class="row-desc">${kindLabel(f.kind)} · ${f.size}</div>
        <div class="row-desc mono" style="margin-top:8px">修改于 ${f.modified}</div>
      `;
      const art = $('.preview-art', body);
      if (art) art.innerHTML = previewArt(f);
    }
  };

  const openItem = f => {
    if (f.kind === 'folder') {
      toast(`“${f.name}” 是演示文件夹`);
    } else if (f.kind === 'doc') {
      openApp('notes');
    } else if (f.kind === 'code') {
      openApp('terminal');
      setTimeout(() => {
        const t = [...state.windows.values()].find(w => w.appId === 'terminal');
        if (t) t.body.querySelector('.term-input')?.focus();
      }, 240);
    } else {
      toast(`已打开 “${f.name}”`);
    }
  };

  $('[data-act="new"]', toolbar).addEventListener('click', () => {
    FS.root.unshift({ name: '未命名文件夹', kind: 'folder', size: '—', modified: '刚刚' });
    selected = 0;
    render();
    toast('已新建文件夹');
  });

  grid.addEventListener('keydown', e => {
    const cols = Math.max(1, Math.round(grid.clientWidth / 108));
    if (e.key === 'ArrowRight') selected = clamp(selected + 1, 0, FS.root.length - 1);
    else if (e.key === 'ArrowLeft') selected = clamp(selected - 1, 0, FS.root.length - 1);
    else if (e.key === 'ArrowDown') selected = clamp(selected + cols, 0, FS.root.length - 1);
    else if (e.key === 'ArrowUp') selected = clamp(selected - cols, 0, FS.root.length - 1);
    else if (e.key === 'Enter' && selected >= 0) return openItem(FS.root[selected]);
    else return;
    e.preventDefault();
    setPreview(FS.root[selected]);
    render();
  });

  status.innerHTML = `<span>${FS.root.length} 个项目</span><span class="mono">今日 22:58</span>`;
  pane.append(toolbar, grid, status);
  body.append(pane);

  actions.innerHTML = `
    <button class="icon-btn" data-act="sort" aria-label="排序" title="按名称排序">${icon('layers', 'icon-sm')}</button>
  `;
  $('[data-act="sort"]', actions).addEventListener('click', () => {
    FS.root.sort((a, b) => a.name.localeCompare(b.name, 'zh'));
    selected = -1;
    render();
    toast('已按名称排序');
  });

  render();
  setPreview(FS.root[2]);
  win.onThemeChange = () => setPreview(FS.root[Math.max(0, selected)]);
}

function kindLabel(kind) {
  return { folder: '文件夹', doc: '文档', code: '源代码', image: '图像' }[kind] || '项目';
}

function previewArt(f) {
  if (f.kind === 'image') {
    return `<svg viewBox="0 0 400 300" aria-hidden="true">
      <defs><linearGradient id="pv" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#eef1f7"/><stop offset="1" stop-color="#d4dae6"/>
      </linearGradient></defs>
      <rect width="400" height="300" fill="url(#pv)"/>
      <g fill="none" stroke="#9aa4b6" stroke-width="1" opacity="0.7">
        <circle cx="300" cy="210" r="70"/><circle cx="300" cy="210" r="96"/>
      </g>
      <path d="M40 70h140M40 70v90M40 160h110" stroke="#9aa4b6" stroke-width="1" fill="none" opacity="0.8"/>
      <circle cx="300" cy="210" r="3" fill="#fff" stroke="#8894a8" stroke-width="1.2"/>
    </svg>`;
  }
  if (f.kind === 'code') {
    return `<svg viewBox="0 0 400 300" aria-hidden="true">
      <rect width="400" height="300" fill="#0d0e11"/>
      <g font-family="ui-monospace, monospace" font-size="9">
        <text x="18" y="34" fill="#7fb3ff">:root {</text>
        <text x="34" y="52" fill="#8b909a">--canvas:</text><text x="106" y="52" fill="#6fd39b">#fbfbfd</text><text x="160" y="52" fill="#8b909a">;</text>
        <text x="34" y="70" fill="#8b909a">--text:</text><text x="106" y="70" fill="#6fd39b">#16181d</text><text x="160" y="70" fill="#8b909a">;</text>
        <text x="34" y="88" fill="#8b909a">--accent:</text><text x="106" y="88" fill="#6fd39b">#0068d1</text><text x="160" y="88" fill="#8b909a">;</text>
        <text x="34" y="106" fill="#8b909a">--radius:</text><text x="106" y="106" fill="#e0b25c">8px</text><text x="136" y="106" fill="#8b909a">;</text>
        <text x="18" y="124" fill="#7fb3ff">}</text>
      </g>
    </svg>`;
  }
  return `<svg viewBox="0 0 400 300" aria-hidden="true">
    <rect width="400" height="300" fill="#f7f7f9"/>
    <g stroke="#d8dae0" stroke-width="1">
      <line x1="40" y1="40" x2="360" y2="40"/><line x1="40" y1="260" x2="360" y2="260"/>
    </g>
    <circle cx="40" cy="40" r="2.4" fill="#9aa4b6"/><circle cx="360" cy="40" r="2.4" fill="#9aa4b6"/>
    <text x="40" y="150" font-family="Georgia, serif" font-size="34" fill="#3b3f47">Obsidian OS</text>
    <text x="40" y="178" font-family="ui-monospace, monospace" font-size="10" fill="#8b909a">DESIGN CONTRACT · v1</text>
  </svg>`;
}

function mountNotes(body, win, actions) {
  body.innerHTML = '';
  const pane = el('div', { class: 'notes-pane' });

  const notes = [
    { id: 1, title: '一台相机的桌面', body: '打开、调度中心、关闭、最小化——四个动作共用一条 transform 链。\n\n用户永远看不到切镜。窗口在「世界坐标」里躺着，动的是相机。\n\n这就是这个桌面唯一的 signature moment。', meta: '今天 22:58' },
    { id: 2, title: '精度来自哪里', body: '发丝线、4px 节拍、等宽元数据、一个电光蓝。\n\n不是发光，是对齐。\n\n发丝线 1px，边距 24px，行高 1.6。', meta: '今天 21:04' },
    { id: 3, title: '玻璃只用三次', body: '菜单栏、Dock、聚焦搜索。\n\n每一处背后都有真实的东西可透。数据密集的窗口一律实心。', meta: '昨天 23:31' },
    { id: 4, title: '留白是内容', body: '窗口之间留 32px，Dock 上方留 96px 才放 Toast。\n\n空气不是没填满，是刻意的。', meta: '11月11日' }
  ];
  let activeId = notes[0].id;

  pane.innerHTML = `
    <div class="notes-list">
      <div class="notes-list-head">
        <input class="input caret-color" type="search" placeholder="搜索备忘录" aria-label="搜索备忘录">
      </div>
      <div class="notes-rows" role="listbox" aria-label="备忘录列表"></div>
    </div>
    <div class="notes-editor">
      <div class="notes-editor-bar">
        <span class="mono" data-meta></span>
        <div style="margin-left:auto;display:flex;gap:6px">
          <button class="btn btn-ghost" data-act="delete">${icon('trash')}<span>删除</span></button>
        </div>
      </div>
      <textarea class="notes-text caret-color" spellcheck="false" aria-label="备忘录正文"></textarea>
    </div>
  `;

  const rowsEl = $('.notes-rows', pane);
  const textEl = $('.notes-text', pane);
  const metaEl = $('[data-meta]', pane);

  const renderList = (filter = '') => {
    rowsEl.innerHTML = '';
    notes
      .filter(n => n.title.includes(filter) || n.body.includes(filter))
      .forEach(n => {
        const row = el('button', {
          class: 'note-row',
          type: 'button',
          role: 'option',
          'aria-current': n.id === activeId ? 'true' : 'false'
        });
        row.innerHTML = `<div class="note-row-title">${n.title}</div><div class="note-row-meta">${n.meta}</div>`;
        row.addEventListener('click', () => select(n.id));
        rowsEl.append(row);
      });
  };

  const select = id => {
    const n = notes.find(x => x.id === id);
    if (!n) return;
    activeId = id;
    textEl.value = n.body;
    textEl.setSelectionRange(0, 0);
    textEl.scrollTop = 0;
    metaEl.textContent = n.meta;
    setTitle(win, '备忘录', n.title);
    renderList($('.notes-list-head input', pane).value);
  };

  textEl.addEventListener('input', () => {
    const n = notes.find(x => x.id === activeId);
    if (!n) return;
    n.body = textEl.value;
    n.title = textEl.value.split('\n')[0].slice(0, 18) || '未命名';
    n.meta = '刚刚';
    renderList($('.notes-list-head input', pane).value);
    metaEl.textContent = '刚刚';
  });

  $('.notes-list-head input', pane).addEventListener('input', e => renderList(e.target.value));

  $('[data-act="delete"]', pane).addEventListener('click', () => {
    const i = notes.findIndex(n => n.id === activeId);
    if (i < 0) return;
    notes.splice(i, 1);
    if (!notes.length) {
      textEl.value = '';
      textEl.placeholder = '这里没有备忘录了。按 ⌘N 新建一条。';
      metaEl.textContent = '—';
      renderList('');
      toast('备忘录已删除');
      return;
    }
    select(notes[Math.min(i, notes.length - 1)].id);
    toast('备忘录已删除');
  });

  body.append(pane);
  renderList();
  select(activeId);
  actions.innerHTML = `<button class="icon-btn" data-act="new-note" aria-label="新建备忘录" title="新建备忘录">${icon('plus', 'icon-sm')}</button>`;
  $('[data-act="new-note"]', actions).addEventListener('click', () => {
    notes.unshift({ id: Date.now(), title: '未命名', body: '', meta: '刚刚' });
    select(notes[0].id);
    textEl.focus();
  });
}
