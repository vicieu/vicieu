// Génère le README de profil GitHub (repo vicieu/vicieu) dans le style de vicieu.com
const fs = require('fs');
const path = require('path');
const out = process.argv[2];
fs.mkdirSync(path.join(out, 'assets'), { recursive: true });

const C = {
  bg: '#0d0d10', surface: '#15151a', border: '#26262e', text: '#cfcfd6', dim: '#6b6b78',
  white: '#e6e6ee', pink: '#ff5f9e', violet: '#a78bfa', cyan: '#5eead4', green: '#86efac',
  yellow: '#fcd34d', red: '#f87171', blue: '#7dd3fc',
};
const FONT = `'JetBrains Mono', ui-monospace, SFMono-Regular, Consolas, 'Liberation Mono', Menlo, monospace`;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function wrap(text, max) {
  const lines = []; let cur = '';
  for (const w of text.split(' ')) {
    if ((cur + ' ' + w).trim().length > max) { lines.push(cur); cur = w; }
    else cur = (cur + ' ' + w).trim();
  }
  if (cur) lines.push(cur);
  return lines;
}

// ── en-tête façon terminal ──
const header = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="250" viewBox="0 0 900 250" font-family="${FONT}">
  <style>
    .caret { animation: blink 1s steps(1) infinite; }
    @keyframes blink { 50% { opacity: 0; } }
    .type { animation: fade .8s ease .3s both; }
    @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
    .dot { animation: pulse 2s ease-in-out infinite; }
    @keyframes pulse { 50% { opacity: .35; } }
  </style>
  <defs>
    <pattern id="scan" width="4" height="3" patternUnits="userSpaceOnUse">
      <rect width="4" height="1" fill="#ffffff" opacity=".02"/>
    </pattern>
  </defs>
  <rect x=".5" y=".5" width="899" height="249" rx="12" fill="${C.bg}" stroke="${C.border}"/>
  <path d="M12.5 .5 h875 a12 12 0 0 1 12 12 v23 h-899 v-23 a12 12 0 0 1 12 -12z" fill="${C.surface}"/>
  <line x1="0" y1="35.5" x2="900" y2="35.5" stroke="${C.border}"/>
  <circle cx="22" cy="18" r="6" fill="${C.red}"/>
  <circle cx="42" cy="18" r="6" fill="${C.yellow}"/>
  <circle cx="62" cy="18" r="6" fill="${C.green}"/>
  <text x="450" y="22" text-anchor="middle" font-size="12" fill="${C.dim}">vicieu@vicieu: ~</text>

  <text x="32" y="72" font-size="14" fill="${C.dim}"><tspan fill="${C.pink}">vicieu@vicieu</tspan> : <tspan fill="${C.violet}">~</tspan> $ <tspan fill="${C.white}">whoami</tspan></text>

  <text x="32" y="132" font-size="48" font-weight="700" fill="${C.white}" letter-spacing="1">vicieu<tspan fill="${C.pink}">.</tspan></text>
  <text x="32" y="162" font-size="14" fill="${C.dim}">Dev, créateur, passionné tech.</text>
  <text class="type" x="32" y="200" font-size="14" fill="${C.text}"><tspan fill="${C.pink}">&gt;</tspan> bots discord, apps web, sites et outils perso<tspan class="caret" fill="${C.pink}">█</tspan></text>

  <g font-size="14">
    <text x="610" y="110"><tspan fill="${C.violet}">os     </tspan><tspan fill="${C.text}">Windows 11</tspan></text>
    <text x="610" y="134"><tspan fill="${C.violet}">host   </tspan><tspan fill="${C.text}">vicieu.com</tspan></text>
    <text x="610" y="158"><tspan fill="${C.violet}">shell  </tspan><tspan fill="${C.text}">pwsh 7</tspan></text>
    <text x="610" y="182"><tspan fill="${C.violet}">projets</tspan><tspan fill="${C.text}"> 9 · 4 en ligne</tspan></text>
  </g>
  <rect width="900" height="250" rx="12" fill="url(#scan)" pointer-events="none"/>
</svg>
`;
fs.writeFileSync(path.join(out, 'assets', 'header.svg'), header);

// ── cartes projets ──
const projects = [
  { id: 'vxbot', n: '01', status: 'online', name: 'VXBot', url: 'vxbot.fr', href: 'https://www.vxbot.fr',
    desc: "Le gardien de nuit de ton serveur Discord : antiraid, modération, niveaux, tickets, sondages, alertes YouTube / Twitch. Tout se règle avec /setup ou depuis le dashboard.",
    tags: ['node.js', 'discord.js', 'dashboard'], cta: 'recruter le gardien →' },
  { id: 'intrus', n: '02', status: 'online', name: "L'Intrus", url: 'undercover.vicieu.com', href: 'https://undercover.vicieu.com',
    desc: "Jeu d'ambiance multijoueur : tout le monde a le même mot secret sauf un, à démasquer. Salons en ligne, comptes, amis, stats et classement.",
    tags: ['js', 'websocket', 'comptes'], cta: 'jouer →' },
  { id: 'tablette', n: '03', status: 'online', name: 'Tablette RP', url: 'tablette.vicieu.com', href: 'https://tablette.vicieu.com',
    desc: "App de gestion d'un groupe RP FiveM : coffre, arsenal, labos, carte des territoires, avec un bot Discord synchronisé en temps réel.",
    tags: ['react', 'supabase', 'docker'], cta: 'voir →' },
  { id: 'vicetv', n: '04', status: 'private', name: 'ViceTV', url: 'vicetv', href: 'https://github.com/vicieu/vicetv-releases',
    desc: "Lecteur IPTV pour Xtream Codes : TV en direct, guide en grille, films et séries façon Netflix avec notes IMDb, reprise de lecture. Lu par mpv, donc tout passe.",
    tags: ['electron', 'react', 'typescript', 'mpv'], cta: 'télécharger →' },
  { id: 'streak', n: '05', status: 'private', name: 'Streak Restore', url: 'streak-restore', href: null,
    desc: "Récupère une flamme Snapchat perdue : tu tapes le pseudo d'un ami, le formulaire de l'assistance s'ouvre déjà rempli. Il reste le captcha et « Envoyer ».",
    tags: ['bun', 'typescript', 'puppeteer'], cta: 'privé' },
  { id: 'vicetify', n: '06', status: 'private', name: 'Vicetify', url: 'vicetify', href: 'https://github.com/vicieu/vicetify-releases',
    desc: "Client Spotify de bureau qui démarre vite et consomme peu : coque Rust autour du lecteur officiel, paroles synchronisées, effets sonores, écoute à plusieurs.",
    tags: ['rust', 'html', 'css', 'js'], cta: 'télécharger →' },
  { id: 'toggle120hz', n: '07', status: 'opensource', name: 'Toggle120Hz', url: 'toggle120hz', href: 'https://github.com/vicieu/Toggle120Hz',
    desc: "Un clic : FPS bloqués à 120 sur les cartes NVIDIA. Un autre clic : retour à ton réglage d'avant. Un exe de 20 Ko, rien qui tourne en fond.",
    tags: ['c#', 'nvapi', 'windows'], cta: 'voir le code →' },
  { id: 'vicelearn', n: '08', status: 'private', name: 'ViceLearn', url: 'vicelearn', href: null,
    desc: "Site de cours en français pour apprendre six logiciels de création, de Lightroom à DaVinci Resolve : un guide débutant et un cours pro chacun, plus un grand projet.",
    tags: ['html', 'css', 'js'], cta: 'privé' },
  { id: 'site', n: '09', status: 'online', name: 'vicieu.com', url: 'vicieu.com', href: 'https://vicieu.com',
    desc: "Mon site perso : un faux terminal en un seul fichier HTML, sans framework, avec mon statut Discord en direct.",
    tags: ['html', 'css', 'js'], cta: 'visiter →' },
];

const W = 440, H = 240;
for (const p of projects) {
  const libre = p.status === 'opensource';
  const online = p.status === 'online' || libre;
  const sCol = online ? C.green : C.yellow;
  const sTxt = libre ? 'open source' : online ? 'en ligne' : 'privé';
  const sX = libre ? W - 113 : W - 92; // « open source » est plus long
  const lines = wrap(p.desc, 52).slice(0, 4);
  let tx = 24;
  const tags = p.tags.map(t => {
    const w = t.length * 7.2 + 16;
    const g = `<rect x="${tx}" y="196" width="${w}" height="22" rx="4" fill="${C.bg}" stroke="${C.border}"/><text x="${tx + 8}" y="211" font-size="12" fill="${C.cyan}">${esc(t)}</text>`;
    tx += w + 8; return g;
  }).join('\n  ');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="${FONT}">
  ${online ? `<style>.dot{animation:pulse 2s ease-in-out infinite}@keyframes pulse{50%{opacity:.35}}</style>` : ''}
  <clipPath id="c"><rect width="${W}" height="${H}" rx="12"/></clipPath>
  <rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="12" fill="${C.surface}" stroke="${C.border}"/>
  <rect width="${W}" height="3" fill="${online ? C.pink : C.violet}" opacity=".9" clip-path="url(#c)"/>
  <text x="24" y="36" font-size="11" fill="${C.dim}" letter-spacing="1.5">PROJET ${p.n}</text>
  <circle class="dot" cx="${sX}" cy="32" r="4" fill="${sCol}"/>
  <text x="${sX + 10}" y="36" font-size="12" fill="${sCol}">${sTxt}</text>
  <text x="24" y="72" font-size="24" font-weight="700" fill="${C.white}">${esc(p.name)}</text>
  <text x="24" y="94" font-size="12" fill="${C.blue}">${esc(p.url)}</text>
  ${lines.map((l, i) => `<text x="24" y="${122 + i * 17}" font-size="12" fill="${C.dim}">${esc(l)}</text>`).join('\n  ')}
  ${tags}
  <text x="${W - 24}" y="94" text-anchor="end" font-size="12" fill="${p.href ? C.pink : C.dim}">${esc(p.cta)}</text>
</svg>
`;
  fs.writeFileSync(path.join(out, 'assets', `${p.id}.svg`), svg);
}

// ── README ──
const cell = (p, seul) => {
  const img = `<img src="assets/${p.id}.svg" width="${seul ? '50%' : '100%'}" alt="${p.name}">`;
  return `<td ${seul ? 'colspan="2" align="center"' : 'width="50%"'}>${p.href ? `<a href="${p.href}">${img}</a>` : img}</td>`;
};
const rows = [];
for (let i = 0; i < projects.length; i += 2) {
  const paire = projects.slice(i, i + 2); // nombre impair : la dernière carte est centrée
  rows.push(`  <tr>\n${paire.map(p => `    ${cell(p, paire.length === 1)}`).join('\n')}\n  </tr>`);
}

const badge = (label, color, logo, href) =>
  `<a href="${href}"><img src="https://img.shields.io/badge/${encodeURIComponent(label)}-15151a?style=for-the-badge&logo=${logo}&logoColor=${color.slice(1)}&labelColor=15151a" alt="${label}"></a>`;

const readme = `<a href="https://vicieu.com"><img src="assets/header.svg" width="100%" alt="vicieu — Dev, créateur, passionné tech."></a>

<p align="center">
  ${badge('vicieu.com', C.pink, 'googlechrome', 'https://vicieu.com')}
  ${badge('X', C.white, 'x', 'https://x.com/vicieuuuu')}
  ${badge('Spotify', C.green, 'spotify', 'https://open.spotify.com/user/31xsr3ygb72s5b2b2z4dahmu577i')}
  ${badge('Steam', C.blue, 'steam', 'https://steamcommunity.com/id/vicieu/')}
</p>

### \`$ ls ~/projets\`

<table>
${rows.join('\n')}
</table>

### \`$ cat stack.txt\`

<p>
  <img src="https://skillicons.dev/icons?i=js,ts,nodejs,bun,react,vite,electron,supabase,docker,html,css,powershell&theme=dark" alt="stack">
</p>

<sub>La plupart de mes dépôts sont privés : tout ce qui est en ligne se trouve sur <a href="https://vicieu.com">vicieu.com</a>.</sub>
`;
fs.writeFileSync(path.join(out, 'README.md'), readme);
console.log('ok');
