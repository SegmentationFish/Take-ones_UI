const APPS = [
  { id: 'files', name: '文件', en: 'Files', w: 880, h: 560, dock: true },
  { id: 'notes', name: '备忘录', en: 'Notes', w: 860, h: 580, dock: true },
  { id: 'terminal', name: '终端', en: 'Terminal', w: 760, h: 460, dock: true },
  { id: 'tuner', name: '调音器', en: 'Tuner', w: 640, h: 460, dock: true },
  { id: 'monitor', name: '系统监视器', en: 'Monitor', w: 680, h: 540, dock: true },
  { id: 'settings', name: '设置', en: 'Settings', w: 820, h: 560, dock: true },
  { id: 'spec', name: '关于本机', en: 'About', w: 640, h: 520, dock: false }
];

const WALLPAPER = `
<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="wp-a" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f4f5f8"/>
      <stop offset="0.55" stop-color="#e8eaf0"/>
      <stop offset="1" stop-color="#dde0e8"/>
    </linearGradient>
    <radialGradient id="wp-glow" cx="0.28" cy="0.12" r="0.9">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.95"/>
      <stop offset="0.6" stop-color="#ffffff" stop-opacity="0.2"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="wp-line" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#9aa3b4" stop-opacity="0"/>
      <stop offset="0.5" stop-color="#9aa3b4" stop-opacity="0.32"/>
      <stop offset="1" stop-color="#9aa3b4" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="wp-arc" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#7f8ca4" stop-opacity="0.38"/>
      <stop offset="1" stop-color="#7f8ca4" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="1440" height="900" fill="url(#wp-a)"/>
  <rect width="1440" height="900" fill="url(#wp-glow)"/>
  <g fill="none" stroke="url(#wp-arc)" stroke-width="1">
    <circle cx="1080" cy="640" r="300"/>
    <circle cx="1080" cy="640" r="386"/>
    <circle cx="1080" cy="640" r="472"/>
    <circle cx="1080" cy="640" r="558"/>
  </g>
  <g stroke="url(#wp-line)" stroke-width="1">
    <line x1="120" y1="180" x2="620" y2="180"/>
    <line x1="120" y1="180" x2="120" y2="520"/>
    <line x1="120" y1="520" x2="470" y2="520"/>
    <line x1="470" y1="520" x2="470" y2="700"/>
  </g>
  <g fill="#8b93a3" opacity="0.55">
    <circle cx="120" cy="180" r="2.2"/>
    <circle cx="620" cy="180" r="2.2"/>
    <circle cx="470" cy="520" r="2.2"/>
    <circle cx="470" cy="700" r="2.2"/>
  </g>
  <text x="644" y="176" font-family="ui-monospace, monospace" font-size="10" fill="#8b93a3" letter-spacing="1.4">1440 × 900</text>
  <text x="128" y="512" font-family="ui-monospace, monospace" font-size="10" fill="#8b93a3" letter-spacing="1.4">GRID 24</text>
  <path d="M1080 640 L1180 540" stroke="#93a0b6" stroke-width="1" opacity="0.5"/>
  <circle cx="1180" cy="540" r="3" fill="#ffffff" stroke="#93a0b6" stroke-width="1.2"/>
</svg>`;

const WALLPAPER_DARK = `
<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="wp-da" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1a1c21"/>
      <stop offset="0.55" stop-color="#111318"/>
      <stop offset="1" stop-color="#08090b"/>
    </linearGradient>
    <radialGradient id="wp-dglow" cx="0.26" cy="0.1" r="0.85">
      <stop offset="0" stop-color="#2b3749" stop-opacity="0.75"/>
      <stop offset="1" stop-color="#2b3749" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="wp-dline" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#4a5468" stop-opacity="0"/>
      <stop offset="0.5" stop-color="#4a5468" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#4a5468" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="1440" height="900" fill="url(#wp-da)"/>
  <rect width="1440" height="900" fill="url(#wp-dglow)"/>
  <g fill="none" stroke="#3a4557" stroke-width="1" opacity="0.55">
    <circle cx="1080" cy="640" r="300"/>
    <circle cx="1080" cy="640" r="386"/>
    <circle cx="1080" cy="640" r="472"/>
    <circle cx="1080" cy="640" r="558"/>
  </g>
  <g stroke="url(#wp-dline)" stroke-width="1">
    <line x1="120" y1="180" x2="620" y2="180"/>
    <line x1="120" y1="180" x2="120" y2="520"/>
    <line x1="120" y1="520" x2="470" y2="520"/>
    <line x1="470" y1="520" x2="470" y2="700"/>
  </g>
  <g fill="#5b6779" opacity="0.8">
    <circle cx="120" cy="180" r="2.2"/>
    <circle cx="620" cy="180" r="2.2"/>
    <circle cx="470" cy="520" r="2.2"/>
    <circle cx="470" cy="700" r="2.2"/>
  </g>
  <text x="644" y="176" font-family="ui-monospace, monospace" font-size="10" fill="#5b6779" letter-spacing="1.4">1440 × 900</text>
  <text x="128" y="512" font-family="ui-monospace, monospace" font-size="10" fill="#5b6779" letter-spacing="1.4">GRID 24</text>
</svg>`;
