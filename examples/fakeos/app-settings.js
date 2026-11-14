const SETTINGS_PANES = [
  { id: 'appearance', name: '外观', icon: 'sun' },
  { id: 'dock', name: '桌面与程序坞', icon: 'grid' },
  { id: 'keys', name: '键盘', icon: 'key' },
  { id: 'notify', name: '通知', icon: 'bell' },
  { id: 'about', name: '关于', icon: 'info' }
];

function mountSettings(body, win, actions) {
  body.innerHTML = '';
  const pane = el('div', { class: 'win-pane' });
  pane.innerHTML = `
    <aside class="pane-side">
      <div class="pane-side-title">设置</div>
      <nav class="pane-nav" aria-label="设置分类"></nav>
    </aside>
    <div class="pane-main" role="region" aria-label="设置内容"></div>
  `;
  body.append(pane);

  const nav = $('.pane-nav', pane);
  const main = $('.pane-main', pane);
  let current = 'appearance';

  const navItem = (item, i) => {
    const b = el('button', {
      class: 'pane-nav-item',
      type: 'button',
      'aria-current': item.id === current ? 'true' : 'false'
    });
    b.innerHTML = icon(item.icon) + `<span>${item.name}</span>`;
    b.addEventListener('click', () => {
      current = item.id;
      paintNav();
      renderPane();
    });
    return b;
  };

  const paintNav = () => {
    nav.innerHTML = '';
    SETTINGS_PANES.forEach(item => nav.append(navItem(item)));
  };

  const renderPane = () => {
    main.innerHTML = '';
    if (current === 'appearance') {
      main.innerHTML = `
        <div class="pane-head"><div><h2 class="pane-title">外观</h2><p class="pane-desc">跟随使用场景选择，而不是按品类默认。</p></div></div>
        <div class="settings-section">
          <h3 class="settings-title">主题</h3>
          <p class="settings-sub">深色模式不是反色：画布更深、文字更暖，强调色提亮。</p>
          <div class="seg" role="group" aria-label="主题">
            <button data-theme="light" aria-pressed="${state.theme === 'light'}">浅色</button>
            <button data-theme="dark" aria-pressed="${state.theme === 'dark'}">深色</button>
          </div>
        </div>
        <div class="settings-section">
          <div class="row"><div><div class="row-label">减少动态效果</div><div class="row-desc">关闭相机位移与缩放，改为瞬间切换</div></div>
            <div class="row-value"><button class="switch" role="switch" aria-checked="${reducedMotion()}" data-sw="motion"></button></div>
          </div>
          <div class="row"><div><div class="row-label">强调色</div><div class="row-desc">整套界面只有一个强调色</div></div>
            <div class="row-value"><span class="mono" style="font-size:12px">#0068D1</span><span style="width:16px;height:16px;border-radius:4px;background:var(--accent);display:inline-block"></span></div>
          </div>
        </div>
      `;
      $$('[data-theme]', main).forEach(b => b.addEventListener('click', () => setTheme(b.dataset.theme)));
      $('[data-sw="motion"]', main).addEventListener('click', e => {
        const on = e.currentTarget.getAttribute('aria-checked') === 'true';
        e.currentTarget.setAttribute('aria-checked', String(!on));
        toast(!on ? '已启用减少动态效果（本次会话提示）' : '已恢复动态效果');
      });
    } else if (current === 'dock') {
      main.innerHTML = `
        <div class="pane-head"><div><h2 class="pane-title">桌面与程序坞</h2><p class="pane-desc">程序坞是唯一始终可见的玻璃材质。</p></div></div>
        <div class="settings-section">
          <div class="row"><div><div class="row-label">自动隐藏程序坞</div><div class="row-desc">演示版本保持常显</div></div>
            <div class="row-value"><button class="switch" role="switch" aria-checked="false" disabled></button></div>
          </div>
          <div class="row"><div><div class="row-label">程序坞大小</div><div class="row-desc">当前 44px</div></div>
            <div class="row-value"><div class="seg"><button aria-pressed="false">小</button><button aria-pressed="true">中</button><button aria-pressed="false">大</button></div></div>
          </div>
          <div class="row"><div><div class="row-label">窗口放大动画</div><div class="row-desc">打开时相机从 1.06 推近到 1</div></div>
            <div class="row-value"><button class="switch" role="switch" aria-checked="true" data-sw="zoom"></button></div>
          </div>
        </div>
      `;
      $$('.switch[data-sw]', main).forEach(s =>
        s.addEventListener('click', e => {
          const on = e.currentTarget.getAttribute('aria-checked') === 'true';
          e.currentTarget.setAttribute('aria-checked', String(!on));
          toast(on ? '已关闭' : '已开启');
        })
      );
      $$('.seg button', main).forEach(b =>
        b.addEventListener('click', () => {
          $$('.seg button', main).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        })
      );
    } else if (current === 'keys') {
      main.innerHTML = `
        <div class="pane-head"><div><h2 class="pane-title">键盘</h2><p class="pane-desc">这台机器上所有操作都能只用键盘完成。</p></div></div>
        <ul class="spec-list">
          <li><span class="k">⌘ K</span><span class="v">聚焦搜索</span></li>
          <li><span class="k">⌘ N</span><span class="v">新建窗口</span></li>
          <li><span class="k">⌘ W</span><span class="v">关闭窗口</span></li>
          <li><span class="k">⌘ M</span><span class="v">最小化到程序坞</span></li>
          <li><span class="k">⌘ \`</span><span class="v">切换到下一个窗口</span></li>
          <li><span class="k">F3</span><span class="v">调度中心</span></li>
          <li><span class="k">ESC</span><span class="v">关闭浮层 / 退出调度中心</span></li>
        </ul>
      `;
    } else if (current === 'notify') {
      main.innerHTML = `
        <div class="pane-head"><div><h2 class="pane-title">通知</h2><p class="pane-desc">一次只显示一条，关键错误从不用 Toast。</p></div></div>
        <div class="settings-section">
          <div class="row"><div><div class="row-label">允许弹窗提示</div><div class="row-desc">显示在程序坞上方</div></div>
            <div class="row-value"><button class="switch" role="switch" aria-checked="true" data-sw="toast"></button></div>
          </div>
          <div class="row"><div><div class="row-label">静音时段</div><div class="row-desc">22:00 – 08:00</div></div>
            <div class="row-value"><button class="switch" role="switch" aria-checked="false" data-sw="quiet"></button></div>
          </div>
        </div>
        <div class="note">${icon('info')}<span>演示：这里没有真实的系统通知，点击开关只会弹出一条提示。</span></div>
      `;
      $$('.switch[data-sw]', main).forEach(s =>
        s.addEventListener('click', e => {
          const on = e.currentTarget.getAttribute('aria-checked') === 'true';
          e.currentTarget.setAttribute('aria-checked', String(!on));
          toast(on ? '已关闭' : '已开启');
        })
      );
    } else {
      main.innerHTML = `
        <div class="pane-head"><div><h2 class="pane-title">关于</h2><p class="pane-desc">Obsidian OS 1.0.0 · Web FakeOS</p></div></div>
        <ul class="spec-list">
          <li><span class="k">方向</span><span class="v">Precision Tech</span></li>
          <li><span class="k">模式</span><span class="v">Operate · 2 / 3 / 2</span></li>
          <li><span class="k">冲击力</span><span class="v">2 Signature</span></li>
          <li><span class="k">Signature</span><span class="v">one camera</span></li>
          <li><span class="k">图标</span><span class="v">authored SVG · 1.5px</span></li>
          <li><span class="k">依赖</span><span class="v">none</span></li>
        </ul>
        <div style="margin-top:16px"><button class="btn" data-act="reload">${icon('undo')}<span>重新加载桌面</span></button></div>
      `;
      $('[data-act="reload"]', main).addEventListener('click', () => location.reload());
    }
    const h = $('.pane-title', main);
    if (h) h.id = 'settings-heading';
    main.setAttribute('aria-labelledby', 'settings-heading');
  };

  paintNav();
  renderPane();
  actions.innerHTML = '';
}

function mountSpec(body, win, actions) {
  body.classList.add('is-pane-body');
  body.innerHTML = '';
  const pane = el('div', { class: 'spec-pane' });
  pane.innerHTML = `
    <div>
      <h2 class="pane-title" style="font-size:var(--text-3xl)">Obsidian OS</h2>
      <div class="mono" style="font-size:var(--text-sm);color:var(--text-muted);margin-top:2px">1.0.0 · build 2026.11.14 · web fakeos</div>
    </div>
    <p class="spec-lede">一台只存在于浏览器里的桌面。没有切镜——打开、调度、关闭、最小化，全部共用<strong>同一条 transform</strong>。</p>
    <ul class="spec-list">
      <li><span class="k">方向</span><span class="v">Precision Tech</span></li>
      <li><span class="k">模式 / 旋钮</span><span class="v">Operate · 表达 2 / 密度 3 / 动效 2</span></li>
      <li><span class="k">冲击力</span><span class="v">2 Signature</span></li>
      <li><span class="k">Signature moment</span><span class="v">one continuous camera</span></li>
      <li><span class="k">强调色</span><span class="v">#0068D1 / #4DA3FF（深色）</span></li>
      <li><span class="k">圆角</span><span class="v">4 / 6 / 8 / 12 / 16</span></li>
      <li><span class="k">图标</span><span class="v">authored SVG · 1.5px stroke</span></li>
      <li><span class="k">外部依赖</span><span class="v">0</span></li>
    </ul>
    <div class="note">${icon('info')}<span>数据均为演示生成：系统监视器的读数来自页面内的时间函数，没有任何真实硬件或网络请求。</span></div>
    <div style="display:flex;gap:8px">
      <button class="btn btn-primary" data-act="tour">${icon('play')}<span>播放一次相机演示</span></button>
      <button class="btn" data-act="doc">${icon('doc')}<span>查看 DESIGN.md</span></button>
    </div>
  `;
  body.append(pane);

  $('[data-act="tour"]', pane).addEventListener('click', () => {
    exitOverview();
    cameraOpen();
    toast('相机已复位');
  });
  $('[data-act="doc"]', pane).addEventListener('click', () => toast('DESIGN.md 在仓库根目录下'));
  actions.innerHTML = '';
}
