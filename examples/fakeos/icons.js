const icons = {
  files: '<path d="M4 6.5A1.5 1.5 0 0 1 5.5 5H9l2 2h7.5A1.5 1.5 0 0 1 20 8.5v9A1.5 1.5 0 0 1 18.5 19h-13A1.5 1.5 0 0 1 4 17.5z"/>',
  notes: '<path d="M6 3.5h9l5 5V19a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 6 19z"/><path d="M15 3.5V9h5"/><path d="M9 13h7"/><path d="M9 16.5h4.5"/>',
  terminal: '<path d="M4 5.5h16v13H4z"/><path d="M7.5 10l2 2-2 2"/><path d="M12.5 14h4"/>',
  settings: '<path d="M4 7h9"/><path d="M17 7h3"/><path d="M4 17h4"/><path d="M12 17h8"/><circle cx="15" cy="7" r="2.2"/><circle cx="10" cy="17" r="2.2"/>',
  tuner: '<path d="M4 16V8"/><path d="M8 16V5"/><path d="M12 16v-6"/><path d="M16 16V7"/><path d="M20 16v-9"/><path d="M3 19h18"/>',
  monitor: '<path d="M3.5 15.5l4-5 3.5 2.5 4-6 5 8.5"/><path d="M3.5 19.5h17"/>',
  spec: '<path d="M5 4.5h10l4 4V19.5H5z"/><path d="M14.5 4.5v4.5H19"/><path d="M8 12h8"/><path d="M8 15.5h5"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="M15.5 15.5L20 20"/>',
  x: '<path d="M6.5 6.5l11 11"/><path d="M17.5 6.5l-11 11"/>',
  minus: '<path d="M6 12h12"/>',
  plus: '<path d="M12 6v12"/><path d="M6 12h12"/>',
  maximize: '<path d="M5 9V5h4"/><path d="M19 15v4h-4"/>',
  chevron: '<path d="M9 6l6 6-6 6"/>',
  chevronDown: '<path d="M6 9l6 6 6-6"/>',
  back: '<path d="M14 6l-6 6 6 6"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  info: '<circle cx="12" cy="12" r="8"/><path d="M12 11v5"/><path d="M12 8.2v.1"/>',
  trash: '<path d="M5 7h14"/><path d="M9.5 7V4.8h5V7"/><path d="M6.5 7l.8 11.2a1.5 1.5 0 0 0 1.5 1.4h6.4a1.5 1.5 0 0 0 1.5-1.4L17.5 7"/>',
  image: '<rect x="4" y="5.5" width="16" height="13" rx="1.5"/><circle cx="9" cy="10.5" r="1.4"/><path d="M5 17l4.5-4.5 3 3 2.5-2.5L19 17"/>',
  code: '<path d="M9 7.5L4.5 12 9 16.5"/><path d="M15 7.5L19.5 12 15 16.5"/>',
  doc: '<path d="M6 3.5h8l4.5 4.5V20H6z"/><path d="M14 3.5V8h4.5"/>',
  folder: '<path d="M3.5 7A1.5 1.5 0 0 1 5 5.5h4l1.8 2H19A1.5 1.5 0 0 1 20.5 9v8.5A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5z"/>',
  sun: '<circle cx="12" cy="12" r="3.6"/><path d="M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2M6 6l1.4 1.4M16.6 16.6L18 18M18 6l-1.4 1.4M7.4 16.6L6 18"/>',
  moon: '<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/>',
  wifi: '<path d="M4 9.5a12 12 0 0 1 16 0"/><path d="M7 12.8a7.5 7.5 0 0 1 10 0"/><path d="M10 16a3 3 0 0 1 4 0"/><path d="M12 19h.01"/>',
  battery: '<rect x="3" y="8" width="15" height="8" rx="2"/><path d="M20 11v2"/>',
  power: '<path d="M12 4v7"/><path d="M7.5 6.8a7 7 0 1 0 9 0"/>',
  grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1"/>',
  bell: '<path d="M6.5 10a5.5 5.5 0 0 1 11 0c0 4 1.5 5.5 1.5 5.5H5s1.5-1.5 1.5-5.5z"/><path d="M10.2 18.5a2 2 0 0 0 3.6 0"/>',
  key: '<circle cx="8" cy="12" r="3.5"/><path d="M11.5 12H20"/><path d="M17 12v3"/>',
  save: '<path d="M5 5h11l3 3v11H5z"/><path d="M8.5 5v5h7V5"/><path d="M8.5 19v-5h7v5"/>',
  undo: '<path d="M8 8H5v-2"/><path d="M5 8a8 8 0 1 1 2.5 8"/>',
  play: '<path d="M7 5l12 7-12 7z"/>',
  pause: '<path d="M9 5v14"/><path d="M15 5v14"/>',
  music: '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
  mail: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.8 6.5L12 13l8.2-6.5"/>',
  calendar: '<rect x="4" y="5.5" width="16" height="14" rx="2"/><path d="M4 10h16"/><path d="M9 3.5v4M15 3.5v4"/>',
  photo: '<rect x="4" y="5.5" width="16" height="13" rx="2"/><circle cx="9" cy="10.5" r="1.4"/><path d="M5 17l4.5-4.5 3 3 2.5-2.5L19 17"/>',
  chart: '<path d="M4 19V5"/><path d="M4 19h16"/><path d="M8 16l3.5-5 3 2.5L19 8"/>',
  cpu: '<rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M10 3.5v3M14 3.5v3M10 17.5v3M14 17.5v3M3.5 10h3M3.5 14h3M17.5 10h3M17.5 14h3"/>',
  layers: '<path d="M12 4l8 4.5-8 4.5-8-4.5z"/><path d="M4 13l8 4.5 8-4.5"/>',
  text: '<path d="M5 6.5h14"/><path d="M12 6.5V18"/><path d="M9 18h6"/>',
  lock: '<rect x="5.5" y="10.5" width="13" height="9" rx="1.6"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
  globe: '<circle cx="12" cy="12" r="8"/><path d="M4 12h16"/><path d="M12 4a13 13 0 0 1 0 16 13 13 0 0 1 0-16z"/>'
};

function icon(name, cls = 'icon') {
  return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${icons[name] || ''}</svg>`;
}

const tiles = {
  files: { style: 'border', bg: 'linear-gradient(158deg,#ffffff,#eef1f6)', ink: '#2b4a7e' },
  notes: { style: 'border', bg: 'linear-gradient(158deg,#fffdf7,#f4eee0)', ink: '#8a6516' },
  terminal: { style: 'solid', bg: 'linear-gradient(158deg,#20242c,#0d0e11)', ink: '#8fd0a8' },
  settings: { style: 'border', bg: 'linear-gradient(158deg,#ffffff,#eef0f4)', ink: '#4a4f58' },
  tuner: { style: 'border', bg: 'linear-gradient(158deg,#ffffff,#e9f1fd)', ink: '#155fa8' },
  monitor: { style: 'border', bg: 'linear-gradient(158deg,#ffffff,#eaf3ee)', ink: '#1c6b47' },
  spec: { style: 'border', bg: 'linear-gradient(158deg,#ffffff,#eeedf3)', ink: '#413a6b' }
};

function tile(name, cls = 'app-tile') {
  const t = tiles[name];
  return `<span class="${cls}" data-style="${t.style}" style="--app-tile-bg:${t.bg};--app-tile-ink:${t.ink}">${icon(name)}</span>`;
}
