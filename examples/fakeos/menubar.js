const menubarEl = $('#menubar');
const menuLeft = $('#mb-left');
const menuRight = $('#mb-right');
let clockEl = $('#mb-clock');
let openMenuId = null;

function menuData() {
  const win = focusedWindow();
  const isAbout = win && win.appId === 'spec';
  return {
    logo: {
      align: 'left',
      items: [
        { label: `关于 Obsidian OS`, action: 'about' },
        { sep: true },
        { label: '系统设置…', action: 'open:settings' },
        { label: '系统监视器', action: 'open:monitor' },
        { sep: true },
        { label: '外观：浅色', action: 'theme:light', check: state.theme === 'light' },
        { label: '外观：深色', action: 'theme:dark', check: state.theme === 'dark' },
        { sep: true },
        { label: '重新排列桌面', action: 'tidy' },
        { label: '关闭全部窗口', action: 'closeAll', kbd: '⌥⌘W' },
        { sep: true },
        { label: '重新加载桌面', action: 'reload', kbd: '⌘R' }
      ]
    },
    file: {
      align: 'left',
      items: [
        { label: '新建窗口', action: 'newWindow', kbd: '⌘N', disabled: !win },
        { label: '新建标签页', action: 'noop', kbd: '⌘T', disabled: true },
        { sep: true },
        { label: '关闭窗口', action: 'close', kbd: '⌘W', disabled: !win },
        { label: '全部关闭', action: 'closeAll', kbd: '⌥⌘W', disabled: !win },
        { sep: true },
        { label: '缩放到最大', action: 'zoom', kbd: '⌃⌘F', disabled: !win },
        { sep: true },
        { label: '打印…', action: 'noop', kbd: '⌘P', disabled: true }
      ]
    },
    edit: {
      align: 'left',
      items: [
        { label: '撤销', action: 'noop', kbd: '⌘Z', disabled: !win },
        { label: '重做', action: 'noop', kbd: '⇧⌘Z', disabled: !win },
        { sep: true },
        { label: '剪切', action: 'noop', kbd: '⌘X', disabled: !win },
        { label: '拷贝', action: 'noop', kbd: '⌘C', disabled: !win },
        { label: '粘贴', action: 'noop', kbd: '⌘V', disabled: !win },
        { label: '全选', action: 'noop', kbd: '⌘A', disabled: !win }
      ]
    },
    view: {
      align: 'left',
      items: [
        { label: '显示调度中心', action: 'overview', kbd: 'F3' },
        { sep: true },
        { label: '进入全屏', action: 'zoom', kbd: '⌃⌘F', disabled: !win },
        { label: '显示工具栏', action: 'noop', disabled: true }
      ]
    },
    window: {
      align: 'left',
      items: [
        { label: '最小化', action: 'min', kbd: '⌘M', disabled: !win },
        { label: '缩放', action: 'zoom', kbd: '⌃⌘F', disabled: !win },
        { sep: true },
        { label: '移到下一窗口', action: 'cycle', kbd: '⌘`', disabled: state.windows.size < 2 },
        { sep: true },
        { label: win ? `正在使用：${appMeta(win.appId).name}` : '没有活动窗口', action: 'noop', disabled: true }
      ]
    },
    help: {
      align: 'left',
      items: [
        { label: 'Obsidian OS 使用说明', action: 'open:spec' },
        { label: '搜索命令', action: 'spotlight', kbd: '⌘K' },
        { sep: true },
        { label: '键盘快捷键', action: 'open:spec' }
      ]
    }
  };
}

function buildMenubar() {
  const marks = [
    ['logo', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.4l8.4 4.8v9.6L12 21.6 3.6 16.8V7.2z"/></svg>', 'Obsidian OS'],
    ['file', '文件', null],
    ['edit', '编辑', null],
    ['view', '显示', null],
    ['window', '窗口', null],
    ['help', '帮助', null]
  ];
  menuLeft.innerHTML = '';
  for (const [id, label, title] of marks) {
    const btn = el('button', {
      class: 'mb-item' + (id === 'logo' ? ' mb-logo' : ''),
      'data-menu': id,
      'aria-haspopup': 'true',
      'aria-expanded': 'false',
      title: title || ''
    });
    btn.innerHTML = id === 'logo' ? label : label;
    btn.addEventListener('click', e => {
      e.stopPropagation();
      toggleMenu(id, btn);
    });
    btn.addEventListener('mouseenter', () => {
      if (openMenuId && openMenuId !== id) openMenu(id, btn);
    });
    menuLeft.append(btn);
  }

  menuRight.innerHTML = '';
  const status = el('div', { class: 'mb-status' });
  status.innerHTML = `${icon('wifi', 'icon')}<span>100%</span>${icon('battery', 'icon')}`;
  status.title = '演示读数，非真实电量';

  const themeBtn = el('button', {
    class: 'mb-item',
    'aria-label': '切换外观',
    title: '切换浅色 / 深色'
  });
  themeBtn.innerHTML = state.theme === 'light' ? icon('moon', 'icon-sm') : icon('sun', 'icon-sm');
  themeBtn.addEventListener('click', toggleTheme);

  clockEl = document.createElement('button');
  clockEl.className = 'mb-item mb-clock';
  clockEl.setAttribute('aria-label', '时钟');
  clockEl.addEventListener('click', openSpotlight);

  menuRight.append(status, themeBtn, clockEl);
}

function toggleMenu(id, anchor) {
  if (openMenuId === id) return closeMenu();
  openMenu(id, anchor);
}

function openMenu(id, anchor) {
  closeMenu();
  openMenuId = id;
  anchor.classList.add('is-open');
  anchor.setAttribute('aria-expanded', 'true');

  const data = menuData()[id];
  const panel = el('div', { class: 'menu-panel', role: 'menu' });
  const r = anchor.getBoundingClientRect();
  panel.style.left = Math.round(Math.min(r.left, window.innerWidth - 260)) + 'px';
  panel.style.top = 'var(--menubar-height)';

  for (const item of data.items) {
    if (item.sep) {
      panel.append(el('div', { class: 'menu-sep' }));
      continue;
    }
    const row = el('button', {
      class: 'menu-row',
      role: 'menuitem',
      disabled: item.disabled ? '' : null
    });
    row.innerHTML =
      (item.check !== undefined ? `<span class="check">${item.check ? icon('check', 'icon-sm') : ''}</span>` : '') +
      `<span>${item.label}</span>` +
      (item.kbd ? `<span class="kbd">${item.kbd}</span>` : '');
    row.addEventListener('click', () => {
      closeMenu();
      runAction(item.action);
    });
    panel.append(row);
  }

  document.body.append(panel);
  const first = panel.querySelector('.menu-row:not([disabled])');
  if (first) first.focus({ preventScroll: true });
  panel.addEventListener('keydown', e => {
    const rows = $$('.menu-row:not([disabled])', panel);
    const i = rows.indexOf(document.activeElement);
    if (e.key === 'Escape') {
      closeMenu();
      anchor.focus();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      rows[(i + 1) % rows.length].focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      rows[(i - 1 + rows.length) % rows.length].focus();
    }
  });
}

function closeMenu() {
  if (!openMenuId) return;
  $$('.menu-panel').forEach(p => p.remove());
  $$('.mb-item').forEach(b => {
    b.classList.remove('is-open');
    b.setAttribute('aria-expanded', 'false');
  });
  openMenuId = null;
}

function runAction(action) {
  if (!action) return;
  if (action.startsWith('open:')) return openApp(action.slice(5));
  if (action.startsWith('theme:')) return setTheme(action.slice(6));
  switch (action) {
    case 'about':
      return openApp('spec');
    case 'close':
      return closeFocused();
    case 'closeAll':
      return [...state.windows.keys()].forEach(id => closeWindow(id));
    case 'min':
      return minimiseFocused();
    case 'zoom':
      return zoomFocused();
    case 'overview':
      return toggleOverview();
    case 'tidy':
      return tidyWindows();
    case 'reload':
      return location.reload();
    case 'spotlight':
      return openSpotlight();
    case 'cycle':
      return cycleWindows();
    case 'newWindow':
      if (focusedWindow()) openApp(focusedWindow().appId, { forceNew: true });
      return;
    default:
      return;
  }
}

function startClock() {
  const tick = () => {
    const d = new Date();
    const wd = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][d.getDay()];
    const pad = n => String(n).padStart(2, '0');
    clockEl.textContent = `${wd} ${d.getMonth() + 1}月${d.getDate()}日 ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  };
  tick();
  setInterval(tick, 1000 * 20);
}

function toggleTheme() {
  setTheme(state.theme === 'light' ? 'dark' : 'light');
}

function setTheme(next) {
  state.theme = next;
  document.documentElement.dataset.theme = next;
  $('.wall-art').innerHTML = next === 'dark' ? WALLPAPER_DARK : WALLPAPER;
  buildMenubar();
  startClock();
  toast(next === 'dark' ? '已切换到深色外观' : '已切换到浅色外观');
  layoutAll();
}
