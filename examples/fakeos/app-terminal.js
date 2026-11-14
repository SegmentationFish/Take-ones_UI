const TERM_BANNER = [
  { text: 'Obsidian OS 1.0.0  (demo shell)', cls: 'term-accent' },
  { text: '输入 help 查看可用命令 · ⌘K 打开聚焦搜索', cls: 'term-dim' },
  { text: '' }
];

function mountTerminal(body, win, actions) {
  body.innerHTML = '';
  const pane = el('div', { class: 'term-pane' });
  pane.innerHTML = `
    <div class="term-out" role="log" aria-live="polite" aria-label="终端输出"></div>
    <div class="term-input-row">
      <span class="term-prompt">obsidian ~ %</span>
      <input class="term-input" type="text" aria-label="命令" autocomplete="off" spellcheck="false">
    </div>
  `;
  body.append(pane);

  const out = $('.term-out', pane);
  const input = $('.term-input', pane);
  const history = [];
  let hIndex = 0;

  const write = (text = '', cls = '') => {
    const line = el('div', { class: 'term-line ' + cls });
    line.textContent = text;
    out.append(line);
    out.scrollTop = out.scrollHeight;
  };

  for (const l of TERM_BANNER) write(l.text, l.cls);

  const CMDS = {
    help() {
      write('可用命令', 'term-accent');
      write('  help            显示这份列表');
      write('  about           系统信息');
      write('  apps            已安装的应用');
      write('  open <app>      打开应用（files notes terminal tuner monitor settings）');
      write('  theme <a>       外观：dark / light');
      write('  overview        显示 / 隐藏调度中心');
      write('  tidy            重新排列窗口');
      write('  close <n|all>   关闭窗口');
      write('  date            当前时间');
      write('  echo <text>     回显');
      write('  clear           清屏');
      write('');
    },
    about() {
      write('Obsidian OS 1.0.0 · Web FakeOS', 'term-accent');
      write('渲染：HTML + CSS，单一相机 transform');
      write('主题：' + (state.theme === 'dark' ? '深色' : '浅色') + '   窗口：' + state.windows.size);
      write('方向：Precision Tech · impact 2', 'term-dim');
      write('');
    },
    apps() {
      APPS.forEach(a => write('  ' + a.id.padEnd(12) + a.name + '  ' + a.en, ''));
      write('');
    },
    open(arg) {
      if (!arg) return write('用法：open <app>', 'term-warn');
      const app = APPS.find(a => a.id === arg || a.en.toLowerCase() === arg.toLowerCase());
      if (!app) return write(`没有这个应用：${arg}`, 'term-err');
      openApp(app.id);
      write(`正在打开 ${app.name}…`, 'term-ok');
    },
    theme(arg) {
      if (arg !== 'dark' && arg !== 'light') return write('用法：theme dark|light', 'term-warn');
      setTheme(arg);
      write('外观已切换为 ' + (arg === 'dark' ? '深色' : '浅色'), 'term-ok');
    },
    overview() {
      toggleOverview();
      write(overviewOn ? '调度中心已显示' : '调度中心已隐藏', 'term-ok');
    },
    tidy() {
      tidyWindows();
      write('窗口已重新排列', 'term-ok');
    },
    close(arg) {
      if (arg === 'all') {
        runAction('closeAll');
        return;
      }
      const n = parseInt(arg, 10);
      const list = [...state.windows.values()].filter(w => w.state === 'open');
      const target = Number.isFinite(n) ? list[n - 1] : focusedWindow();
      if (!target) return write('没有可关闭的窗口', 'term-warn');
      closeWindow(target.id);
      write('已关闭 ' + appMeta(target.appId).name, 'term-ok');
    },
    date() {
      write(new Date().toString(), '');
      write('');
    },
    echo(arg) {
      write(arg || '');
    },
    clear() {
      out.innerHTML = '';
    }
  };

  const exec = raw => {
    const line = raw.trim();
    if (!line) return;
    write('obsidian ~ % ' + line, 'term-dim');
    history.push(line);
    hIndex = history.length;
    const [cmd, ...rest] = line.split(/\s+/);
    const fn = CMDS[cmd];
    if (!fn) {
      write(`command not found: ${cmd}`, 'term-err');
      write('输入 help 查看可用命令', 'term-dim');
    } else {
      fn(rest.join(' ').trim());
    }
  };

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      exec(input.value);
      input.value = '';
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!history.length) return;
      hIndex = Math.max(0, hIndex - 1);
      input.value = history[hIndex] || '';
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      hIndex = Math.min(history.length, hIndex + 1);
      input.value = history[hIndex] || '';
    } else if (e.key === 'l' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      out.innerHTML = '';
    }
  });

  pane.addEventListener('click', () => input.focus());
  requestAnimationFrame(() => input.focus());

  actions.innerHTML = `<button class="icon-btn" data-act="clear" aria-label="清屏" title="清屏">${icon('trash', 'icon-sm')}</button>`;
  $('[data-act="clear"]', actions).addEventListener('click', () => {
    out.innerHTML = '';
    input.focus();
  });
}
