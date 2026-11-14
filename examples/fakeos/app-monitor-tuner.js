const MONITOR_HIST = {
  cpu: Array.from({ length: 40 }, (_, i) => 22 + Math.sin(i * 0.42) * 7 + Math.random() * 5),
  mem: Array.from({ length: 40 }, (_, i) => 54 + Math.sin(i * 0.21 + 1) * 4 + Math.random() * 3),
  net: Array.from({ length: 40 }, (_, i) => 8 + Math.sin(i * 0.6 + 2) * 6 + Math.random() * 4)
};

const PROCESSES = [
  { name: 'OBSIDIAN', pid: 1, cpu: 4.2, mem: 186 },
  { name: 'CAMERA', pid: 12, cpu: 2.8, mem: 94 },
  { name: 'COMPOSITOR', pid: 26, cpu: 6.4, mem: 248 },
  { name: 'SPOTLIGHT', pid: 51, cpu: 0.6, mem: 42 },
  { name: 'TUNER', pid: 77, cpu: 1.9, mem: 68 }
];

function sparkPath(values, w, h) {
  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const span = Math.max(1, max - min);
  return values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * w;
      const y = h - ((v - min) / span) * (h - 6) - 3;
      return (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
    })
    .join(' ');
}

function mountMonitor(body, win, actions) {
  body.classList.add('is-pane-body');
  body.innerHTML = '';

  const pane = el('div', { class: 'monitor-pane' });
  pane.innerHTML = `
    <div class="pane-head">
      <div>
        <h2 class="pane-title">系统运行状况</h2>
        <p class="pane-desc">演示读数：数值由页面内的时间函数生成，不代表真实硬件。</p>
      </div>
      <div class="pane-head-actions">
        <button class="btn" data-act="pause">${icon('pause')}<span>暂停</span></button>
      </div>
    </div>
    <div class="stats">
      <div class="stat"><div class="stat-label">处理器</div><div class="stat-value" data-v="cpu">—</div><div class="stat-delta">8 核 · 平均负载</div></div>
      <div class="stat"><div class="stat-label">内存</div><div class="stat-value" data-v="mem">—</div><div class="stat-delta">16 GB 统一内存</div></div>
      <div class="stat"><div class="stat-label">网络</div><div class="stat-value" data-v="net">—</div><div class="stat-delta">下行 · 采样 1s</div></div>
      <div class="stat"><div class="stat-label">运行时长</div><div class="stat-value" data-v="up">—</div><div class="stat-delta">自本次打开</div></div>
    </div>
    <div class="metric">
      <div class="metric-head"><span>处理器负载</span><span class="mono" data-h="cpu"></span></div>
      <svg class="spark" viewBox="0 0 400 44" preserveAspectRatio="none" aria-hidden="true"><path class="spark-base" d="M0 40 H400"/><path data-s="cpu"/></svg>
    </div>
    <div class="metric">
      <div class="metric-head"><span>内存占用</span><span class="mono" data-h="mem"></span></div>
      <svg class="spark" viewBox="0 0 400 44" preserveAspectRatio="none" aria-hidden="true"><path class="spark-base" d="M0 40 H400"/><path data-s="mem"/></svg>
    </div>
    <div>
      <div class="metric-head" style="margin-bottom:8px"><span>常驻进程</span><span class="mono" style="color:var(--text-muted)">${PROCESSES.length} 项</span></div>
      <table class="proc-table">
        <thead><tr><th>进程</th><th class="num">PID</th><th class="num">CPU %</th><th class="num">内存 MB</th></tr></thead>
        <tbody></tbody>
      </table>
    </div>
  `;
  body.append(pane);

  const tbody = $('tbody', pane);
  const renderTable = () => {
    tbody.innerHTML = '';
    PROCESSES.forEach(p => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${p.name}</td><td class="num">${p.pid}</td><td class="num">${p.cpu.toFixed(1)}</td><td class="num">${p.mem}</td>`;
      tbody.append(tr);
    });
  };
  renderTable();

  const t0 = performance.now();
  let paused = false;
  let timer = null;

  const tick = () => {
    const t = performance.now();
    const push = (arr, base) => {
      const last = arr[arr.length - 1];
      arr.push(Math.max(2, Math.min(96, last + (Math.random() - 0.48) * 9 + (base - last) * 0.06)));
      arr.shift();
    };
    push(MONITOR_HIST.cpu, 26);
    push(MONITOR_HIST.mem, 56);
    push(MONITOR_HIST.net, 10);

    $('[data-v="cpu"]', pane).innerHTML = MONITOR_HIST.cpu.at(-1).toFixed(0) + '<span class="stat-unit">%</span>';
    $('[data-v="mem"]', pane).innerHTML = (MONITOR_HIST.mem.at(-1) * 0.16).toFixed(1) + '<span class="stat-unit">GB</span>';
    $('[data-v="net"]', pane).innerHTML = (MONITOR_HIST.net.at(-1) * 12).toFixed(0) + '<span class="stat-unit">KB/s</span>';
    const secs = Math.floor((t - t0) / 1000);
    $('[data-v="up"]', pane).innerHTML =
      String(Math.floor(secs / 60)).padStart(2, '0') + '<span class="stat-unit">m</span>' + String(secs % 60).padStart(2, '0') + '<span class="stat-unit">s</span>';

    $('[data-h="cpu"]', pane).textContent = MONITOR_HIST.cpu.at(-1).toFixed(1) + '%';
    $('[data-h="mem"]', pane).textContent = (MONITOR_HIST.mem.at(-1) * 0.16).toFixed(1) + ' GB';
    $('[data-s="cpu"]', pane).setAttribute('d', sparkPath(MONITOR_HIST.cpu, 400, 44));
    $('[data-s="mem"]', pane).setAttribute('d', sparkPath(MONITOR_HIST.mem, 400, 44));

    PROCESSES.forEach(p => {
      p.cpu = Math.max(0.2, p.cpu + (Math.random() - 0.5) * 1.4);
      p.mem = Math.round(Math.max(20, p.mem + (Math.random() - 0.5) * 6));
    });
    renderTable();
  };

  tick();
  timer = setInterval(tick, 1000);

  const pauseBtn = $('[data-act="pause"]', pane);
  pauseBtn.addEventListener('click', () => {
    paused = !paused;
    if (paused) {
      clearInterval(timer);
      pauseBtn.innerHTML = icon('play') + '<span>继续</span>';
    } else {
      timer = setInterval(tick, 1000);
      pauseBtn.innerHTML = icon('pause') + '<span>暂停</span>';
    }
  });

  win.onClose = () => clearInterval(timer);
  actions.innerHTML = '';
}

function mountTuner(body, win, actions) {
  body.classList.add('is-pane-body');
  body.innerHTML = '';
  const pane = el('div', { class: 'tuner-pane' });
  pane.innerHTML = `
    <div class="pane-head">
      <div>
        <h2 class="pane-title">调音器</h2>
        <p class="pane-desc">标准音 A4 = 440 Hz。键盘 A–K 演奏，点击琴键也可以。</p>
      </div>
      <div class="pane-head-actions">
        <div class="seg" role="group" aria-label="音阶">
          <button aria-pressed="true" data-mode="chromatic">十二平均律</button>
          <button aria-pressed="false" data-mode="just">纯律</button>
        </div>
      </div>
    </div>
    <div class="tuner-scale"></div>
    <div class="tuner-legend">
      <span><i style="display:inline-block;width:8px;height:8px;border-radius:2px;background:var(--accent);margin-right:6px"></i>当前音</span>
      <span class="mono">440.00 Hz</span>
      <span>±0 cent</span>
    </div>
    <div class="tuner-foot">
      <span>最近演奏</span>
      <span class="mono" data-last>—</span>
      <span style="margin-left:auto">键位 A S D F G H J K</span>
    </div>
  `;
  body.append(pane);

  const NOTES = [
    { n: 'C4', hz: 261.63, key: 'a' },
    { n: 'D4', hz: 293.66, key: 's' },
    { n: 'E4', hz: 329.63, key: 'd' },
    { n: 'F4', hz: 349.23, key: 'f' },
    { n: 'G4', hz: 392.0, key: 'g' },
    { n: 'A4', hz: 440.0, key: 'h' },
    { n: 'B4', hz: 493.88, key: 'j' },
    { n: 'C5', hz: 523.25, key: 'k' }
  ];

  const scale = $('.tuner-scale', pane);
  const keys = NOTES.map(n => {
    const b = el('button', {
      class: 'key',
      type: 'button',
      'aria-label': n.n + ' ' + n.hz.toFixed(2) + ' Hz',
      title: n.n
    });
    b.style.setProperty('--fill', '0%');
    b.innerHTML = `<span class="key-label">${n.n}</span>`;
    scale.append(b);
    return b;
  });

  const lastEl = $('[data-last]', pane);
  const play = idx => {
    const note = NOTES[idx];
    const key = keys[idx];
    key.classList.add('is-hit');
    key.style.setProperty('--fill', '100%');
    lastEl.textContent = `${note.n} · ${note.hz.toFixed(2)} Hz · ±0 cent`;
    setTitle(win, '调音器', note.n);
    setTimeout(() => {
      key.classList.remove('is-hit');
      key.style.setProperty('--fill', '0%');
    }, 420);
  };

  keys.forEach((b, i) => b.addEventListener('mousedown', () => play(i)));

  const onKey = e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const i = NOTES.findIndex(n => n.key === e.key.toLowerCase());
    if (i >= 0) {
      e.preventDefault();
      play(i);
    }
  };
  document.addEventListener('keydown', onKey);
  win.onClose = () => document.removeEventListener('keydown', onKey);

  $$('[data-mode]', pane).forEach(b => {
    b.addEventListener('click', () => {
      $$('[data-mode]', pane).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      toast(b.dataset.mode === 'just' ? '已切换到纯律' : '已切换到十二平均律');
    });
  });

  actions.innerHTML = '';
}
