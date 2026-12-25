/*!
 * Tehnik-live · Біп — анімований робот для Home Assistant
 * Автор: канал ТЕХНіКА · https://www.youtube.com/@TEXHiKA2024
 * Репозиторій: https://github.com/hrudkaav/Tehnik-live
 * Ліцензія: CC BY-NC-SA 4.0
 */
(() => {
const VERSION = '0.7.0';
const TAG = 'tehnik-live-card';
const LS = 'tehnik-live:settings';
const LSC = 'tehnik-live:sources';
const YT = 'https://www.youtube.com/@TEXHiKA2024';
const MONO = 'https://send.monobank.ua/jar/9TWGTUBwUd';
const DEF = { leg: 24, size: 100, tcol: 'cyan', talk: true, roam: false, sleep: true, scenes: true, xmas: 'auto', pylko: true, pib: true, pibLeg: 22, pibSize: 94 };
const PAL = {
  bip: { limb: '#6d7f95', limb2: '#7d8ea3', foot: '#3d4a5c', foot2: '#46556a', claw: '#46556a', body: '#a9b8c9', top: '#c3d0dd', panel: '#1b2738', screen: '#0f1a26', eye: '#5ff3ff' },
  pib: { limb: '#a38cc9', limb2: '#b59fd6', foot: '#ff6b9d', foot2: '#ff8fb5', claw: '#8f78b8', body: '#d6c8ee', top: '#e6dcf5', panel: '#2a2040', screen: '#1e1830', eye: '#ff9ccf', skirt: '#ff8fb5', skirt2: '#ff6b9d', bow: '#ff6b9d', bow2: '#ff3d84', lash: true },
};
const T_COL = { cyan: '#5ff3ff', amber: '#ffb52e' };
const C = '#5ff3ff';
const PRESETS = [['Коротун', 10, 92], ['Класика', 24, 100], ['Довгоногий', 40, 104]];
const rnd = (a) => a[Math.floor(Math.random() * a.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const PHR = [
  'Біп-буп. Все під контролем.', '01001000 01000001 🤖', 'Обробляю дані… дані смачні.',
  'Я не лінивий, я в режимі енергозбереження', 'Сканую дашборд… 98% красиво',
  'Потрібно більше кіловат!', 'Оновлення прошивки? Може, завтра.', 'Підписуйся на ТЕХНіКУ ⚡',
  'Закон Ома — мій улюблений вірш', 'Фаза є, нуль є, настрій є!', 'Хто вимкнув мене з розетки? А, ніхто 😅',
  'Я на 100% з металу і на 200% з позитиву', 'Біп. Буп. Біп-буп-бі-ду-би-ду-бап 🎶'
];
const PHR_PIB = ['Привіт! Я Піб 💜', 'Біп знову залишив викрутку на столі 🙄', 'Хочеш, я тобі намалюю сонечко? ☀️', 'Котик — мій найкращий друг 🐱', 'Біп-біп? Ні, Піб-піб! 💕', 'Я теж вмію рахувати кіловати!', 'Мій бантик заряджається від сонця 🎀'];
const L = {
  shock: 'П-П-ПЕРЕНАПРУГА!!!', dizzy: 'Перезавантаження… 3%… 47%… 100%',
  dance: '100%! Біп-біп-біп! 🎶', on: 'Мережа зникла. Вмикаю ліхтар 🔦',
  off: 'Світло дали! Ура! 💡', wake: 'Перезавантаження… 100%!',
  night: 'На добраніч 😴', morning: 'Доброго ранку! ☀️ Потягуся…', tired: 'Батарея сідає… я теж 🥱',
  alarm: 'Тривога. Йду в укриття 🛡', clear: 'Відбій тривоги. Виходжу 💙💛', alarmY: 'Увага, можлива загроза 🟡',
  ny: 'З Новим роком! 🎆'
};
const SC = {
  water: { spot: 'plant', st: 'water', prop: 'can', dur: 5200, say: ['Пий, квіточко 🌱', 'Росте від сонця, а п’є від мене'] },
  fix: { spot: 'panel', st: 'fix', prop: 'drv', dur: 5000, say: ['Підкручу клемку…', 'Профілактика щитка 🔧', 'Тут трохи підтягнути…'] },
  drink: { st: 'drink', prop: 'cup', dur: 5000, say: ['Свіженька олійка ☕', 'Ммм, 5W-30 — найкраща'] },
  window: { spot: 'window', st: 'idle', face: 'wow', dur: 4500 },
  read: { st: 'read', prop: 'book', dur: 8000, say: ['Читаю «Електрика для чайників» 📘', 'Глава 3: закон Ома. Захопливо!'] },
  squat: { st: 'squat', dur: 5000, say: ['Раз-два! Зарядка 💪', 'Тримаю форму і заряд'] },
  sweep: { st: 'sweep', prop: 'broom', dur: 6500, walk: 26, say: ['Порядок у щитовій — порядок у домі 🧹'] },
  ball: { spot: 'ball', st: 'kick', dur: 1500, say: ['Гооол! ⚽'] },
  stretch: { st: 'stretch', dur: 3000, say: ['Потягусь…'] },
  sit: { st: 'sit', dur: 7000, say: ['Посиджу трохи', 'Відпочиваю між кіловатами'] },
  umb: { st: 'umb', dur: 7000, walk: 36, say: ['Дощ надворі, а я з парасолькою. Про всяк випадок ☂'] },
  shiver: { st: 'shiver', dur: 3500, say: ['Бррр… холоднеча ❄'] },
  coffee: { spot: 'table', st: 'drink', prop: 'cup', dur: 6000, say: ['Ранкова кава… тобто олійка ☕', 'Без кави не прокинутись'] },
  tv: { spot: 'tv', st: 'tv', dur: 12000, say: ['Що там по телевізору? 📺', 'О, передача про інвертори!'] },
  solder: { spot: 'workbench', st: 'solder', prop: 'iron', dur: 7000, say: ['Паяю плату… обережно, гаряче 🔥', 'Ще один контакт — і готово'] },
  bike: { spot: 'bike', st: 'bike', dur: 7000, say: ['Кручу педалі — роблю кіловати! 🚴', 'Велогенератор: 100 Вт чистої сили'] },
};
const FACE_OF = { shock: 'x', dizzy: 'bsod', dance: 'happy', sleep: 'sleepy', tired: 'tired', torch: 'alert', water: 'happy', fix: 'think',
  lie: 'sleepy', paint: 'happy', drink: 'happy', read: 'think', squat: 'angry', sweep: 'normal', wave: 'love', stretch: 'yawn', sit: 'normal', kick: 'happy', flip: 'happy',
  warn: 'alert', umb: 'happy', alert: 'alert', shiver: 'cold', climb: 'normal', shelter: 'alert', tv: 'wow', solder: 'think', bike: 'angry' };

const loadS = () => { try { return { ...DEF, ...JSON.parse(localStorage.getItem(LS) || '{}') }; } catch (e) { return { ...DEF }; } };
const saveS = (s) => { try { localStorage.setItem(LS, JSON.stringify(s)); } catch (e) {} };

/* ---------- обличчя на екрані ---------- */
function faceSVG(n, Y, C = '#5ff3ff', lash = false) {
  const st = `stroke="${C}" stroke-width="1.8" fill="none" stroke-linecap="round"`;
  const LS = (x, y) => (lash ? (x < 50 ? `<path d="M${x} ${Y(y + 0.5)}l-2.4-2.4M${x + 2} ${Y(y - 0.3)}l-1-2.8" stroke="${C}" stroke-width="1.1" stroke-linecap="round"/>` : `<path d="M${x + 6} ${Y(y + 0.5)}l2.4-2.4M${x + 4} ${Y(y - 0.3)}l1-2.8" stroke="${C}" stroke-width="1.1" stroke-linecap="round"/>`) : '');
  const E = (x, y = 29, h = 8) => `<rect class="ey" x="${x}" y="${Y(y)}" width="6" height="${h}" rx="3" fill="${C}"/>${LS(x, y)}`;
  const smile = `<path d="M45 ${Y(40)}q5 3 10 0" ${st} stroke-width="1.6"/>`;
  const heart = (x) => `<path class="beat" d="M${x} ${Y(37)}l-3.6-3.6a2.1 2.1 0 0 1 3.6-2.6a2.1 2.1 0 0 1 3.6 2.6z" fill="#ff6b9d"/>`;
  if (n.startsWith('info:')) {
    const t = n.slice(5);
    return `<text x="50" y="${Y(36.5)}" text-anchor="middle" font-size="${t.length > 5 ? 7 : 9}" font-weight="700" font-family="monospace" fill="${C}">${esc(t)}</text>`;
  }
  switch (n) {
    case 'happy': return `<g class="look"><path d="M40 ${Y(34)}q3-5 6 0M54 ${Y(34)}q3-5 6 0" ${st}/></g><path d="M44 ${Y(38.5)}q6 6 12 0z" fill="${C}"/>`;
    case 'love': return `<g class="look">${heart(43)}${heart(57)}</g>${smile}`;
    case 'wow': return `<g class="look"><circle cx="43" cy="${Y(33)}" r="3.6" ${st}/><circle cx="57" cy="${Y(33)}" r="3.6" ${st}/><circle cx="43" cy="${Y(33)}" r="1.4" fill="${C}"/><circle cx="57" cy="${Y(33)}" r="1.4" fill="${C}"/></g><circle cx="50" cy="${Y(41)}" r="1.8" ${st} stroke-width="1.4"/>`;
    case 'angry': return `<path d="M39 ${Y(27)}l7 2.2M61 ${Y(27)}l-7 2.2" ${st} stroke-width="1.5"/><g class="look">${E(40, 30.5, 6)}${E(54, 30.5, 6)}</g><path d="M46 ${Y(41)}h8" ${st} stroke-width="1.5"/>`;
    case 'wink': return `<g class="look"><path d="M40 ${Y(34)}q3-5 6 0" ${st}/>${E(54)}</g>${smile}`;
    case 'think': return `<g class="look">${E(41, 27.5, 6)}${E(55, 27.5, 6)}</g><path d="M44 ${Y(41)}h6" ${st} stroke-width="1.4"/><g class="dots" fill="${C}"><circle cx="56" cy="${Y(41)}" r="1.1"/><circle cx="59.5" cy="${Y(41)}" r="1.1"/><circle cx="63" cy="${Y(41)}" r="1.1"/></g>`;
    case 'sleepy': return `<path d="M40 ${Y(34)}h6M54 ${Y(34)}h6" ${st}/><circle cx="50" cy="${Y(41)}" r="1.3" fill="${C}"/>`;
    case 'tired': return `<g class="look"><rect x="40" y="${Y(32)}" width="6" height="4" rx="1.5" fill="${C}"/><rect x="54" y="${Y(32)}" width="6" height="4" rx="1.5" fill="${C}"/></g><path d="M44 ${Y(41)}q1.5-1.6 3 0t3 0t3 0t3 0" ${st} stroke-width="1.4"/>`;
    case 'x': return `<path d="M40 ${Y(30)}l6 6M46 ${Y(30)}l-6 6M54 ${Y(30)}l6 6M60 ${Y(30)}l-6 6" stroke="#ff6b6b" stroke-width="1.8" stroke-linecap="round"/><path d="M44 ${Y(41)}l2-2 2 2 2-2 2 2 2-2 2 2" stroke="#ff6b6b" stroke-width="1.5" fill="none"/>`;
    case 'dizzy': return `<circle class="spin" cx="43" cy="${Y(33)}" r="3.6" ${st} stroke-dasharray="14 6"/><circle class="spin" cx="57" cy="${Y(33)}" r="3.6" ${st} stroke-dasharray="14 6"/><path d="M45 ${Y(41)}q2.5-2 5 0t5 0" ${st} stroke-width="1.4"/>`;
    case 'bsod': return `<rect x="33" y="${Y(22)}" width="34" height="23" rx="7" fill="#1f5bd6"/><text x="38" y="${Y(33)}" font-size="9" font-weight="700" font-family="monospace" fill="#fff">:(</text><rect x="38" y="${Y(38)}" width="24" height="2.5" rx="1.2" fill="#fff" opacity=".35"/><rect class="prog" x="38" y="${Y(38)}" width="24" height="2.5" rx="1.2" fill="#fff"/>`;
    case 'sad': return `<g class="look">${E(40)}${E(54)}</g><path d="M45 ${Y(42)}q5-3 10 0" ${st} stroke-width="1.5"/><path class="tear" d="M41 ${Y(38)}q1.2 2.4 0 3.2q-1.2-.8 0-3.2z" fill="#7cc4ff"/>`;
    case 'cool': return `<path d="M37 ${Y(28.5)}h26v3.5q-.5 4.5-5 4.5h-2.5q-3.5 0-4-3.5h-3q-.5 3.5-4 3.5h-2.5q-4.5 0-5-4.5z" fill="#05080c" stroke="${C}" stroke-width="1"/><path d="M40 ${Y(30.5)}h3M54 ${Y(30.5)}h3" stroke="#fff" stroke-width=".8" opacity=".6"/><path d="M46 ${Y(40.5)}q5 2.5 9-1" ${st} stroke-width="1.5"/>`;
    case 'cold': return `<g class="look">${E(40)}${E(54)}</g><path class="chat" d="M44 ${Y(41)}l1.5-1.5 1.5 1.5 1.5-1.5 1.5 1.5 1.5-1.5 1.5 1.5 1.5-1.5 1.5 1.5" stroke="${C}" stroke-width="1.3" fill="none"/>`;
    case 'alert': return `<path d="M39 ${Y(26)}l7-1M61 ${Y(26)}l-7-1" ${st} stroke-width="1.4"/><g class="look"><rect class="ey" x="40" y="${Y(28.5)}" width="6.5" height="9.5" rx="3" fill="${C}"/><rect class="ey" x="53.5" y="${Y(28.5)}" width="6.5" height="9.5" rx="3" fill="${C}"/></g><path d="M47 ${Y(41.5)}h6" ${st} stroke-width="1.4"/>`;
    case 'yawn': return `<path d="M40 ${Y(32)}h6M54 ${Y(32)}h6" ${st}/><ellipse cx="50" cy="${Y(40)}" rx="3" ry="3.6" fill="${C}"/>`;
    default: return `<path d="M39 ${Y(27)}h7M54 ${Y(27)}h7" stroke="${C}" stroke-width="1.4" stroke-linecap="round" opacity=".7"/><g class="look">${E(40)}${E(54)}</g>${smile}`;
  }
}

/* ---------- Біп (SVG) ---------- */
function bipSVG(Lg, tc, uid, kind = 'bip') {
  const P = PAL[kind] || PAL.bip;
  const d = Lg - 24, Y = (n) => +(n - d).toFixed(1);
  const limb = (c, col) => `<path class="${c}" d="" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `<svg viewBox="0 ${-d} 100 ${140 + d}">
<defs><filter id="g${uid}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="1.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
<ellipse class="shd" cx="50" cy="129" rx="24" ry="3.4" fill="#000" opacity=".3"/>
<g class="all">
 <g class="arm arm-b">${limb('ab', P.limb)}<g class="hb"><path d="M27 ${Y(84)}h9v4l-2 4h-5l-2-4z" fill="${P.claw}"/></g></g>
 <g class="leg leg-b">${limb('lb', P.limb)}<g class="ftb"><rect x="0" y="119" width="15" height="9" rx="4.5" fill="${P.foot}"/></g></g>
 <g class="leg leg-f">${limb('lf', P.limb2)}<g class="ftf"><rect x="0" y="119" width="15" height="9" rx="4.5" fill="${P.foot2}"/></g></g>
 <g class="upper">
  <g class="torso">
   <rect class="neck" x="45" y="${Y(48)}" width="10" height="9" fill="${P.limb}"/>
   <rect x="29" y="${Y(55)}" width="42" height="43" rx="10" fill="${P.body}"/>
   <rect x="29" y="${Y(55)}" width="42" height="8" rx="4" fill="${P.top}"/>
   <rect x="31" y="${Y(57)}" width="5" height="36" rx="2.5" fill="#fff" opacity=".18"/>
   <g class="front chest">
    <rect x="36" y="${Y(64)}" width="28" height="21" rx="4" fill="${P.panel}"/>
    <path class="logoT" filter="url(#g${uid})" d="M45.5 ${Y(69.5)}h9v2.2h-3.4v8.3h-2.2v-8.3h-3.4z" fill="${tc}"/>
    <circle class="led1" cx="41" cy="${Y(91)}" r="2" fill="#ff5a5a"/><circle class="led2" cx="47" cy="${Y(91)}" r="2" fill="#ffc928"/><circle class="led3" cx="53" cy="${Y(91)}" r="2" fill="#49d16b"/>
   </g>
   <g class="rear"><rect x="37" y="${Y(65)}" width="26" height="22" rx="4" fill="${P.limb2}"/><path d="M42 ${Y(71)}h16M42 ${Y(76)}h16M42 ${Y(81)}h16" stroke="${P.limb}" stroke-width="2" stroke-linecap="round"/><g fill="${P.foot2}"><circle cx="33.5" cy="${Y(67)}" r="1.4"/><circle cx="66.5" cy="${Y(67)}" r="1.4"/><circle cx="33.5" cy="${Y(89)}" r="1.4"/><circle cx="66.5" cy="${Y(89)}" r="1.4"/></g></g>
   ${P.skirt ? `<path class="skirt" d="M30 ${Y(85)}h40l8 16H22z" fill="${P.skirt}"/><path d="M30 ${Y(85)}h40" stroke="${P.skirt2}" stroke-width="2"/>` : ''}
  </g>
  <g class="head">
   <g class="antg"><line x1="50" y1="${Y(18)}" x2="50" y2="${Y(9)}" stroke="${P.limb}" stroke-width="2.5"/>${P.bow ? `<path class="bow" d="M50 ${Y(8)}l-11-6v12zM50 ${Y(8)}l11-6v12z" fill="${P.bow}"/><circle class="ant" cx="50" cy="${Y(8)}" r="3.2" fill="${P.bow2}"/>` : `<circle class="ant" cx="50" cy="${Y(7)}" r="4" fill="#ff5a5a"/>`}</g>
   <rect class="ear1" x="23" y="${Y(27)}" width="6" height="13" rx="3" fill="${P.limb2}"/><rect class="ear2" x="71" y="${Y(27)}" width="6" height="13" rx="3" fill="${P.limb2}"/>
   <rect x="28" y="${Y(17)}" width="44" height="33" rx="11" fill="${P.top}"/>
   <rect x="31" y="${Y(18.5)}" width="22" height="3" rx="1.5" fill="#fff" opacity=".45"/>
   <g class="front scr"><rect x="33" y="${Y(22)}" width="34" height="23" rx="7" fill="${P.screen}"/>
   <g class="face"></g>
   <rect x="35" y="${Y(23.5)}" width="9" height="2" rx="1" fill="#fff" opacity=".12"/></g>
   <g class="rear"><rect x="36" y="${Y(25)}" width="28" height="18" rx="6" fill="${P.body}"/><path d="M42 ${Y(30)}h16M42 ${Y(34)}h16M42 ${Y(38)}h16" stroke="${P.limb}" stroke-width="1.8" stroke-linecap="round"/></g>
   <g class="cap"><path d="M30 ${Y(20)}q18-22 40 0z" fill="#5b7bd5"/><path d="M62 ${Y(8)}q14 3 14 18" stroke="#5b7bd5" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="76" cy="${Y(28)}" r="4" fill="#fff"/></g>
   <g class="xhat"><path d="M31 ${Y(16)}Q38 ${Y(-6)} 62 ${Y(-2)}Q76 ${Y(2)} 78 ${Y(14)}L69 ${Y(16)}Z" fill="#d62828"/><rect x="28" y="${Y(14)}" width="44" height="6" rx="3" fill="#fff"/><circle cx="78" cy="${Y(15)}" r="4" fill="#fff"/></g>
   <g class="sweat"><path d="M74 ${Y(20)}q2 4 0 5q-2-1 0-5z" fill="#7cc4ff"/></g>
  </g>
  <g class="scarf"><rect x="38" y="${Y(47)}" width="24" height="7" rx="3.5" fill="#e2483d"/><path d="M42 ${Y(47)}v7M48 ${Y(47)}v7M54 ${Y(47)}v7" stroke="#fff" stroke-width="1.2" opacity=".7"/><rect class="tail" x="53" y="${Y(51)}" width="6" height="15" rx="2" fill="#c73a30"/></g>
  <g class="umb"><path d="M29 ${Y(37)}V${Y(-4)}" stroke="#3a3f4a" stroke-width="1.6"/><path d="M-1 ${Y(-3)}Q29 ${Y(-26)} 59 ${Y(-3)}Q51.5 ${Y(-8)} 44 ${Y(-3)}Q36.5 ${Y(-8)} 29 ${Y(-3)}Q21.5 ${Y(-8)} 14 ${Y(-3)}Q6.5 ${Y(-8)} -1 ${Y(-3)}z" fill="#e2483d"/></g>
 </g>
 <g class="arm arm-f">${limb('af', P.limb2)}
  <g class="hf">
  <g class="torch"><rect x="65.5" y="${Y(86)}" width="6" height="11" rx="1.5" fill="#3a3f4a"/><rect x="64" y="${Y(95)}" width="9" height="5" rx="1.5" fill="#9aa3b2"/><rect x="65" y="${Y(99.5)}" width="7" height="1.6" fill="#fff6b0"/></g>
  <g class="p-can"><rect x="63" y="${Y(91)}" width="12" height="10" rx="2" fill="#49a35b"/><path d="M64 ${Y(99)}L57 ${Y(106)}" stroke="#49a35b" stroke-width="2.4" stroke-linecap="round"/><path d="M75 ${Y(92)}q4 4 0 8" stroke="#3b8a4b" stroke-width="1.8" fill="none"/><g class="drops" fill="#7cc4ff"><circle cx="56" cy="${Y(108)}" r="1.2"/><circle cx="55" cy="${Y(111)}" r="1"/></g></g>
  <g class="p-drv"><rect x="66.5" y="${Y(89)}" width="4" height="7" rx="1.5" fill="#ffc928"/><rect x="67.8" y="${Y(96)}" width="1.4" height="8" fill="#9aa3b2"/></g>
  <g class="p-cup"><rect x="70" y="${Y(83)}" width="9" height="10" rx="1.5" fill="#fff"/><rect x="77" y="${Y(84)}" width="2" height="8" fill="#8b5a2b"/><path d="M73 ${Y(83)}q2-4 4 0" stroke="#fff" stroke-width="1.5" fill="none"/><path class="steam" d="M82 ${Y(86)}q1 1 2 0t2 0M82 ${Y(89)}q1 1 2 0t2 0" stroke="#cfd6df" stroke-width="1" fill="none"/></g>
  <g class="p-book" transform="rotate(60 68.5 ${Y(88)})"><rect x="57" y="${Y(79)}" width="23" height="15" rx="1.5" fill="#2f6fb5"/><rect x="58.5" y="${Y(80.5)}" width="9.5" height="12" fill="#fff"/><rect x="69" y="${Y(80.5)}" width="9.5" height="12" fill="#f4f4f4"/><path d="M60 ${Y(84)}h6M60 ${Y(87)}h6M71 ${Y(84)}h6M71 ${Y(87)}h6" stroke="#9aa3b2" stroke-width=".8"/></g>
  <g class="p-broom"><rect x="67.5" y="${Y(88)}" width="2" height="30" fill="#a0703f"/><path d="M63 ${Y(118)}h11l3 10h-17z" fill="#e8b23a"/></g>
  <g class="p-iron"><rect x="66.5" y="${Y(89)}" width="4" height="8" rx="1.5" fill="#e2483d"/><rect x="67.8" y="${Y(97)}" width="1.4" height="7" fill="#9aa3b2"/><circle class="tip" cx="68.5" cy="${Y(105)}" r="1.3" fill="#ffd84d"/></g>
  <g class="p-brush"><rect x="67.6" y="${Y(88)}" width="1.8" height="12" fill="#8a5a3c"/><path d="M67 ${Y(100)}h3l-.5 4h-2z" fill="#ff6b9d"/></g>
  <g class="p-sign"><rect x="67.8" y="${Y(88)}" width="1.5" height="16" fill="#a0703f"/><g transform="rotate(180 68.5 ${Y(110)})"><rect x="55" y="${Y(103)}" width="27" height="14" rx="2" fill="#ffc928" stroke="#7a5600"/><text x="68.5" y="${Y(112.5)}" text-anchor="middle" font-size="8" font-weight="700" font-family="sans-serif" fill="#1a1300">!!!</text></g></g>
  <path d="M64 ${Y(84)}h9v4l-2 4h-5l-2-4z" fill="${P.claw}"/>
  </g>
 </g>
 <g class="sparks" fill="#ffe14d"><path d="M16 ${Y(46)}l6-9-2 7 6-1-7 10 2-7z"/><path d="M80 ${Y(36)}l6-9-2 7 6-1-7 10 2-7z"/><path d="M82 90l5-7-2 6 5-1-6 8 2-6z"/><path d="M14 90l5-7-2 6 5-1-6 8 2-6z"/></g>
 <g class="smoke" fill="#8b93a1"><circle cx="40" cy="${Y(14)}" r="4"/><circle cx="50" cy="${Y(8)}" r="5"/><circle cx="60" cy="${Y(14)}" r="3.5"/></g>
 <g class="zzz" fill="#9fb8e8" font-weight="700" font-family="sans-serif"><text x="68" y="${Y(18)}" font-size="10">z</text><text x="74" y="${Y(10)}" font-size="13">Z</text><text x="82" y="${Y(1)}" font-size="16">Z</text></g>
 <g class="notes" fill="#ffb52e" font-size="16"><text x="78" y="${Y(22)}">♪</text><text x="12" y="${Y(26)}">♫</text></g>
</g></svg>`;
}

/* ---------- стилі Біпа (рух рахує клас Buddy, тут лише дрібні ефекти) ---------- */
const BUDDY_CSS = `
.buddy{position:absolute;left:0;bottom:0;cursor:pointer;z-index:3;-webkit-tap-highlight-color:transparent}
.flip{width:100%;height:100%;transform-origin:50% 100%}
.buddy svg{width:100%;height:100%;overflow:visible;display:block}
.bubble{position:absolute;left:0;bottom:0;z-index:6;background:#fff;color:#111;border-radius:12px;padding:6px 10px;font-size:13px;line-height:1.3;max-width:210px;opacity:0;transition:opacity .2s;pointer-events:none;box-shadow:0 4px 14px rgba(0,0,0,.35);font-family:var(--paper-font-body1_-_font-family,system-ui,sans-serif)}
.bubble.show{opacity:1}
.puff{position:absolute;left:0;bottom:0;width:7px;height:7px;border-radius:50%;background:#cfc3ae;opacity:0;z-index:3;pointer-events:none;animation:puff .42s ease-out forwards}
@keyframes puff{0%{opacity:.75;transform:translate(var(--px),var(--py)) scale(.5)}100%{opacity:0;transform:translate(calc(var(--px) + var(--pd)),calc(var(--py) - 5px)) scale(1.3)}}
.rear,.torch,.cap,.xhat,.sweat,.scarf,.umb,.sparks,.smoke,.zzz,.notes,.p-can,.p-drv,.p-cup,.p-book,.p-broom,.p-sign,.p-iron,.p-brush{display:none}
.back .front,.back .hf>[class^="p-"],.back .torch{display:none!important}.back .rear{display:inline}
.prop-iron .p-iron,.prop-brush .p-brush,.prop-can .p-can,.prop-drv .p-drv,.prop-cup .p-cup,.prop-book .p-book,.prop-broom .p-broom,.prop-sign .p-sign{display:inline}
.wear-scarf .scarf,.wear-xhat .xhat{display:inline}
.wear-sweat .sweat{display:inline;animation:fall2 1.4s infinite}
.back .sweat{display:none!important}
.face .ey{transform-box:fill-box;transform-origin:center;transition:transform .05s linear}
.face.blk .ey{transform:scaleY(.08)}
.face .dots circle{animation:dotp 1.2s infinite}.face .dots circle:nth-child(2){animation-delay:.2s}.face .dots circle:nth-child(3){animation-delay:.4s}
@keyframes dotp{0%,60%,100%{opacity:.2}30%{opacity:1}}
.face .spin{transform-box:fill-box;transform-origin:center;animation:spin 1s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.face .beat{transform-box:fill-box;transform-origin:center;animation:beat .6s ease-in-out infinite alternate}
@keyframes beat{to{transform:scale(1.18)}}
.face .tear{animation:fall2 1.4s infinite}
@keyframes fall2{from{transform:translateY(0);opacity:1}to{transform:translateY(6px);opacity:0}}
.face .chat{animation:shake .12s infinite}
@keyframes shake{0%{transform:translate(-1px,0)}50%{transform:translate(1px,-.5px)}100%{transform:translate(-.5px,.5px)}}
.face .prog{transform-box:fill-box;transform-origin:left center;animation:prog 2.6s linear forwards}
@keyframes prog{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.ant{animation:antblink 1.6s infinite}
@keyframes antblink{0%,60%{opacity:1}70%,90%{opacity:.3}}
.led1{animation:antblink 2.1s infinite}.led2{animation:antblink 1.3s infinite .4s}.led3{animation:antblink 1.7s infinite .9s}
.logoT{animation:pulseT 2.6s ease-in-out infinite}
@keyframes pulseT{0%,100%{opacity:.65}50%{opacity:1}}
@keyframes flick{50%{opacity:.25}}
@keyframes rise{from{transform:translateY(0);opacity:.8}to{transform:translateY(-16px);opacity:0}}
@keyframes bob{to{transform:translateY(-2px)}}
.st-tired .logoT{animation-duration:5s;opacity:.5}
.st-shock svg{filter:drop-shadow(0 0 8px #ffe066)}
.st-shock .sparks{display:inline;animation:flick .1s infinite}
.st-shock .logoT{animation:flick .1s infinite}
.st-shock .ant{animation:antblink .12s infinite}
.st-dizzy .smoke{display:inline}
.st-dizzy .smoke circle{animation:rise 1.4s infinite}
.st-dizzy .smoke circle:nth-child(2){animation-delay:.45s}.st-dizzy .smoke circle:nth-child(3){animation-delay:.9s}
.st-dance .notes{display:inline}
.st-dance .notes text{animation:rise 1.2s infinite}
.st-dance .notes text:nth-child(2){animation-delay:.6s}
.st-dance .logoT{animation-duration:.38s}
.st-lie .cap,.st-sleep .cap{display:inline}.st-lie .xhat,.st-sleep .xhat{display:none}
.st-lie .ant,.st-lie .led1,.st-lie .led2,.st-lie .led3,.st-sleep .ant,.st-sleep .led1,.st-sleep .led2,.st-sleep .led3{animation:none;opacity:.25}
.st-lie .logoT,.st-sleep .logoT{animation-duration:5s}
.st-sleep .zzz{display:inline}
.st-sleep .zzz text{animation:rise 2s infinite}
.st-sleep .zzz text:nth-child(2){animation-delay:.7s}.st-sleep .zzz text:nth-child(3){animation-delay:1.4s}
.st-torch .torch{display:inline}
.st-water .drops circle{animation:drop .6s linear infinite}
.st-water .drops circle:nth-child(2){animation-delay:.3s}
@keyframes drop{from{transform:translate(0,0);opacity:1}to{transform:translate(-7px,3px);opacity:0}}
.st-solder .tip{animation:flick .15s infinite}
.st-drink .steam{animation:flick 1s infinite}
.st-umb .umb{display:inline}
@media (prefers-reduced-motion:reduce){.buddy *{animation-duration:0s!important;animation-iteration-count:1!important}}
`;

/* ---------- механіка руху ----------
   Стопи й долоні живуть у координатах сцени: поставлена стопа має сталу точку на підлозі,
   долоня — сталу точку на щаблі, а коліно й лікоть дораховуються (IK). Тому нічого не ковзає.
   Тіло, голова, антена й руки — на пружинах, тож запізнюються й догойдуються. */
const D2R = Math.PI / 180, PITCH = 9, HOLE = 22;
const mix = (a, b, t) => a + (b - a) * t;
const sm = (t) => { t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); };
class Spr {
  constructor(w, z) { this.w = w; this.z = z; this.x = 0; this.v = 0; }
  go(t, h, f = 0) { this.v += ((t - this.x) * this.w * this.w - 2 * this.z * this.w * this.v + f) * h; this.x += this.v * h; return this.x; }
  neg() { this.x = -this.x; this.v = -this.v; }
}
/* характер ходи: step — довжина кроку, lift — підйом стопи, lean — нахил, arm/el — руки, crouch — присід, duty — частка кроку на підлозі, hit — вага удару */
const GAIT = {
  norm: { step: 0.8, lift: 6.5, lean: 3.5, arm: 34, el: 20, crouch: 0.5, duty: 0.62, rock: 1.4, hit: 34, head: 0 },
  tired: { step: 0.66, lift: 2.4, lean: 8, arm: 12, el: 6, crouch: 3, duty: 0.74, rock: 2.4, hit: 26, head: 12 },
  dark: { step: 0.6, lift: 8.5, lean: 5, arm: 13, el: 34, crouch: 4.5, duty: 0.7, rock: 0.8, hit: 10, head: -2 },
};
const EZ = {
  pull: (q) => (q < 0.8 ? 1.05 * sm(q / 0.8) : 1.05 - 0.05 * sm((q - 0.8) / 0.2)),
  drop: (q) => (q < 0.6 ? 1.1 * (q / 0.6) * (q / 0.6) : 1.1 - 0.1 * sm((q - 0.6) / 0.4)),
  fall: (q) => q * q,
};
const trk = (x, z) => ({ x0: x, z0: z, s: [] });
const key = (T, t0, t1, x, z, o = {}) => { const L = T.s[T.s.length - 1]; T.s.push({ t0, t1, fx: L ? L.x : T.x0, fz: L ? L.z : T.z0, x, z, ax: o.ax || 0, az: o.az || 0, e: o.e || sm }); };
const at = (T, t, out) => {
  let r = null; for (let i = T.s.length - 1; i >= 0; i--) if (t >= T.s[i].t0) { r = T.s[i]; break; }
  if (!r) { out.x = T.x0; out.z = T.z0; out.mv = false; return out; }
  const q = clamp((t - r.t0) / (r.t1 - r.t0), 0, 1), e = r.e(q), b = q < 1 ? Math.sin(Math.PI * q) : 0;
  out.x = mix(r.fx, r.x, e) + r.ax * b; out.z = mix(r.fz, r.z, e) + r.az * b; out.mv = q < 1; return out;
};
const SITS = { sit: 1, read: 1, tv: 1, sleep: 1 };
const EMO = { happy: 'joy', love: 'love', wow: 'wow', alert: 'scare', think: 'think', dizzy: '' };

class Buddy {
  constructor(world, { base = 96, floor = 0, maxH = 0, kind = 'bip' } = {}) {
    this.kind = kind; this.pal = PAL[kind] || PAL.bip; this.pibK = kind === 'pib';
    this.world = world; this.base = base; this.floor = floor; this.lift = 0; this.liftV = 0; this.maxH = maxH; this.level = 1; this.range = null; this.climb = null;
    this.x = Math.max(4, (world.clientWidth || 300) / 2 - base / 2); this.v = 0; this.pv = 0; this.a = 0;
    this.wd = 1; this.vd = 1; this.tt = 9; this.by = 0.3; this.hz = 0.3;
    this.target = null; this.cb = null; this.speed = 52; this.pause = 2; this.state = 'idle'; this.s = 1; this.h = base * 1.4;
    this.prop = ''; this.wear = new Set(); this.mood = 'normal'; this.flashF = null; this.flashT = 0; this.faceName = '';
    this.lx = 0; this.ly = 0; this.tlx = 0; this.tly = 0; this.sacc = 1; this.look = null; this.moving = false;
    this.t = Math.random() * 50; this.st = 0; this.hold = 0; this.prep = 0; this.pr = 0; this.ready = false; this.mv = 0; this.rest = 0;
    this.ph = 0; this.lead = 0; this.gait = false; this.duty = 0.62; this.z = 0; this.jmp = null; this.spin = 0; this.lk = 0; this.sitK = 0; this.back = 0; this.backT = 0; this.kf = 0;
    this.F = { x: null, z: 0, p: 0, down: true, k: 0.5, sw: null, pose: false, to: 0, ro: 0 }; this.B = { x: null, z: 0, p: 0, down: true, k: 0.5, sw: null, pose: false, to: 0, ro: 0 };
    this.drop = 0; this.imp = new Spr(27, 0.36); this.tilt = new Spr(11, 0.36); this.hx = new Spr(9, 0.8); this.hd = new Spr(12, 0.32); this.hb = new Spr(30, 0.42);
    this.ant = new Spr(13, 0.11); this.sk = new Spr(13, 0.2); this.aF = new Spr(17, 0.6); this.eF = new Spr(17, 0.6); this.aB = new Spr(17, 0.6); this.eB = new Spr(17, 0.6);
    this.sq = 0; this.ws = 0; this.wsT = 2; this.fid = null; this.fidT = 4; this.em = null; this.blk = 2; this.blk2 = false; this.blkOn = 0; this.talkT = 0; this.steps = 0;
    this.P = {}; this.o1 = {}; this.g = { hF: { x: 68, y: 88, a: 0 }, hB: { x: 32, y: 88, a: 0 } }; this.obst = null; this.idleQ = 0;
    this.uid = Math.random().toString(36).slice(2, 8);
    this.el = document.createElement('div'); this.el.innerHTML = '<div class="flip"></div>'; this.flip = this.el.firstChild;
    this.bub = document.createElement('div'); this.bub.className = 'bubble'; this.bw = 120;
    world.append(this.el, this.bub); this.cls();
  }
  /* dir — куди дивиться; зміна напрямку запускає розворот, а не миттєве дзеркало */
  get dir() { return this.wd; }
  set dir(v) { v = v < 0 ? -1 : 1; if (v !== this.wd) { this.wd = v; this.tt = 0; this.ready = false; } }
  get W() { if (!(this.t - this._wt < 1) || !this._w) { this._w = this.world.clientWidth || 300; this._wt = this.t; } return this._w; }
  get u() { return this.base * this.s / 100; }
  get cx() { return this.x + this.base / 2; }
  shape(S) {
    this.Lg = S.leg; this.d = S.leg - 24; const d = this.d; this.Y = (n) => +(n - d).toFixed(1); this.L = S.leg + 9;
    this.flip.innerHTML = bipSVG(S.leg, this.kind === 'pib' ? this.pal.eye : (T_COL[S.tcol] || T_COL.cyan), this.uid, this.kind);
    const q = (s) => this.flip.querySelector(s); this.faceName = ''; this._a = {};
    this.n = { shd: q('.shd'), all: q('.all'), up: q('.upper'), head: q('.head'), scr: q('.scr'), chest: q('.chest'), ant: q('.antg'), skirt: q('.skirt'), tail: q('.tail'), e1: q('.ear1'), e2: q('.ear2'),
      af: q('.af'), ab: q('.ab'), hf: q('.hf'), hb: q('.hb'), lf: q('.lf'), lb: q('.lb'), ff: q('.ftf'), fb: q('.ftb'), armb: q('.arm-b'), armf: q('.arm-f'), legb: q('.leg-b') };
    this.faceEl = q('.face');
    this.h = this.base * (140 + d) / 100;
    this.s = S.size / 100; if (this.maxH) this.s = Math.min(this.s, this.maxH / this.h);
    this.el.style.width = this.base + 'px'; this.el.style.height = this.h + 'px'; this._tr = '';
    if (!this.climb) { this.F.x = this.B.x = null; }
    this.armTop(this.back > 0.5);
  }
  cls() {
    let c = 'buddy st-' + this.state + (this.prop ? ' prop-' + this.prop : '') + (this.back > 0.5 ? ' back' : '');
    this.wear.forEach((w) => { c += ' wear-' + w; });
    if (c !== this._c) { this._c = c; this.el.className = c; }
  }
  setState(s) {
    if (this.climb && s !== 'climb') { this.afterClimb = s; return; }
    if (s !== this.state) {
      this.st = 0; this.fid = null; this.fidT = 3 + Math.random() * 4; if (s !== 'idle' && s !== 'alert') this.em = null;
      this.state = s; if (s === 'flip') this.jump({ h: 44, spin: 1 });
      if (s === 'shelter' && !this.jmp) this.jump({ h: 16 });
    }
    this.cls();
  }
  setProp(p) { this.prop = p || ''; this.cls(); }
  setWear(w, on) { if (!!on === this.wear.has(w)) return; on ? this.wear.add(w) : this.wear.delete(w); this.cls(); }
  flash(f, ms) { this.flashF = f; this.flashT = performance.now() + ms; if (EMO[f]) this.emote(EMO[f], ms); }
  emote(k, ms) { if (this.climb || (this.state !== 'idle' && this.state !== 'alert')) return; this.em = { k, t: 0, d: Math.min(ms, 2600) / 1000 }; this.fid = null; }
  lookAt(x, ms = 2000, y = 0) { this.look = { x, y, t: performance.now() + ms, t0: 0 }; }
  seat(px) { return px - (30 + this.d) * this.u; }
  goTo(x, cb, speed) { const r = this.range || [2, this.W - this.base - 2]; this.target = clamp(x, r[0], r[1]); this.cb = cb || null; this.speed = speed || 52; }
  stop() { this.target = null; this.cb = null; this.wait = null; }
  say(t, ms = 3200) { this.bub.textContent = t; this.bw = this.bub.offsetWidth || 120; this.talkT = Math.min(1.6, t.length * 0.045); this.bub.classList.add('show'); clearTimeout(this.bt); this.bt = setTimeout(() => this.bub.classList.remove('show'), ms); }
  jump(o = {}) {
    if (this.climb || this.jmp || this.lk > 0.05) return false;
    if (SITS[this.state] || this.state === 'bike' || (this.state === 'shelter' && this.st > 0.1)) return false;
    this.jmp = { ph: 0, t: 0, h: (o.h || 22) * this.u, spin: o.spin || 0, D: o.D || 0, dir: o.dir || 0, run: o.run || 0 }; return true;
  }
  puffs(n) {
    if (this.world.childElementCount > 160) return;
    for (let i = 0; i < n; i++) {
      const e = document.createElement('i'); e.className = 'puff'; const sd = i % 2 ? 1 : -1;
      e.style.setProperty('--px', (this.cx + sd * (6 + i * 2) * this.u * 1.6 - 3).toFixed(0) + 'px'); e.style.setProperty('--py', (-(this.floor + this.lift) + 2).toFixed(0) + 'px'); e.style.setProperty('--pd', (sd * (6 + i * 2)) + 'px');
      this.world.insertBefore(e, this.el); setTimeout(() => e.remove(), 460);
    }
  }
  armTop(on) { const n = this.n; if (on) n.all.insertBefore(n.armb, n.armf); else n.all.insertBefore(n.armb, n.legb); }

  /* ---------- кадр: рівні підкроки, тож швидкість не залежить від частоти кадрів ---------- */
  update(dt, wander, wspeed) {
    if (this.F.x === null) this.plantHome();
    this.wander = wander; this.wspeed = wspeed;
    const n = Math.max(1, Math.ceil(dt * 100)), h = dt / n;
    for (let i = 0; i < n; i++) this.step(h);
    this.faceStep(dt);
    this.render();
  }
  step(h) {
    this.t += h; this.st += h; const M = this.M = this.state === 'tired' ? GAIT.tired : this.state === 'torch' ? GAIT.dark : GAIT.norm;
    /* лягти / встати, поверхня під ногами */
    const lie = this.state === 'lie' && this.st > 0.25 ? 1 : 0; this.lk = clamp(this.lk + (lie ? h / 0.8 : -h / 0.55), 0, 1);
    const lt = this.state === 'shelter' ? this.lift : this.lift; if (this.liftV !== lt) { const dl = lt - this.liftV; this.liftV = Math.abs(dl) < 0.05 ? lt : this.liftV + dl * Math.min(1, h * 9); }
    /* спиною до глядача */
    if (this.back !== this.backT) { const o = this.back > 0.5; this.back = clamp(this.back + Math.sign(this.backT - this.back) * h / 0.22, 0, 1); if ((this.back > 0.5) !== o) { this.cls(); this.armTop(!o); } }
    if (this.climb) this._climbStep(h);
    else { this._loco(h); this._turn(h); if (this.climb) return; this._feet(h); }
    this._body(h, M);
  }
  _loco(h) {
    if (this.jmp) { this._jumpStep(h); this.a += (0 - this.a) * Math.min(1, h * 20); return; }
    if (this.hold > 0) this.hold -= h;
    let des = 0; const A = 70 + this.speed * 2, D = 80 + this.speed * 1.8, stuck = this.hold > 0 || this.lk > 0.04 || this.sitK > 0.3;
    if (this.target !== null) {
      const dx = this.target - this.x, ad = Math.abs(dx), dir = Math.sign(dx) || 1, av = Math.abs(this.v);
      if (stuck) { /* спершу встати */ }
      else if (ad < 0.5 && av < 18) {
        this.x = this.target; this.v = 0; this.ready = false; this.prep = 0; const cb = this.cb; this.target = null; this.cb = null; cb && cb(); this.pv = 0; if (this.climb || this.jmp) return;
      } else if (av < 3 && !this.ready) {
        if (ad > 6) this.dir = dir;
        const turning = ad > 6 && (this.vd !== this.wd || this.by * this.wd < 0.2);
        if (!turning) { this.prep += h; if (ad < 9 || this.prep >= (this.speed > 80 ? 0.08 : this.state === 'tired' ? 0.26 : 0.15)) this.ready = true; }
      } else if (av > 3 && Math.sign(this.v) !== dir) { this.ready = false; this.prep = 0; }
      else { des = dir * Math.min(this.speed, Math.sqrt(2 * D * ad)); if (this.obst && av > 12 && this._hopOver(dir)) return; }
    } else {
      this.ready = false; this.prep = 0;
      const r = this.range || [2, this.W - this.base - 2];
      if (this.x < r[0] - 2 || this.x > r[1] + 2) this.goTo(clamp(this.x, r[0], r[1]), null, 60);
      else if (this.wander && Math.abs(this.v) < 1 && !stuck) {
        this.pause -= h;
        if (this.pause <= 0) {
          const ws = this.wspeed; this.pause = ws < 35 ? 3 + Math.random() * 4 : 2.5 + Math.random() * 4.5;
          let x = r[0] + Math.random() * (r[1] - r[0]); if (Math.abs(x - this.x) < 30) x = clamp(this.x + (Math.random() < 0.5 ? -1 : 1) * 60, r[0], r[1]);
          this.goTo(x, null, ws);
        }
      }
    }
    const slow = Math.abs(des) < Math.abs(this.v) || des * this.v < 0, lim = (slow ? D * 1.5 : A) * h;
    this.v += clamp(des - this.v, -lim, lim); if (des === 0 && Math.abs(this.v) < 0.5) this.v = 0;
    this.x += this.v * h;
    this.a += ((this.v - this.pv) / h - this.a) * Math.min(1, h * 28); this.pv = this.v;
  }
  /* перешкода на шляху (Пилько, відкритий люк): перестрибнути, якщо ціль далі за нею */
  _hopOver(dir) {
    const cx = this.cx, u = this.u, tx = this.target + this.base / 2;
    for (const o of this.obst(this) || []) {
      const near = dir > 0 ? o[0] - cx : cx - o[1], far = dir > 0 ? o[1] - cx : cx - o[0];
      if (near > 3 && near < 12 * u + 5 + Math.abs(this.v) * 0.1 && (dir > 0 ? tx - o[1] : o[0] - tx) > 9) {
        this.jump({ h: (o[2] + 7) / u, D: far + 11 * u + 5 + (o[3] || 0) * dir * 0.5, dir, run: 1 }); if (this.onHop) this.onHop(o[4]); return true;
      }
    }
    return false;
  }
  _jumpStep(h) {
    const J = this.jmp, G = 830 * this.u; J.t += h;
    if (J.ph === 0) {
      const pt = J.run ? 0.07 : 0.15; this.v *= Math.max(0, 1 - h * (J.run ? 2 : 14)); this.x += this.v * h;
      if (J.t >= pt && this.sitK < 0.3) {
        J.ph = 1; J.t = 0; J.vz = Math.sqrt(2 * G * J.h); J.T = 2 * J.vz / G; J.vx = J.D ? J.dir * clamp(J.D / J.T, 30, 190) : 0; this.v = J.vx; this.pv = this.v;
        this.F.down = this.B.down = false; this.F.sw = this.B.sw = null; this.gait = false; this.puffs(2);
      }
    } else {
      J.vz -= G * h; this.z += J.vz * h; this.x += J.vx * h;
      if (J.spin) this.spin = 360 * sm(clamp(J.t / J.T * 1.08 - 0.04, 0, 1)) * J.spin;
      if (this.z <= 0) {
        const hit = -J.vz / (150 * this.u + 1); this.z = 0; this.spin = 0; this.jmp = null; this.plantHome(); this.imp.v += 170 * clamp(hit, 0.6, 2.6); this.hd.v += 90; this.ant.v += 160 * (Math.random() < 0.5 ? -1 : 1);
        this.aF.v += 420; this.aB.v -= 420; this.sk.v += 60; this.puffs(4); this.ready = this.target !== null && Math.sign(this.target - this.x) === Math.sign(this.v); this.pv = this.v; if (!this.ready) this.v = 0;
      }
    }
  }
  _turn(h) {
    const k = this.speed > 80 && this.target !== null ? 1.9 : this.state === 'tired' ? 0.65 : 1; this.tt += h * k;
    const mag = Math.abs(this.v) > 6 || this.prep > 0 ? 1 : 0.3, now = performance.now(), L = this.look && this.look.t > now ? this.look : null;
    let hy = this.wd * mag;
    if (L) { L.t0 += h; const rel = clamp((L.x - this.cx) / 60, -1, 1); if (L.t0 > 0.14) hy = Math.abs(this.v) > 6 ? this.wd * mix(1, rel * this.wd, 0.5) : rel; if (L.t0 > 0.5 && rel * this.wd < -0.45 && this.target === null && this.state === 'idle' && !this.jmp) this.dir = -this.wd; }
    else if (this.fid && this.fid.k === 'look') hy = Math.sin(this.fid.t * 2.6) * 1;
    const go = (c, t, r) => c + clamp(t - c, -r * h, r * h);
    if (this.tt > 0.07) this.hz = go(this.hz, hy, 9 * k);
    if (this.tt > 0.17) {
      this.by = go(this.by, this.wd * mag, 7.5 * k);
      if (this.vd !== this.wd && this.by * this.wd >= 0) this.mirror();
    }
  }
  /* зміна дзеркала саме в мить, коли робот стоїть лицем: стопи, руки й нахил лишаються на своїх місцях */
  mirror() {
    this.vd = this.wd; const f = this.F; this.F = this.B; this.B = f; [this.F, this.B].forEach((q) => { q.to = -q.to; q.p = -q.p * 0.3; });
    [['aF', 'aB'], ['eF', 'eB']].forEach(([a, b]) => { const q = this[a]; this[a] = this[b]; this[b] = q; this[a].neg(); this[b].neg(); });
    this.tilt.neg(); this.hx.neg(); this.hd.neg(); this.ant.neg(); this.sk.neg(); this.lx = -this.lx; this.kf = -this.kf; this.lead = 1 - this.lead; this.steps = 2;
  }
  sep() { return 5.5 * (1 - 0.5 * Math.abs(this.by)); }
  home(i) { return this.cx + this.vd * (i ? -1 : 1) * this.sep() * this.u; }
  plantHome() { [this.F, this.B].forEach((f, i) => { Object.assign(f, { x: this.home(i), z: 0, p: 0, down: true, k: 0.4, sw: null, pose: false }); }); }
  /* ---------- стопи ---------- */
  _feet(h) {
    const u = this.u, Lp = this.L * u, cx = this.cx, av = Math.abs(this.v), sv = Math.sign(this.v) || this.vd, M = this.M, FB = [this.F, this.B], P = this.P;
    if (this.jmp && this.jmp.ph === 1) {
      const J = this.jmp, r = J.vz / Math.sqrt(2 * 830 * u * J.h);
      FB.forEach((f, i) => {
        const tk = (J.spin ? 9 : J.run ? 10 : 5) * Math.sqrt(Math.max(0, 1 - r * r)), sp = J.run ? (i ? -11 : 9) * (1 - Math.abs(r) * 0.4) : 0;
        f.x = mix(f.x + J.vx * h, this.home(i) + this.vd * sp * u, Math.min(1, h * 16)); f.z += (tk * u - f.z) * Math.min(1, h * 18); f.p += ((r > 0 ? 24 * r : 0) - f.p) * Math.min(1, h * 16); f.ro = 0;
      }); return;
    }
    const pose = [P.fF, P.fB];
    if (av > 5 && !pose[0] && !pose[1]) {
      const fr = this.froude = av / Lp, run = sm((fr - 3.9) / 2.2), pk = this.pibK ? 0.9 : 1;
      const lam = clamp(M.step * pk * Lp * Math.sqrt(fr / 2.8), 0.3 * Lp, 1.35 * Lp), T = clamp(2 * lam / av, 0.27, 1.15);
      this.duty = mix(M.duty, 0.4, run); this.run = run;
      if (!this.gait) { this.gait = true; const rf = (this.F.x - cx) * sv, rb = (this.B.x - cx) * sv; this.lead = rf <= rb ? 0 : 1; if (!FB[this.lead].down && FB[1 - this.lead].down) { /* уже в повітрі */ } else if (!FB[1 - this.lead].down) this.lead = 1 - this.lead; this.ph = this.duty; FB.forEach((f) => { f.pp = null; }); }
      this.ph = (this.ph + h / T) % 1;
      for (let i = 0; i < 2; i++) {
        const f = FB[i], p = (this.ph + (i === this.lead ? 0 : 0.5)) % 1, wrap = f.pp != null && p < f.pp; f.pp = p; f.sw = null; f.pose = false;
        if (f.down) {
          f.k = clamp(p / this.duty, 0, 1);
          if (p >= this.duty || wrap && f.k < 0.2 && (cx - f.x) * sv > Lp * 0.55) { f.down = false; f.x0 = f.x; f.z0 = 0; f.p0 = f.p; f.q = 0; }
          else { const st = clamp(lam / (0.8 * Lp), 0.3, 1.1) * (M === GAIT.tired ? 0.55 : 1); f.p = f.k < 0.14 ? -13 * st * (1 - f.k / 0.14) : f.k > 0.58 ? 34 * st * Math.pow((f.k - 0.58) / 0.42, 1.5) : 0; }
        }
        if (!f.down) {
          if (f.q == null || f.x0 == null) { f.q = 0; f.x0 = f.x; f.z0 = f.z; f.p0 = f.p; }
          const st = clamp(lam / (0.8 * Lp), 0.3, 1.1), q = wrap ? 1 : (f.q = Math.max(f.q, clamp((p - this.duty) / (1 - this.duty), 0, 1)));
          const xl = cx + this.v * ((1 - q) * (1 - this.duty) * T + T * this.duty * 0.5) + this.vd * (i ? -1 : 1) * this.sep() * u;
          f.x = mix(f.x0, xl, sm(q)); f.z = f.z0 * (1 - q) + mix(M.lift, 11, run) * (this.pibK ? 1.15 : 1) * u * Math.sin(Math.PI * Math.pow(q, 0.85)); f.p = mix(f.p0, -13 * st, sm(q * 1.15)); f.to += (Math.abs(this.by) * 2.2 - f.to) * Math.min(1, h * 14);
          if (wrap) { f.down = true; f.z = 0; f.k = 0; f.q = null; f.x0 = null; this._hit(mix(1, 1.7, run)); }
        }
      }
      return;
    }
    /* стоїмо: дотягнути ноги під себе короткими кроками */
    if (this.gait) { this.gait = false; FB.forEach((f, i) => { if (!f.down) f.sw = { q: clamp((f.q || 0) * 0.8, 0, 0.7), d: 0.2, x0: f.x, z0: f.z, p0: f.p, l: 1.5 }; f.q = null; f.x0 = null; }); }
    this.run = 0;
    let busy = false;
    FB.forEach((f, i) => {
      const o = pose[i];
      if (o) { f.pose = true; f.down = false; f.sw = null; const r = Math.min(1, h * (o[3] || 16)); f.x = mix(f.x, cx + this.vd * o[0] * u, r); f.z = mix(f.z, o[1] * u, r); f.p = mix(f.p, o[2] || 0, r); busy = true; return; }
      if (f.pose) { f.pose = false; f.sw = { q: 0, d: 0.2, x0: f.x, z0: f.z, p0: f.p, l: 1 }; }
      if (!f.down && !f.sw) f.sw = { q: 0, d: 0.16, x0: f.x, z0: f.z, p0: f.p, l: 1 };
      if (f.sw) {
        const w = f.sw; w.q += h / w.d; const q = Math.min(1, w.q); f.x = mix(w.x0, this.home(i), sm(q)); f.z = w.z0 * (1 - sm(q)) + w.l * u * Math.sin(Math.PI * q); f.p = w.p0 * (1 - q) * (1 - q); f.to += ((Math.abs(this.by) > 0.6 ? 2.2 * Math.abs(this.by) : 0) - f.to) * Math.min(1, h * 16);
        if (q >= 1) { f.down = true; f.z = 0; f.p = 0; f.k = 0.4; f.sw = null; this._hit(0.45); } else busy = true;
      }
    });
    if (!busy && !this.jmp) {
      const df = Math.abs(this.F.x - this.home(0)), db = Math.abs(this.B.x - this.home(1)), i = this.steps ? (this.steps % 2 ? 1 : 0) : df >= db ? 0 : 1, f = FB[i];
      if (this.steps || Math.max(df, db) > 0.9 || Math.abs(f.to) > 0.4 && Math.abs(this.by) < 0.4 && this.rest > 0.25) {
        if (this.steps) this.steps--; f.down = false; f.sw = { q: 0, d: this.state === 'tired' ? 0.24 : 0.15, x0: f.x, z0: 0, p0: f.p, l: this.state === 'tired' ? 2 : 4 };
      }
    }
    FB.forEach((f) => { if (f.down) f.p *= Math.max(0, 1 - h * 14); });
  }
  _hit(k) { const M = this.M; this.imp.v += M.hit * k * (this.pibK ? 0.7 : 1); this.hd.v += 26 * k; this.ant.v += 85 * k * (this.ph < 0.5 ? 1 : -1); this.sk.v += 26 * k * (this.ph < 0.5 ? 1 : -1); }

  /* ---------- пози ---------- */
  _pose(h) {
    const P = this.P, s = this.st, T = this.t, sn = Math.sin, d = this.d, Yy = (n) => n - d, S = this.state;
    P.aF = -2; P.eF = -3; P.aB = 2; P.eB = 3; P.hF = P.hB = null; P.hr = null; P.drop = 0; P.tilt = 0; P.head = 0; P.hx = 0; P.sq = 0; P.sF = 1; P.sB = 1; P.shake = 0; P.fF = P.fB = null; P.w = 17; P.sit = 0; P.kF = 1; P.kB = 1; P.dr = 26; P.hy = 0;
    const sit = (tw) => { P.sit = 1; P.dr = 8; P.drop = this.Lg + 3; P.fF = [27 + sn(tw * 1.7) * 1.2, 1, -26 + sn(tw * 2.1) * 9, 9]; P.fB = [20, 0.5, -16 + sn(tw * 1.3 + 2) * 6, 9]; P.sq = sn(T * 2.1) * 0.012; };
    switch (S) {
      case 'alert': P.drop = 2.5; P.tilt = 3; P.aF = -18; P.eF = -45; P.aB = 14; P.eB = 40; break;
      case 'lie': P.aF = -7; P.aB = 7; P.sq = sn(T * 1.7) * 0.022; P.fF = [5.5, 0, 14, 12]; P.fB = [-5.5, 0, 14, 12]; if ((T % 17) < 0.5) { P.shake = 0.6; P.aF = -30; } break;
      case 'sleep': sit(0); P.head = 13 + sn(T * 1.6) * 4; P.sq = sn(T * 1.6) * 0.02; P.aF = -14; P.aB = 10; break;
      case 'read': sit(T); P.aF = -26; P.eF = -34; P.aB = -14; P.eB = -42; P.head = 7 + sn(T * 0.8) * 4; if ((s % 3.4) > 3) { P.eF = -52; P.eB = -70; } break;
      case 'sit': sit(T); P.tilt = -7; P.aB = 26; P.eB = 6; P.aF = -22; P.eF = -20; P.head = sn(T * 0.9) * 6; break;
      case 'tv': sit(T * 0.6); P.aF = -24; P.eF = -28; P.aB = 12; P.eB = -30; P.head = sn(T * 0.7) * 3 - 3; if ((s % 5) > 4.2) { P.drop -= 2.5; P.head = 6 * sn(T * 16); } break;
      case 'shelter': {
        P.sit = this.z > 0.5 || s < 0.3 ? 0 : 1; P.sq = sn(T * 2) * 0.012; P.aF = -16; P.eF = 24; P.aB = 16; P.eB = -24; P.tilt = 2; P.head = sn(T * 0.8) * 5;
        if (!this.jmp) { P.drop = 0; const zl = Math.max(0, -this.liftV / this.u); P.fF = [6, zl + 0.5 + 1.2 * sn(T * 3.1), 12 * sn(T * 3.1) + 6, 10]; P.fB = [-6, zl + 0.5 - 1.2 * sn(T * 3.1), -12 * sn(T * 3.1) + 6, 10]; } break;
      }
      case 'torch': P.aF = -64 + sn(T * 1.4) * 9; P.eF = -28 + sn(T * 2.3) * 6; P.sF = 0.12; P.sB = 0.7; P.aB = 10; P.eB = 26; P.drop = 3; P.tilt = 2; P.head = sn(T * 0.9) * 5; break;
      case 'warn': P.aF = -163 + sn(T * 10) * 9; P.eF = -4; P.sF = 0; P.aB = 12; break;
      case 'umb': P.aB = 172 + sn(T * 2) * 3; P.eB = 4; P.sB = 0; P.head = sn(T * 1.7) * 4; break;
      case 'shock': P.aF = -128 + sn(T * 61) * 14; P.eF = -40 + sn(T * 47) * 22; P.aB = 128 + sn(T * 53) * 14; P.eB = 40 + sn(T * 57) * 22; P.shake = 2.2; P.drop = 3; P.head = sn(T * 70) * 7; P.w = 40; P.fF = [11, 0, sn(T * 60) * 8, 30]; P.fB = [-11, 0, sn(T * 50) * 8, 30]; P.kB = -1; break;
      case 'dizzy': P.tilt = 8 * sn(T * 3.4); P.hx = 3.5 * sn(T * 3.4 + 1); P.head = 13 * sn(T * 3.4 - 0.9); P.drop = 2.5 + 1.5 * sn(T * 6.8); P.aF = -10 - 14 * sn(T * 3.4); P.aB = 10 - 14 * sn(T * 3.4); break;
      case 'dance': {
        const b = T * Math.PI / 0.38, c = Math.abs(sn(b)), l = sn(b) > 0; P.drop = 5.5 - 8 * c; P.hx = 3.5 * sn(b); P.tilt = 5 * sn(b); P.head = -8 * sn(b); P.w = 30; P.kB = -1;
        const q = Math.floor(s / 1.52) % 3; if (q === 0) { P.aF = -150 + 24 * sn(b); P.eF = -18; P.aB = 150 + 24 * sn(b); P.eB = 18; } else if (q === 1) { P.aF = -70 - 40 * sn(b); P.eF = -70; P.aB = 70 - 40 * sn(b); P.eB = 70; } else { P.hF = [82, Yy(80)]; P.hB = [18, Yy(80)]; P.aF = null; }
        if (l) P.fF = [8, 7 * c, 14 * c, 34]; else P.fB = [-8, 7 * c, 14 * c, 34]; break;
      }
      case 'paint': P.aF = -58 + sn(T * 2.1) * 12; P.eF = -38 + sn(T * 6.2) * 16; P.head = -4 + sn(T * 1.3) * 4; P.tilt = 2 + sn(T * 2.1) * 2; P.aB = 8; P.eB = -14; P.w = 24; if ((s % 3.6) > 2.9) { P.tilt = -5; P.head = 9; P.aF = -30; } break;
      case 'solder': P.tilt = 8; P.head = 9; P.drop = 2; P.aF = -30 + sn(T * 3) * 4; P.eF = -50 + sn(T * 9) * 5; P.aB = -18; P.eB = -34; P.w = 28; break;
      case 'bike': {
        const w = T * 8.5; P.sit = 0.2; P.drop = -(18 / this.u - (30 + d)); P.aF = -52; P.eF = -20; P.aB = -40; P.eB = -26; P.tilt = 9 + sn(w * 2) * 1.6; P.head = -6 + sn(w) * 3; P.hx = sn(w) * 1.3; const r = 4.6, cz = 8;
        P.fF = [5 + r * Math.cos(w), cz + r * sn(-w), 10 * sn(w), 40]; P.fB = [5 - r * Math.cos(w), cz - r * sn(-w), -10 * sn(w), 40]; break;
      }
      case 'water': P.aF = -34 + sn(T * 2.6) * 7; P.eF = -36 + sn(T * 2.6 + 0.6) * 6; P.tilt = 7; P.head = 6; P.drop = 1.5; P.aB = 12; break;
      case 'fix': { const c = Math.max(0, sn(T * 5)); P.aF = -112; P.eF = -34 + c * 16 * sn(T * 26); P.tilt = 3; P.head = -7; P.w = 34; P.aB = 10; P.eB = 20; if ((s % 2.6) > 2.1) { P.tilt = -4; P.head = 8; P.aF = -80; } break; }
      case 'drink': { const q = s % 2.4, k = sm((q - 0.5) / 0.35) * (1 - sm((q - 1.7) / 0.35)); P.aF = null; P.hF = [mix(80, 69, k), Yy(mix(74, 54, k))]; P.hr = mix(-92, -138, k); P.head = -9 * k; P.tilt = -5 * k; P.aB = 6; break; }
      case 'squat': { const k = (1 - Math.cos(T * 6.6)) / 2; P.drop = 13 * k; P.kB = -1; P.aF = -88 * mix(0.25, 1, k); P.aB = 88 * mix(0.25, 1, k); P.head = -4 * k; P.sq = -0.02 * k; break; }
      case 'sweep': { const k = sn(T * 6); P.aF = -15 - 15 * k; P.eF = -4 - 4 * k; P.sF = 0; P.aB = -20 - 12 * k; P.eB = -26; P.sB = 0; P.tilt = 5 + 4 * k; P.head = 5; P.hx = 2 * k; break; }
      case 'wave': P.aF = -132 + sn(T * 3) * 4; P.eF = -30 + sn(T * 15) * 30; P.w = 30; P.tilt = -3; P.head = 7 * sn(T * 5); P.hx = -1.5; P.aB = 26; P.eB = -70; break;
      case 'stretch': { const k = sm(s / 0.7) * (1 - sm((s - 2.3) / 0.5)); P.aF = mix(-6, -174, k); P.aB = mix(6, 174, k); P.eF = -10 * k; P.eB = 10 * k; P.drop = -3 * k; P.sq = 0.05 * k; P.tilt = -5 * k + 4 * k * sn(s * 3.4); P.head = -8 * k; P.fF = k > 0.05 ? [5.5, 0, 24 * k, 30] : null; P.fB = k > 0.05 ? [-5.5, 0, 24 * k, 30] : null; break; }
      case 'kick': {
        const a = sm(s / 0.1) * (1 - sm((s - 0.1) / 0.08)), b = sm((s - 0.12) / 0.06) * (1 - sm((s - 0.3) / 0.25)); if (s < 0.55) P.fF = [5.5 - 16 * a + 25 * b, 5 * a + 9 * b, 24 * a - 26 * b, 60]; P.tilt = 4 * a - 9 * b; P.aF = 40 * b - 20 * a; P.aB = -46 * b; P.w = 30; if (s > 0.7) { P.aF = -150; P.aB = 150; P.drop = 2 * Math.abs(sn(T * 9)); } break;
      }
      case 'shiver': P.shake = 0.9; P.aF = null; P.hF = [57, Yy(74)]; P.hB = [43, Yy(70)]; P.drop = 3.5; P.head = 5 + sn(T * 40) * 1.5; P.sq = -0.02; break;
      case 'flip': P.aF = -120; P.eF = -50; P.aB = 120; P.eB = 50; break;
      default: break;
    }
    if (S === 'idle' || S === 'tired') this._idle(P, h);
    if (S === 'torch' && this.mv < 0.2) { P.head += sn(T * 1.3) * 5; P.tilt += 2; }
    if (this.em) this._emo(P, h);
    if (this.talkT > 0) { this.talkT -= h; P.head += sn(T * 15) * 2.4; P.drop += 0.5 * sn(T * 15); }
    if (P.hF) { this._ikA(P.hF[0] - 68.5, P.hF[1] - 63.5 + d, 1, this.o1); P.aF = this.o1.a; P.eF = this.o1.e; }
    if (P.hB) { this._ikA(P.hB[0] - 31.5, P.hB[1] - 63.5 + d, -1, this.o1); P.aB = this.o1.a; P.eB = this.o1.e; }
    return P;
  }
  /* стоїть, але живий: дихає, переминається, озирається, чухає потилицю */
  _idle(P, h) {
    const T = this.t, sn = Math.sin, td = this.state === 'tired', d = this.d, Yy = (n) => n - d, r = 1 - this.mv;
    P.sq = sn(T * (td ? 1.5 : 2.4)) * (td ? 0.024 : 0.017) * r;
    if (td) { P.drop = 2.5; P.tilt = 6; P.head = 13 + sn(T * 1.5) * 2; P.aF = -9; P.aB = -3; if ((T % 9) > 7.2 && r > 0.8) { P.aF = null; P.hF = [64, Yy(24)]; P.head = 4; } }
    if (r < 0.9) { this.fid = null; return; }
    this.wsT -= h; if (this.wsT <= 0) { this.wsT = 2.2 + Math.random() * 3.5; this.ws = this.ws ? 0 : (Math.random() < 0.5 ? -1 : 1); }
    P.hx += this.ws * 2.6; P.tilt -= this.ws * 1.6; P.head += this.ws * 2.4;
    if (this.em || td) return;
    if (!this.fid) { this.fidT -= h; if (this.fidT <= 0) { const l = this.pibK ? ['look', 'sway', 'bow', 'tap', 'look', 'hip', 'toes'] : ['look', 'scratch', 'rock', 'tap', 'look', 'neck', 'hip']; let k = rnd(l); if (k === this.fidL) k = rnd(l); this.fidL = k; this.fid = { k, t: 0, d: { look: 2.4, scratch: 1.9, rock: 2.2, tap: 1.8, neck: 2, hip: 3, sway: 2.6, bow: 1.8, toes: 1.5 }[k] }; } return; }
    const f = this.fid; f.t += h; if (f.t > f.d) { this.fid = null; this.fidT = 3.5 + Math.random() * 6; return; }
    const w = sm(f.t / 0.25) * (1 - sm((f.t - f.d + 0.25) / 0.25)), t = f.t;
    if (f.k === 'scratch') { P.aF = null; P.hF = [73 + sn(t * 26) * 2.2, Yy(24) + sn(t * 26) * 1.6]; P.head = -9 * w; P.w = 26; P.tilt -= 2 * w; }
    else if (f.k === 'bow') { P.aF = null; P.hF = [62 + sn(t * 11) * 2.5, Yy(13)]; P.head = 7 * w; P.w = 24; }
    else if (f.k === 'rock') { const k = sn(t * 5.6) * w; P.tilt = 6 * k; P.fF = [5.5, 0, 17 * k, 30]; P.fB = [-5.5, 0, 17 * k, 30]; P.hx = 2.5 * k; }
    else if (f.k === 'toes') { const k = Math.abs(sn(t * 4.2)) * w; P.drop = -3.5 * k; P.fF = [5.5, 0, 26 * k, 30]; P.fB = [-5.5, 0, 26 * k, 30]; P.aF = -20 * k; P.aB = 20 * k; }
    else if (f.k === 'tap') { P.fF = [7, 0, -16 * Math.max(0, sn(t * 15)) * w, 40]; P.aF = null; P.hF = [80, Yy(82)]; P.head = 5 * w; }
    else if (f.k === 'neck') { P.head = 15 * sn(t * 3.2) * w; }
    else if (f.k === 'hip') { P.aF = null; P.hF = [74, Yy(86)]; P.hB = [26, Yy(86)]; P.tilt -= 2 * w; P.head = 4 * sn(t * 2); }
    else if (f.k === 'sway') { const k = sn(t * 4.8) * w; P.hx = 4 * k; P.tilt = -3.5 * k; P.head = 6 * k; P.aF = -22; P.aB = 22; P.kB = -1; this.sk.v += k * h * 260; }
  }
  _emo(P, h) {
    const e = this.em, T = this.t, sn = Math.sin, Yy = (n) => n - this.d; e.t += h; if (e.t > e.d || this.mv > 0.5) { this.em = null; return; }
    const w = sm(e.t / 0.14) * (1 - sm((e.t - e.d + 0.25) / 0.25)); if (w < 0.03) return; P.w = 24;
    if (e.k === 'joy') { P.aF = -148 + 14 * sn(T * 13); P.eF = -16; P.aB = 148 + 14 * sn(T * 13); P.eB = 16; P.drop = (4 - 6 * Math.abs(sn(T * 6.5))) * w; P.head = 6 * sn(T * 6.5) * w; P.kB = -1; }
    else if (e.k === 'love') { P.aF = null; P.hF = [57, Yy(72)]; P.hB = [43, Yy(72)]; P.head = 9 * sn(T * 4) * w; P.hx = 3 * sn(T * 4) * w; P.tilt = -3 * sn(T * 4) * w; }
    else if (e.k === 'wow') { P.aF = -42; P.eF = -48; P.aB = 42; P.eB = 48; P.tilt = -7 * w; P.head = -5 * w; P.drop = -1.5 * w; P.hx = -2.5 * w; }
    else if (e.k === 'scare') { P.aF = null; P.hF = [71, Yy(50)]; P.hB = [29, Yy(50)]; P.tilt = -9 * w; P.drop = 5 * w; P.shake = 0.8 * w; P.head = -4 * w; P.kB = -1; }
    else if (e.k === 'think') { P.aF = null; P.hF = [60, Yy(54)]; P.hB = [57, Yy(78)]; P.head = 10 * w; P.tilt = 3 * w; }
    else if (e.k === 'look') { P.tilt = 9 * w; P.head = 8 * w; P.drop = 1.5 * w; P.aF = null; P.hF = [80, Yy(82)]; P.aB = 24; P.hx = 3 * w; }
  }
  _ikA(dx, dy, side, o) {
    const D = Math.max(3, Math.hypot(dx, dy)), r = clamp(D, 1, 24.4), tt = Math.atan2(-dx, dy) / D2R, al = Math.acos(clamp((144 + r * r - 156.25) / (24 * r), -1, 1)) / D2R;
    const c1 = tt + al, c2 = tt - al, e1 = -Math.sin(c1 * D2R) * side, e2 = -Math.sin(c2 * D2R) * side; let a = e1 > e2 ? c1 : c2;
    const ex = -Math.sin(a * D2R) * 12, ey = Math.cos(a * D2R) * 12, tx = dx * r / D, ty = dy * r / D; let b = Math.atan2(-(tx - ex), ty - ey) / D2R;
    if (side > 0) { while (a > 95) a -= 360; while (a < -265) a += 360; } else { while (a < -95) a += 360; while (a > 265) a -= 360; }
    let e = b - a; while (e > 180) e -= 360; while (e < -180) e += 360; o.a = a; o.e = e; o.k = Math.max(1, D / 24.5); return o;
  }

  /* ---------- тіло на пружинах ---------- */
  _body(h, M) {
    const P = this._pose(h), u = this.u, av = Math.abs(this.v), vl = this.v * this.vd, al = this.a * this.vd, run = this.run || 0, C = this.climb;
    this.mv += ((av > 5 || (this.jmp && this.jmp.ph) ? 1 : 0) - this.mv) * Math.min(1, h * 9); this.rest = av < 1 && !this.jmp ? this.rest + h : 0;
    this.sitK += ((P.sit || 0) - this.sitK) * Math.min(1, h * (P.sit ? 8 : 6)); this.pr += ((this.prep > 0 && !this.ready ? 1 : 0) - this.pr) * Math.min(1, h * 26);
    let drop = P.drop, tilt = P.tilt, head = P.head, aF = P.aF, eF = P.eF, aB = P.aB, eB = P.eB;
    if (C) { drop = 0; tilt = C.tilt || 0; head = -tilt * 0.6 + (C.up ? -3 : 4); }
    else {
      const w = this.mv, J = this.jmp, Lp = this.L * u;
      if (w > 0.02 && !J) {
        const rf = clamp((this.F.x - this.cx) * this.vd / (Lp * 0.6), -1.1, 1.1), rb = clamp((this.B.x - this.cx) * this.vd / (Lp * 0.6), -1.1, 1.1);
        const am = mix(M.arm, 52, run) * (this.pibK ? 0.8 : 1) * w, el = mix(M.el, 78, run) * w;
        aF = mix(aF + am * rf * P.sF, aF, 0); eF -= P.sF * (el * (0.65 - 0.35 * rf)); aB = mix(aB, -aB * 0.5, P.sB * w) + am * rb * P.sB; eB = mix(eB, -(el * (0.65 - 0.35 * rb)), P.sB * w);
        drop += (M.crouch + run * 2.2) * w; if (run > 0.05) drop += run * 3 * Math.cos(4 * Math.PI * (this.ph - this.duty / 2)) * w;
        tilt += (mix(M.lean, 11, run) * Math.sign(vl) * Math.min(1, av / 30) + M.rock * Math.sin(4 * Math.PI * this.ph)) * w + (this.pibK ? 2.4 * Math.sin(2 * Math.PI * this.ph) * w : 0);
        head += M.head * w - (M === GAIT.tired ? 6 : 0) * w;
      }
      if (this.pr > 0.02) { const r = this.pr * (this.speed > 80 ? 1.3 : 1); drop += 6 * r; tilt -= 6 * r; if (P.sF) aF += 16 * r; aB += 16 * r; }
      if (J) {
        if (J.ph === 0) { const r = sm(J.t / 0.14); drop += (J.spin ? 11 : J.h / u > 18 ? 9 : 6) * r; tilt += 5 * r; aF = mix(aF, 32, r); aB = mix(aB, J.run ? 32 : -32, r); eF = eB = 0; }
        else { const r = J.vz / Math.sqrt(2 * 830 * u * J.h); drop = 0; P.sq = 0.09 * Math.abs(r) - 0.02; if (J.run) { aF = -96; eF = -20; aB = 70; eB = 0; tilt = 8 * r; } else if (!J.spin) { aF = mix(-62, -128, sm(0.5 - r * 0.5 + 0.2)); aB = -aF; eF = -14; eB = 14; } }
      }
      tilt += clamp(al * 0.045, -11, 11) * (this.speed > 80 ? 0.8 : 1);
      /* скільки треба присісти, щоб опорні ноги дістали до підлоги */
      if (!P.sit && !(J && J.ph)) {
        const Lm = this.L * 1.02; let need = 0;
        for (const [f, sd] of [[this.F, 1], [this.B, -1]]) if (f.down) { const a = this._ankle(f), dx = 50 + this.vd * (f.x - this.cx) / u + a[0] - (50 + sd * this.sep() + this.hx.x), hh = Math.sqrt(Math.max(9, Lm * Lm - dx * dx)); need = Math.max(need, this.L - hh - a[1]); }
        drop = Math.max(drop, Math.min(need, 13));
      }
    }
    if (C) { this.drop += (0 - this.drop) * Math.min(1, h * 20); this.imp.go(0, h); }
    else { this.drop += (drop - this.drop) * Math.min(1, h * (this.jmp ? 30 : P.dr)); this.imp.go(0, h); if (this.imp.x < -1.5) this.imp.x = -1.5; }
    const ot = this.tilt.v; this.tilt.go(tilt, h); const ta = (this.tilt.v - ot) / h; this.hx.go(C ? 0 : P.hx, h);
    this.hd.go(head - this.tilt.x * 0.45, h, -al * 3.2 - ta * 0.12); this.hb.go(this.drop + this.imp.x - this.z / u * 0.25, h);
    this.ant.go(0, h, -al * 9 - this.hd.v * 3.2 - ta * 0.2); this.sk.go(clamp(-vl * 0.075, -6, 6), h, -al * 3.4 - this.hx.v * 8);
    if (this.jmp && this.jmp.ph) { this.sk.v += -this.jmp.vz * h * 1.2; this.ant.v += this.jmp.vz * h * 0.8; }
    this.sq += (P.sq - this.sq) * Math.min(1, h * 22);
    if (!C) { const w = P.w; [['aF', aF], ['eF', eF], ['aB', aB], ['eB', eB]].forEach(([k, v]) => { const q = this[k]; q.w = w; q.z = w > 25 ? 0.75 : 0.6; q.go(v == null ? 0 : v, h); }); }
    this.shake = P.shake; this.hr = P.hr; const kt = P.kB < 0 ? -1 : Math.abs(this.by) > 0.55 || P.sit || SITS[this.state] ? 1 : -1; this.kf += (kt - this.kf) * Math.min(1, h * 12);
  }
  /* щиколотка при повороті стопи навколо носка або п'яти (зсув відносно пласкої стопи) */
  _ankle(f) { if (Math.abs(f.p) < 0.3) return [0, 0]; const px = (f.p > 0 ? 11.5 : -3.5) + (f.ro || 0), a = f.p * D2R, x = -px, y = -7; return [px + x * Math.cos(a) - y * Math.sin(a), -(7 + x * Math.sin(a) + y * Math.cos(a))]; }

  /* ---------- драбина: увесь підйом розкладено на рухи рук, ніг і тіла ---------- */
  startClimb(to, cb, o = {}) {
    const u = this.u, up = to > this.floor, z0 = Math.min(to, this.floor), N = Math.round(Math.abs(to - this.floor) / PITCH), zt = z0 + N * PITCH, vd = this.vd, lx = o.lx || this.cx, off = o.off || HOLE;
    const SH = (64.5 + this.d) * u, hx = Math.min(25.5 * u, (o.lw || 30) / 2 - 3), fs = 7 * u, e = o.side || 1, RZ = 1.4, rest = (40 + this.d) * u;
    const W = (p) => [this.cx + vd * (p.x - 50) * u, this.floor + (128 - p.y) * u], hF = W(this.g.hF), hB = W(this.g.hB);
    const T = { b: trk(this.cx, this.floor), hF: trk(hF[0], hF[1]), hB: trk(hB[0], hB[1]), fF: trk(this.F.x, this.floor + this.F.z), fB: trk(this.B.x, this.floor + this.B.z), tl: trk(0, 0) };
    const A = vd === e ? 'F' : 'B', O = A === 'F' ? 'B' : 'F', sd = (k) => (k === 'F' ? vd : -vd), rz = (j) => z0 + j * PITCH, fz = (j) => (j <= 0 ? z0 : j >= N ? zt : rz(j) + RZ), hand = (k, j) => [lx + sd(k) * hx, rz(j)];
    const reachU = (z) => Math.round((z - z0 + SH + 24 * u) / PITCH), reach = (z) => Math.min(N, reachU(z)), H = { F: 0, B: 0 }, xl = Math.max(0, Math.round(this.d * u / PITCH)); /* довгі ноги — край на щабель нижче */
    let t = 0.55, end;
    if (up) {
      key(T.b, 0.1, 0.6, lx, z0); H[A] = reach(z0); H[O] = H[A] - 1;
      key(T['h' + A], t, t + 0.45, ...hand(A, H[A]), { ax: sd(A) * 3 }); key(T['h' + O], t + 0.3, t + 0.75, ...hand(O, H[O]), { ax: sd(O) * 3 }); t += 0.95;
      for (let k = 1; k < N - xl; k++) {
        const f = k % 2 ? O : A, hd = f === A ? O : A, bz = k === 1 ? z0 + 1.5 : fz(k - 1) - 1.2;
        const pz = k <= 2 ? z0 : fz(k - 2) - 1.2, r = reach(pz);
        if (r > H[hd]) { key(T['h' + hd], t, t + 0.34, ...hand(hd, r), { ax: sd(hd) * 2.5 }); H[hd] = r; }
        key(T['f' + f], t + 0.3, t + 0.72, lx + sd(f) * fs, fz(k), { ax: sd(f) * 3.2, az: 1.5 });
        key(T.b, t + 0.3, t + 0.88, lx - sd(f) * 1.5, bz, { e: EZ.pull }); key(T.tl, t + 0.05, t + 0.8, sd(f) * vd * 4, 0); t += 1;
      }
      /* край: руки впираються в підлогу, нога перекидається через борт, далі встати */
      const q = 1.35, fx = lx + e * off;
      key(T.b, t, t + 0.5 * q, lx + e * off * 0.3, zt - (25.5 + this.d) * u, { e: EZ.pull }); key(T.tl, t, t + 0.5 * q, e * vd * 13, 0);
      key(T['h' + A], t + 0.05, t + 0.35 * q, lx + e * (off - 2), zt + 1, { az: 5 }); key(T['h' + O], t + 0.1, t + 0.4 * q, lx - e * 1, zt + 1, { az: 3 });
      key(T['f' + A], t + 0.25 * q, t + 0.85 * q, fx + e * 5.5 * u, zt, { az: 7, ax: -e * 2 });
      key(T.b, t + 0.62 * q, t + 1.25 * q, fx + e * 1 * u, zt - (21 + this.d) * u, { e: sm }); key(T.tl, t + 0.7 * q, t + 1.3 * q, e * vd * 17, 0);
      key(T['f' + O], t + 0.64 * q, t + 1.3 * q, fx - e * 5.5 * u, zt, { az: 8, ax: -e * 3 });
      key(T['h' + O], t + 0.6 * q, t + 1.25 * q, fx - e * 18.5 * u, zt + rest - 8 * u, { az: 3 }); key(T['h' + A], t + 1.05 * q, t + 1.6 * q, fx + e * 18.5 * u, zt + rest);
      key(T.b, t + 1.4 * q, t + 1.85 * q, fx, zt, { e: EZ.pull }); key(T.tl, t + 1.4 * q, t + 1.85 * q, 0, 0); end = t + 1.9 * q; this._cb = t + 1.35 * q;
    } else {
      /* сісти до краю, намацати ногою щабель, далі спускатися: нога шукає щабель, вага падає слідом, рука перехоплюється, друга тримає */
      const sx = this.cx, q = 1.25;
      key(T.b, 0.35, 0.35 + 0.5 * q, sx - e * 2, zt - (27.5 + this.d) * u); key(T.tl, 0.35, 0.35 + 0.5 * q, -e * vd * 9, 0);
      key(T['h' + A], 0.45, 0.45 + 0.4 * q, lx + e * (off - 3), zt + 1, { az: 2 }); key(T['h' + O], 0.75, 0.75 + 0.4 * q, lx + e * 2, zt, { az: 5 }); t = 1.1;
      key(T['f' + O], t, t + 0.6 * q, lx - e * fs, fz(N - 1 - xl), { az: 6 }); key(T.b, t + 0.3 * q, t + 0.85 * q, lx + e * off * 0.45, zt - (28 + this.d) * u);
      key(T['f' + A], t + 0.75 * q, t + 1.3 * q, lx + e * fs, fz(N - 2 - xl), { az: 6 }); key(T.b, t + 0.86 * q, t + 1.45 * q, lx, fz(N - 2 - xl) - 1.2, { e: EZ.drop }); key(T.tl, t + 0.8 * q, t + 1.4 * q, 0, 0);
      key(T['h' + O], t + 0.62 * q, t + 0.92 * q, ...hand(O, N), { az: 2 }); key(T['h' + A], t + 1.0 * q, t + 1.35 * q, ...hand(A, N), { az: 2 }); H.F = H.B = N; t += 1.6 * q;
      let j = N - 1 - xl, f = O; const hop = o.hop !== false && this.state !== 'tired', last = hop ? 2 : 1;
      while (j - 2 >= last) {
        const hd = f === A ? O : A; key(T['f' + f], t, t + 0.42, lx + sd(f) * fs, fz(j - 2), { ax: sd(f) * 3 }); key(T.b, t + 0.12, t + 0.62, lx + sd(f) * 1.5, fz(j - 2) - 1.2, { e: EZ.drop }); key(T.tl, t, t + 0.6, -sd(f) * vd * 4, 0);
        const r = Math.min(H[hd], reachU(fz(j - 2) - 1.2) - 2); if (r < H[hd]) { key(T['h' + hd], t + 0.2, t + 0.62, ...hand(hd, r), { ax: sd(hd) * 2 }); H[hd] = r; }
        f = hd; j--; t += 1;
      }
      const g = { F: lx + vd * 5.5 * u, B: lx - vd * 5.5 * u }, bt = o.beat || 0.33;
      if (hop) { const ft = 0.24 / bt; key(T.b, t, t + 0.3, lx, fz(j - 1) - 3); t += 0.3; ['F', 'B'].forEach((k) => { key(T['f' + k], t, t + ft, g[k], z0, { e: EZ.fall }); key(T['h' + k], t + 0.05, t + ft * 1.2, lx + sd(k) * 24 * u, z0 + rest + 14 * u, { ax: sd(k) * 2 }); }); key(T.b, t, t + ft, lx, z0, { e: EZ.fall }); this._cb = t + ft * 0.6; end = t + ft; }
      else { ['F', 'B'].forEach((k, i) => { const m = i ? f === 'F' ? 'B' : 'F' : f; key(T['f' + m], t, t + 0.45, g[m], z0, { ax: sd(m) * 2 }); key(T.b, t + 0.15, t + 0.65, lx, i ? z0 : z0 + 2, { e: EZ.drop }); t += 0.75; }); ['F', 'B'].forEach((k) => key(T['h' + k], t - 0.2, t + 0.35, lx + sd(k) * 19 * u, z0 + rest)); this._cb = t - 0.1; end = t + 0.35; }
      this._hopL = hop;
    }
    this.afterClimb = this.state === 'climb' ? 'idle' : this.state; this.target = null; this.cb = null; this.v = 0; this.a = 0; this.gait = false; this.em = null; this.fid = null; this.jmp = null; this.z = 0;
    this.climb = { to, cb, up, lad: o.lad || '', beat: o.beat || 0.33, t: 0, end, T, q: 0, tilt: 0, back: this._cb, side: e }; this.backT = 1; this.state = 'climb'; this.st = 0; this.cls();
  }
  _climbStep(h) {
    const c = this.climb, o = this.o1, T = c.T; let bt = c.beat; if (this.haste) bt = Math.min(bt, 0.19);
    c.t += h / bt; const t = Math.min(c.t, c.end); c.q = t / c.end; if (t > c.back) this.backT = 0;
    at(T.b, t, o); this.x = o.x - this.base / 2; this.floor = o.z; at(T.tl, t, o); c.tilt = o.x;
    c.hF = at(T.hF, t, c.hF || {}); c.hB = at(T.hB, t, c.hB || {}); c.fF = at(T.fF, t, c.fF || {}); c.fB = at(T.fB, t, c.fB || {});
    if (c.t >= c.end) {
      this.floor = c.to; this.climb = null; this.backT = 0; [[this.F, c.fF], [this.B, c.fB]].forEach(([f, p]) => Object.assign(f, { x: p.x, z: 0, p: 0, down: true, k: 0.4, sw: null, pose: false }));
      this.state = 'idle'; this.st = 0; const s = this.afterClimb || 'idle'; if (!c.up && this._hopL) { this.imp.v += 330; this.hd.v += 120; this.ant.v += 200; this.sk.v += 90; this.puffs(4); this.hold = 0.12; } else this.imp.v += 60;
      this.setState(s); c.cb && c.cb();
    }
  }

  /* ---------- обличчя: погляд, кліпання ---------- */
  faceStep(dt) {
    const now = performance.now();
    const want = this.flashT > now ? this.flashF : (this.state === 'idle' ? this.mood : (FACE_OF[this.state] || 'normal'));
    if (want !== this.faceName && this.faceEl) { this.faceName = want; this.faceEl.innerHTML = faceSVG(want, this.Y, this.pal.eye, !!this.pal.lash); this.lookEl = this.faceEl.querySelector('.look'); }
    const turn = this.wd * this.vd;
    if (this.look && this.look.t > now) { this.tlx = clamp((this.look.x - this.cx) / 40, -1, 1) * 2.6 * this.vd; this.tly = this.look.y; }
    else if (turn < 0) { this.tlx = -2.8; this.tly = 0; }
    else if (Math.abs(this.v) > 6 || this.prep > 0) { this.tlx = 1.8; this.tly = this.state === 'tired' ? 1 : 0; }
    else if (this.fid && this.fid.k === 'look') { this.tlx = 2.6 * this.vd * Math.sin(this.fid.t * 2.6 + 0.55); this.tly = -0.4; }
    else { this.sacc -= dt; if (this.sacc <= 0) { this.sacc = 0.7 + Math.random() * 3; this.tlx = (Math.random() - 0.5) * 3.4; this.tly = (Math.random() - 0.5) * 2; } }
    if (Math.abs(this.tlx - this.lx) > 3 && this.blk > 0.2 && Math.random() < 0.3) this.blk = 0.02;
    const k = 1 - Math.exp(-dt * 16); this.lx += (this.tlx - this.lx) * k; this.ly += (this.tly - this.ly) * k;
    /* кліпання: нерівномірно, часом двічі поспіль */
    if (this.blkOn > 0) { this.blkOn -= dt; if (this.blkOn <= 0) { this.faceEl.classList.remove('blk'); this.blk = this.blk2 ? 0.13 : (this.state === 'tired' ? 1 : 1.4) + Math.random() * Math.random() * 6; this.blk2 = false; } }
    else { this.blk -= dt; if (this.blk <= 0) { this.blkOn = this.state === 'tired' ? 0.26 : 0.1; if (this.blkOn < 0.2 && !this.wasD) this.blk2 = this.wasD = Math.random() < 0.24; else this.wasD = false; this.faceEl.classList.add('blk'); } }
  }

  /* ---------- малювання: міняємо лише те, що змінилось ---------- */
  set(el, k, v) { if (!el) return; const a = this._a, id = k + (el._i || (el._i = ++Buddy.i)); if (a[id] !== v) { a[id] = v; el.setAttribute(k, v); } }
  render() {
    const n = this.n, u = this.u, d = this.d, vd = this.vd, c = this.climb, f1 = (v) => v.toFixed(1), f2 = (v) => v.toFixed(2);
    const cx = this.cx, drop = c ? 0 : clamp(this.drop + this.imp.x, -40, 60), hx = this.hx.x, tl = this.tilt.x, PY = 96 - d, im = clamp(this.imp.x, -2, 14);
    const sy = 1 + this.sq - im * 0.013, bw = 1 - 0.3 * Math.sin(Math.PI * this.back), sx = (1 - this.sq * 0.7 + im * 0.012) * bw, ct = Math.cos(tl * D2R), st = Math.sin(tl * D2R);
    const B = (x, y) => { const ax = (x - 50) * sx, ay = (y - PY) * sy; return [50 + hx + ax * ct - ay * st, PY + drop + ax * st + ay * ct]; };
    this.set(n.up, 'transform', `translate(${f2(50 + hx)} ${f2(PY + drop)}) rotate(${f2(tl)}) scale(${sx.toFixed(3)} ${sy.toFixed(3)}) translate(-50 ${-PY})`);
    const lying = this.lk > 0.02, hd = clamp(this.hd.x, -26, 26) * (lying ? 0.3 : 1), hdy = clamp(this.hb.x - drop, -2.2, 2.2) * 0.8, yaw = this.hz * vd, ny = 50 - d;
    this.set(n.head, 'transform', `translate(${f2(yaw * 0.7)} ${f2(c && c.up ? -1 : hdy)}) rotate(${f2(hd)} 50 ${ny})`);
    this.set(n.scr, 'transform', `translate(${f2(yaw * 3.6)} 0)`); this.set(n.chest, 'transform', `translate(${f2(this.by * vd * 3)} 0)`);
    this.set(n.e1, 'transform', `translate(${f2(yaw * 2)} 0)`); this.set(n.e2, 'transform', `translate(${f2(yaw * 2)} 0)`);
    this.set(n.ant, 'transform', `rotate(${f1(clamp(this.ant.x, -38, 38))} 50 ${18 - d})`);
    if (n.skirt) { const k = clamp(this.sk.x, -8, 8), fl = clamp(Math.abs(this.sk.v) * 0.02 + im * 0.25, 0, 3.5); this.set(n.skirt, 'd', `M30 ${85 - d}h40l${f1(8 + k + fl)} ${f1(16 - fl * 0.4)}Q${f1(50 + k * 0.7)} ${f1(103 - d)} ${f1(22 + k - fl)} ${f1(101 - d - fl * 0.4)}z`); }
    if (n.tail && this.wear.has('scarf')) this.set(n.tail, 'transform', `rotate(${f1(clamp(this.ant.x * 0.6 + this.v * vd * 0.35, -20, 45))} 56 ${51 - d})`);
    /* руки */
    const rt = this.z / u;
    for (const [k, S0, sd] of [['F', 68.5, 1], ['B', 31.5, -1]]) {
      const S = B(S0, 63.5 - d); let a, e, kk = 1; const H = this.g['h' + k];
      if (c && c.hF) { const p = c['h' + k], tx = 50 + vd * (p.x - cx) / u - S[0], ty = 128 - (p.z - this.floor) / u - S[1], o = this._ikA(tx, ty, sd, this.o1); a = o.a; e = o.e; kk = Math.min(1.6, o.k); this['a' + k].x = a; this['e' + k].x = e; this['a' + k].v = this['e' + k].v = 0; }
      else { a = this['a' + k].x + tl * 0.35; e = this['e' + k].x; }
      const a1 = a * D2R, a2 = (a + e) * D2R, ex = S[0] - Math.sin(a1) * 12 * kk, ey = S[1] + Math.cos(a1) * 12 * kk, dx = -Math.sin(a2), dy = Math.cos(a2), wx = ex + dx * (12.5 * kk - 7.5), wy = ey + dy * (12.5 * kk - 7.5);
      H.x = wx + dx * 7.5; H.y = wy + dy * 7.5; H.a = this.hr != null && k === 'F' && !c ? this.hr : a + e;
      this.set(k === 'F' ? n.af : n.ab, 'd', `M${f1(S[0])} ${f1(S[1])}L${f1(ex)} ${f1(ey)}L${f1(wx)} ${f1(wy)}`);
      this.set(k === 'F' ? n.hf : n.hb, 'transform', `translate(${f1(H.x - S0)} ${f1(H.y - 88 + d)}) rotate(${f1(H.a)} ${S0} ${88 - d})`);
    }
    /* ноги */
    for (const [k, sd] of [['F', 1], ['B', -1]]) {
      const f = this[k], sp = c ? 6 : this.sep(), hp = B(50 + sd * sp, 88 - d); let fx, fy, p = 0, to = sd > 0 ? -6.5 : mix(-8.5, -6.5, 0), tw = f.to;
      if (c && c.fF) { const q = c['f' + k]; fx = 50 + vd * (q.x - cx) / u; fy = 128 - (q.z - this.floor) / u; tw = 0; p = q.mv ? 12 : 0; }
      else { fx = 50 + vd * (f.x - cx) / u; fy = 128 - f.z / u; p = f.p; }
      const x0 = to + tw * (sd > 0 ? 0.6 : 1), px = p > 0 ? x0 + 12 : x0 + 3, pr = p * D2R, ax = fx + px - px * Math.cos(pr) + 7 * Math.sin(pr), ay = fy - px * Math.sin(pr) - 7 * Math.cos(pr);
      f.ro = p > 0 ? px - 11.5 : px + 3.5;
      let vx = ax - hp[0], vy = ay - hp[1], D = Math.hypot(vx, vy) || 1; const l = this.L / 2, hh = Math.sqrt(Math.max(0, l * l - D * D / 4)), kb = c ? sd * 0.8 : sd > 0 ? 1 : this.kf;
      const kx = (hp[0] + ax) / 2 + vy / D * hh * kb, ky = (hp[1] + ay) / 2 - vx / D * hh * kb;
      this.set(k === 'F' ? n.lf : n.lb, 'd', `M${f1(hp[0])} ${f1(hp[1])}L${f1(kx)} ${f1(ky)}L${f1(ax)} ${f1(ay)}`);
      this.set(k === 'F' ? n.ff : n.fb, 'transform', `translate(${f2(fx + x0)} ${f2(fy - 128)}) rotate(${f1(p)} ${f1(px - x0)} 128)`);
    }
    /* увесь робот: стрибок, сальто, лежання, тремтіння */
    const kl = sm(this.lk), sh = this.shake || 0, jx = sh ? Math.sin(this.t * 90) * sh : 0, jy = sh ? Math.sin(this.t * 71) * sh * 0.5 : 0, lx = 62 + d / 2;
    let tr = ''; if (rt || jx || jy) tr += `translate(${f2(jx)} ${f2(jy - rt)})`; if (this.spin) tr += `rotate(${f1(this.spin)} 50 ${76 - d})`;
    if (kl) tr += `translate(${f2(lx * kl)} ${f2(-24 * kl - 26 * Math.sin(Math.PI * kl))}) rotate(${f1(-90 * kl)} 50 128)`;
    this.set(n.all, 'transform', tr || 'translate(0 0)');
    const sc = c || kl > 0.3 || this.state === 'shelter' || this.state === 'bike' ? 0 : 1 - Math.min(0.55, rt * 0.018); this.set(n.shd, 'transform', `translate(${f1(50 + hx * 0.5)} 129) scale(${sc.toFixed(2)}) translate(-50 -129)`);
    this.set(this.faceEl, 'transform', vd < 0 && (this.faceName === 'bsod' || this.faceName.startsWith('info:')) ? 'translate(100 0) scale(-1 1)' : 'translate(0 0)');
    if (this.lookEl) this.set(this.lookEl, 'transform', `translate(${f2(this.lx)} ${f2(this.ly)})`);
    const gy = this.floor + this.liftV - 12 * u, tr0 = `translate(${f2(this.x)}px,${f2(-gy)}px)`; if (tr0 !== this._tr) { this._tr = tr0; this.el.style.transform = tr0; }
    const fl = `scale(${(vd * this.s).toFixed(3)},${this.s.toFixed(3)})`; if (fl !== this._fl) { this._fl = fl; this.flip.style.transform = fl; }
    if (this.bub.classList.contains('show')) { const bx = clamp(cx - this.bw / 2, 4, Math.max(4, this.W - this.bw - 4)), by = this.floor + this.liftV + this.z + (126 + d) * u * (kl ? 0.35 : 1) + 7, bs = `translate(${f1(bx)}px,${f1(-by)}px)`; if (bs !== this._bs) { this._bs = bs; this.bub.style.transform = bs; } }
    this.moving = Math.abs(this.v) > 6;
  }
  get torchy() { return this.state === 'torch' || (!!this.climb && this.afterClimb === 'torch'); }
  /* кінчик ліхтарика і куди він світить (для темряви) */
  hand(H) { const u = this.u, p = this.g.hF, a = p.a * D2R, vx = -Math.sin(a) * this.vd, vy = Math.cos(a); return [this.cx + (this.vd * (p.x - 50) * u) + vx * 11 * u, H - this.floor - this.liftV - this.z - (128 - p.y) * u + vy * 11 * u, Math.atan2(vy, vx)]; }
  destroy() { clearTimeout(this.bt); this.el.remove(); this.bub.remove(); }
}
Buddy.i = 0;

/* ---------- стилі картки ---------- */
const CARD_CSS = `
:host{display:block}
ha-card{position:relative;overflow:hidden;padding:0}
.scene{position:relative;height:352px;overflow:hidden;user-select:none;-webkit-user-select:none}
.paused *,.paused *::before,.paused *::after{animation-play-state:paused!important}
.sky{position:absolute;inset:0;background:linear-gradient(#6fbcf7,#cfeaff);transition:background 2s}
.twi .sky{background:linear-gradient(#3b4f8f,#c98aa3 55%,#ffcf9a)}
.night .sky{background:linear-gradient(#0a1430,#1d2c52)}
.w-rain .sky,.w-storm .sky,.w-snow .sky{background:linear-gradient(#8a9aae,#c7d1dc)}
.night.w-rain .sky,.night.w-storm .sky,.night.w-snow .sky{background:linear-gradient(#0b1220,#26324a)}
.sun,.moon{position:absolute;left:0;top:0;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;transition:left 3s,top 3s,opacity 2s}
.sun{background:#ffd84d;box-shadow:0 0 24px #ffd84d}
.twi .sun{background:#ffb35c;box-shadow:0 0 30px #ff9a5c}
.moon{box-shadow:-7px 5px 0 0 #ffe9a8;opacity:0}
.night .moon{opacity:1}.night .sun{opacity:0}
.w-rain .sun,.w-storm .sun,.w-snow .sun,.w-cloudy .sun{opacity:.35}
.stars{position:absolute;inset:0 0 40% 0;opacity:0;transition:opacity 2s;background-image:radial-gradient(1.5px 1.5px at 12% 20%,#fff 50%,transparent),radial-gradient(1.5px 1.5px at 30% 8%,#fff 50%,transparent),radial-gradient(1px 1px at 70% 30%,#fff 50%,transparent),radial-gradient(1.5px 1.5px at 85% 12%,#fff 50%,transparent),radial-gradient(1px 1px at 55% 18%,#fff 50%,transparent),radial-gradient(1px 1px at 6% 40%,#fff 50%,transparent),radial-gradient(1px 1px at 92% 34%,#fff 50%,transparent)}
.night .stars{opacity:1}
.night.w-rain .stars,.night.w-storm .stars,.night.w-snow .stars,.night.w-cloudy .stars{opacity:.2}
.clouds{position:absolute;inset:0;pointer-events:none;display:none}
.w-cloudy .clouds,.w-rain .clouds,.w-storm .clouds,.w-snow .clouds{display:block}
.clouds b{position:absolute;top:18px;width:70px;height:22px;border-radius:20px;background:#eef3f8;opacity:.9;animation:drift 40s linear infinite}
.clouds b::before{content:"";position:absolute;left:14px;top:-12px;width:34px;height:28px;border-radius:50%;background:inherit}
.clouds b:nth-child(2){top:46px;width:56px;animation-duration:55s;animation-delay:-20s}
.w-rain .clouds b,.w-storm .clouds b{background:#9aa6b4}
.night .clouds b{background:#3a4458}
@keyframes drift{from{left:-90px}to{left:105%}}
.bird{position:absolute;left:-30px;top:60px;width:16px;height:8px;display:none;z-index:2}
.bird.fly{display:block;animation:birdF 4s linear forwards}
.bird::before,.bird::after{content:"";position:absolute;top:2px;width:8px;height:5px;border:2px solid #2b3445;border-color:#2b3445 transparent transparent transparent;border-radius:50% 50% 0 0;animation:flap .25s infinite alternate}
.bird::before{left:0}.bird::after{left:7px}
@keyframes flap{to{transform:scaleY(-.6)}}
@keyframes birdF{0%{left:-30px;top:70px}50%{top:40px}100%{left:110%;top:60px}}
.precip{position:absolute;inset:0;pointer-events:none;display:none}
.w-rain .precip,.w-storm .precip{display:block;background:repeating-linear-gradient(105deg,transparent 0 9px,rgba(220,232,255,.55) 9px 10px);background-size:30px 30px;animation:rain .35s linear infinite}
@keyframes rain{to{background-position:-8px 30px}}
.w-snow .precip{display:block;background-image:radial-gradient(2px 2px at 10px 10px,#fff 50%,transparent),radial-gradient(1.5px 1.5px at 32px 38px,#fff 50%,transparent);background-size:50px 50px,70px 70px;animation:snow 4s linear infinite}
@keyframes snow{to{background-position:10px 50px,-10px 70px}}
.w-fog .precip{display:block;background:rgba(225,230,236,.5)}
.flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;z-index:9}
.w-storm .flash{animation:thunder 7s infinite}
@keyframes thunder{0%,90%,94%,100%{opacity:0}91%,95%{opacity:.6}}
.fw{position:absolute;inset:0 0 50% 0;pointer-events:none;z-index:1}
.fw i{position:absolute;width:4px;height:4px;border-radius:50%;animation:boom 1.2s ease-out forwards}
@keyframes boom{0%{transform:scale(.2);opacity:1;box-shadow:0 0 0 0 currentColor}100%{transform:scale(1);opacity:0;box-shadow:0 -26px 0 0 currentColor,18px -18px 0 0 currentColor,26px 0 0 0 currentColor,18px 18px 0 0 currentColor,0 26px 0 0 currentColor,-18px 18px 0 0 currentColor,-26px 0 0 0 currentColor,-18px -18px 0 0 currentColor}}
.soil{position:absolute;left:0;right:0;top:244px;bottom:0;background:linear-gradient(#6b4a32 0 40%,#5a3e2a 40%)}
.soil::after{content:"";position:absolute;inset:0;background-image:radial-gradient(2px 2px at 20px 18px,#7d5a40 50%,transparent),radial-gradient(3px 3px at 70px 60px,#4a3222 50%,transparent);background-size:90px 80px}
.grass{position:absolute;left:0;right:0;top:234px;height:12px;background:#5f9e4a;transition:background 2s}
.grass::before{content:"";position:absolute;left:0;right:0;top:-4px;height:5px;background:repeating-linear-gradient(90deg,transparent 0 3px,#4f8a3c 3px 4px,transparent 4px 7px)}
.night .grass{background:#2b4a2a}
.w-snow .grass,.s-winter .grass{background:#eef3f8}.w-snow .grass::before,.s-winter .grass::before{display:none}
.night.w-snow .grass,.night.s-winter .grass{background:#9aa8bc}
.flowers{position:absolute;left:0;right:0;top:229px;height:8px;display:none;background-image:radial-gradient(2.5px 2.5px at 8px 4px,#ffd84d 50%,transparent),radial-gradient(2.5px 2.5px at 22px 3px,#ff6b9d 50%,transparent),radial-gradient(2.5px 2.5px at 33px 5px,#fff 50%,transparent);background-size:44px 8px}
.s-spring .flowers,.s-summer .flowers{display:block}
.tree{position:absolute;left:86%;top:132px;width:78px;height:108px}
.tree svg{width:100%;height:100%;overflow:visible}
.tree .crown{transform-box:view-box;transform-origin:36px 104px;animation:sway var(--swd,4s) ease-in-out infinite alternate}
@keyframes sway{from{transform:rotate(calc(var(--sw,1.5deg) * -1))}to{transform:rotate(var(--sw,1.5deg))}}
.tree .bl,.tree .ap,.tree .wb{display:none}
.s-spring .tree .bl,.s-summer .tree .ap,.s-winter .tree .wb{display:inline}
.s-autumn .tree .cr{fill:#d9822b}.s-autumn .tree .cr2{fill:#c4621f}
.s-winter .tree .cr,.s-winter .tree .cr2{display:none}
.leaves{position:absolute;left:84%;top:150px;width:60px;height:90px;display:none;pointer-events:none}
.s-autumn .leaves{display:block}
.leaves i{position:absolute;top:0;width:6px;height:4px;border-radius:4px 0;background:#d9822b;animation:leaf 5s linear infinite}
.leaves i:nth-child(2){left:20px;animation-delay:-1.6s;background:#c4621f}.leaves i:nth-child(3){left:38px;animation-delay:-3.1s}.leaves i:nth-child(4){left:52px;animation-delay:-4.2s;background:#e8b23a}
@keyframes leaf{0%{transform:translate(0,0) rotate(0);opacity:1}100%{transform:translate(-18px,92px) rotate(300deg);opacity:0}}
.fence{position:absolute;left:89%;right:0;top:212px;height:24px;background:repeating-linear-gradient(90deg,#f3e6cc 0 6px,transparent 6px 11px);border-top:3px solid transparent}
.fence::before,.fence::after{content:"";position:absolute;left:0;right:0;height:3px;background:#e2d2b0}
.fence::before{top:5px}.fence::after{top:15px}
.snowman{position:absolute;left:91%;top:206px;width:22px;height:30px;display:none}
.s-winter .snowman{display:block}
.snowman::before{content:"";position:absolute;left:3px;bottom:0;width:16px;height:16px;border-radius:50%;background:#fff;box-shadow:inset -2px -2px 0 #d6e0ea}
.snowman::after{content:"";position:absolute;left:6px;top:2px;width:10px;height:10px;border-radius:50%;background:#fff;box-shadow:inset -2px -2px 0 #d6e0ea,0 -3px 0 -1px #2b3445}
.pole{position:absolute;left:3%;top:128px;width:4px;height:108px;background:#6b5a48}
.pole::before{content:"";position:absolute;left:-7px;top:6px;width:18px;height:3px;background:#6b5a48}
.bush{position:absolute;left:0;top:220px;width:30px;height:18px;border-radius:15px 15px 4px 4px;background:#4c9a4f}
.s-winter .bush{background:#dfe8ee}
.roof{position:absolute;left:4%;width:92%;top:0;height:132px}
.roof .snowcap{display:none}.w-snow .roof .snowcap,.xmas .roof .snowcap,.s-winter .roof .snowcap{display:inline}
.roof .pvg{opacity:var(--pvg,0);transition:opacity 2s}
.vane{position:absolute;left:50%;top:1px;width:22px;margin-left:-11px;height:16px;z-index:1}
.vane svg{width:100%;height:100%;overflow:visible}
.vane .vr{transform-box:fill-box;transform-origin:center;animation:vspin var(--vs,6s) linear infinite}
@keyframes vspin{0%{transform:scaleX(1)}50%{transform:scaleX(-1)}100%{transform:scaleX(1)}}
.smk{position:absolute;left:68.5%;top:6px;width:20px;height:24px;pointer-events:none;display:none}
.night .smk,.s-winter .smk,.w-snow .smk{display:block}
.smk i{position:absolute;left:4px;bottom:0;width:9px;height:9px;border-radius:50%;background:#d7dde5;opacity:0;animation:smoke 3s ease-out infinite}
.smk i:nth-child(2){animation-delay:1s}.smk i:nth-child(3){animation-delay:2s}
@keyframes smoke{0%{transform:translate(0,0) scale(.5);opacity:.8}100%{transform:translate(10px,-22px) scale(1.4);opacity:0}}
.beacon{position:absolute;left:68%;top:22px;width:12px;height:10px;border-radius:6px 6px 2px 2px;display:none;z-index:3}
.al-red .beacon{display:block;background:#ff3b3b;color:#ff3b3b;animation:bcn .7s infinite}
.al-yel .beacon{display:block;background:#ffc928;color:#ffc928;animation:bcn 1.4s infinite}
@keyframes bcn{50%{box-shadow:0 0 18px 7px currentColor}}
.tsign{position:absolute;left:50%;top:40px;width:30px;height:30px;margin-left:-15px;border-radius:50%;border:3px solid #8a5a3c;background:#14202e;color:var(--tl,#5ff3ff);font:700 15px/24px sans-serif;text-align:center;padding:0;cursor:pointer;box-shadow:0 0 10px var(--tl,#5ff3ff);animation:pulse 2.6s ease-in-out infinite;-webkit-tap-highlight-color:transparent;z-index:2}
@keyframes pulse{50%{box-shadow:0 0 18px var(--tl,#5ff3ff);opacity:1}0%,100%{opacity:.8}}
.abed{position:absolute;left:29%;width:25%;top:106px;height:18px;z-index:2}
.abed .hb{position:absolute;left:0;bottom:0;width:6px;height:26px;border-radius:3px 3px 0 0;background:#6b4429}
.abed .mt{position:absolute;left:4px;right:2px;bottom:4px;height:10px;border-radius:3px;background:#fff}
.abed .pw{position:absolute;left:8px;bottom:12px;width:18px;height:7px;border-radius:5px;background:#e8eefc}
.abed .pw2{left:auto;right:6px;background:#f6e3f5}
.zzb{position:absolute;left:31%;top:84px;font:700 11px sans-serif;color:#9fb8e8;display:none;z-index:6;pointer-events:none}
.sleeping .zzb{display:block}
.zzb i{display:inline-block;font-style:normal;animation:rise 2s infinite}.zzb i:nth-child(2){animation-delay:.7s;font-size:13px}.zzb i:nth-child(3){animation-delay:1.4s;font-size:15px}
.easel{position:absolute;left:43%;top:198px;width:20px;height:34px;z-index:2;cursor:pointer}
.easel::before{content:"";position:absolute;left:3px;bottom:0;width:14px;height:34px;background:linear-gradient(#8a5a3c,#8a5a3c) 2px 0/2px 100% no-repeat,linear-gradient(#8a5a3c,#8a5a3c) 10px 0/2px 100% no-repeat}
.easel i{position:absolute;left:0;top:2px;width:20px;height:16px;background:#fff;border:2px solid #8a5a3c;box-sizing:border-box}
.easel i::after{content:"";position:absolute;inset:2px;background:radial-gradient(circle at 30% 40%,#ffd84d 0 3px,transparent 3.5px),linear-gradient(transparent 60%,#7fd19a 60%);opacity:.9}
.painting .easel i::before,.easel.painting i::before{content:"";position:absolute;right:2px;top:2px;width:4px;height:4px;border-radius:50%;background:#ff6b9d;animation:flick .4s infinite}
.pic{position:absolute;left:66%;top:148px;width:22px;height:18px;border:3px solid #c9a36a;background:#fff;box-sizing:border-box;z-index:1}
.pic::after{content:"";position:absolute;inset:1px;background:radial-gradient(circle at 70% 35%,#ffb52e 0 2.5px,transparent 3px),radial-gradient(circle at 30% 70%,#ff6b9d 0 2px,transparent 2.5px),linear-gradient(#bfe3ff 55%,#7fd19a 55%)}
.abed .lg{position:absolute;left:4px;right:2px;bottom:0;height:4px;background:#6b4429}
.nl{position:absolute;left:34%;top:114px;width:8px;height:10px;border-radius:4px 4px 1px 1px;background:#ffe9a8;opacity:.25;z-index:2}
.sleeping .nl{opacity:1;box-shadow:0 0 22px 10px rgba(255,220,140,.35)}
.blanket{position:absolute;top:108px;height:13px;border-radius:7px 7px 3px 3px;background:repeating-linear-gradient(45deg,#5b7bd5 0 7px,#6c8be0 7px 14px);z-index:4;display:none}
.blanket.on{display:block}
.ladu{position:absolute;left:calc(58.5% - 15px);width:30px;top:125px;height:107px;z-index:2;border-left:3px solid #8a5a3c;border-right:3px solid #8a5a3c;box-sizing:border-box;background:linear-gradient(0deg,transparent 3px,#8a5a3c 3px 5.6px,transparent 5.6px) 0 calc(100% - 4.5px)/100% 9px repeat-y}
.ladd{position:absolute;left:calc(33% - 15px);width:30px;top:234px;height:106px;z-index:2;border-left:3px solid #8a5a3c;border-right:3px solid #8a5a3c;box-sizing:border-box;background:linear-gradient(0deg,transparent 3px,#8a5a3c 3px 5.6px,transparent 5.6px) 0 calc(100% - 4.5px)/100% 9px repeat-y}
.hole{position:absolute;left:calc(58.5% - 18px);width:36px;top:124px;height:8px;background:#3a2a1c;z-index:1}
.gf{position:absolute;left:11%;right:11%;top:132px;height:100px;border-left:8px solid #c96f4a;border-right:8px solid #c96f4a;background:repeating-linear-gradient(90deg,#f6ead3 0 14px,#f0e0c3 14px 28px);transition:filter 1s}
.gf::before,.gf::after{content:"";position:absolute;top:0;bottom:0;width:8px;background:repeating-linear-gradient(180deg,transparent 0 10px,#a5553a 10px 11px)}
.gf::before{left:-8px}.gf::after{right:-8px}
.night .gf{background:repeating-linear-gradient(90deg,#d9c9ab 0 14px,#d2c09f 14px 28px)}
.night.lamp .gf{background:repeating-linear-gradient(90deg,#f1dfba 0 14px,#ead4ad 14px 28px)}
.al-red .gf{filter:brightness(.85) saturate(.8)}
.slab{position:absolute;left:11%;right:11%;top:232px;height:8px;background:#a0703f;z-index:1}
.found{position:absolute;left:11%;right:11%;top:240px;height:12px;background:#9a958c}
.hatch{position:absolute;left:calc(33% - 18px);width:36px;top:232px;height:8px;background:#6b4429;border:1px solid #4a2f1c;z-index:3;box-sizing:border-box}
.hatch.open{background:#111;z-index:1}
.hatch.open::after{content:"";position:absolute;left:-4px;bottom:6px;width:4px;height:22px;background:#6b4429;border-radius:2px}
.bas{position:absolute;left:22%;right:22%;top:248px;height:96px;background:#b9b4aa;border:4px solid #8d877c;box-sizing:border-box;transition:filter 1s;filter:brightness(.6)}
.bas.lit{filter:none}
.bas .bl{position:absolute;left:58%;top:0;width:2px;height:10px;background:#555}
.bas .bb{position:absolute;left:calc(58% - 5px);top:10px;width:12px;height:12px;border-radius:50%;background:#ffd84d}
.bas.lit .bb{box-shadow:0 0 40px 18px rgba(255,220,120,.4)}
.bas .bench{position:absolute;left:61%;width:25%;bottom:12px;height:5px;background:#8a5a3c}
.bas .bench::before,.bas .bench::after{content:"";position:absolute;top:5px;width:4px;height:12px;background:#8a5a3c}
.bas .bench::before{left:3px}.bas .bench::after{right:3px}
.bas .shelf{position:absolute;left:2%;width:12%;top:26px;height:3px;background:#8a5a3c}
.bas .shelf2{top:46px}
.bas .jar{position:absolute;bottom:3px;width:6px;height:9px;border-radius:2px 2px 1px 1px;background:#7fb35a;box-shadow:inset 0 2px 0 #c9d3de}
.bas .jar.t{background:#e2483d}.bas .jar.y{background:#e8b23a}
.bas .crate{position:absolute;left:2%;width:12%;bottom:0;height:13px;background:repeating-linear-gradient(0deg,#8a5a3c 0 3px,#6b4429 3px 5px);border-radius:1px}
.bas .crate::before{content:"";position:absolute;left:2px;right:2px;top:-4px;height:6px;border-radius:3px;background:radial-gradient(circle at 25% 50%,#c9a36a 30%,transparent 32%),radial-gradient(circle at 60% 50%,#b8915a 30%,transparent 32%),radial-gradient(circle at 85% 50%,#c9a36a 30%,transparent 32%)}
.bas .wbench{position:absolute;left:26%;width:22%;bottom:0;height:24px;border-top:4px solid #8a5a3c;box-sizing:border-box}
.bas .wbench::before,.bas .wbench::after{content:"";position:absolute;bottom:0;top:0;width:3px;background:#8a5a3c}
.bas .wbench::before{left:2px}.bas .wbench::after{right:2px}
.bas .peg{position:absolute;left:27%;width:20%;top:18px;height:24px;background:#c9b38f;border-radius:2px;background-image:radial-gradient(1px 1px at 4px 4px,#8a7a5c 50%,transparent),linear-gradient(#c9b38f,#c9b38f);background-size:6px 6px,100% 100%}
.bas .peg i{position:absolute;top:4px;width:3px;height:14px;background:#5b6b7d;border-radius:1px}
.bas .peg i:nth-child(1){left:20%}.bas .peg i:nth-child(2){left:45%;background:#e2483d;height:11px}.bas .peg i:nth-child(3){left:70%;transform:rotate(20deg)}
.bas .spk{position:absolute;left:44%;bottom:24px;width:6px;height:6px;border-radius:50%;background:#ffe066;box-shadow:0 0 8px 3px #ffd84d;display:none;animation:flick .12s infinite}
.solder .bas .spk{display:block}
.bas .bike{position:absolute;left:50%;width:12%;min-width:22px;bottom:0;height:24px}
.bas .bike svg{width:100%;height:100%;overflow:visible}
.bas .bike .wh{transform-box:fill-box;transform-origin:center}
.biking .bas .bike .wh{animation:spin .4s linear infinite}
.bas .gb{position:absolute;left:54%;top:16px;width:9px;height:11px;border-radius:50% 50% 40% 40%;background:#5b6b7d;transition:all .4s}
.biking .bas .gb{background:#fff3b0;box-shadow:0 0 22px 10px rgba(255,230,140,.55)}
.bas .suit{position:absolute;left:86%;width:9%;min-width:16px;bottom:0;height:14px;border-radius:2px;background:#c73a30;border-top:2px solid #8e2a22}
.bas .suit::before{content:"";position:absolute;left:30%;top:-6px;width:40%;height:4px;border:2px solid #8e2a22;border-bottom:0;border-radius:3px 3px 0 0}
.bas .suit::after{content:"+";position:absolute;inset:0;color:#fff;font:700 9px/12px sans-serif;text-align:center}
.bas .boil{position:absolute;right:2%;width:10%;min-width:18px;top:8px;height:36px;border-radius:3px;background:#eef1f4;border:1px solid #9aa8ba;box-sizing:border-box;cursor:pointer}
.bas .boil i{position:absolute;left:50%;top:18px;width:8px;height:9px;margin-left:-4px;border-radius:2px;background:#1b2738;overflow:hidden}
.bas .boil i::after{content:"";position:absolute;left:1px;right:1px;bottom:0;height:7px;border-radius:50% 50% 30% 30%;background:#ff9a3c;box-shadow:0 0 4px #ffb35c;opacity:0;animation:flame .5s ease-in-out infinite alternate}
.heat .bas .boil i::after{opacity:1}
.bas .boil::after{content:"";position:absolute;left:50%;bottom:-8px;width:2px;height:8px;background:#9aa8ba}
@keyframes flame{from{transform:scaleY(.8)}to{transform:scaleY(1.15)}}
.bas .wsh{position:absolute;left:64%;width:22%;top:24px;height:3px;background:#8a5a3c}
.bas .radio{position:absolute;left:66%;width:11px;height:8px;top:16px;border-radius:2px;background:#3d4a5c;cursor:pointer}
.bas .radio::before{content:"";position:absolute;left:2px;top:2px;width:4px;height:4px;border-radius:50%;background:#9aa8ba}
.bas .radio::after{content:"";position:absolute;right:1px;top:-6px;width:1px;height:6px;background:#3d4a5c;transform:rotate(20deg)}
.radio-on .bas .radio::before{background:#ffd84d;box-shadow:0 0 6px #ffd84d}
.bas .router{position:absolute;left:76%;width:12px;height:5px;top:19px;border-radius:2px;background:#e9edf2}
.bas .router::after{content:"";position:absolute;left:2px;top:1px;width:8px;height:2px;background:repeating-linear-gradient(90deg,#49d16b 0 2px,transparent 2px 3px);animation:antblink .7s infinite}
.car{position:absolute;left:-14px;top:206px;width:66px;height:32px;z-index:3;cursor:pointer}
.car svg{width:100%;height:100%;overflow:visible}
.car .port{animation:antblink 1.4s infinite}
.evc .car .port{fill:#49d16b;animation:antblink .5s infinite}
.star{position:absolute;left:78.5%;top:66px;width:18px;height:16px;z-index:2;cursor:pointer}
.star svg{width:100%;height:100%;overflow:visible}
.star .led{animation:antblink 1.8s infinite}
.out .star .led{animation-duration:.6s}
.cat{position:absolute;left:0;top:0;width:22px;height:16px;z-index:3;cursor:pointer;transition:none}
.cat svg{width:100%;height:100%;overflow:visible}
.cat.sl{z-index:5}.cat .cs{display:none}.cat.sl .cs{display:inline}.cat.sl .cw{display:none}
.cat .tl{transform-box:fill-box;transform-origin:0 100%;animation:tail 1.6s ease-in-out infinite alternate}
@keyframes tail{from{transform:rotate(-10deg)}to{transform:rotate(14deg)}}
.cat.mv .cw .bd{animation:bob .2s ease-in-out infinite alternate}
.cat .zz{font:700 6px sans-serif;fill:#9fb8e8;animation:rise 2s infinite}
.bas .shelf i{position:absolute;bottom:4px;width:6px;height:13px;border-radius:2px;background:#7cc4ff}
.bas .shelf i:nth-child(2){left:9px}.bas .shelf i:nth-child(3){left:18px;background:#e2483d;width:8px;height:10px}
.shl{position:absolute;left:50%;top:262px;transform:translateX(-50%);font-size:11px;background:rgba(0,0,0,.65);color:#fff;padding:3px 7px;border-radius:8px;white-space:nowrap;z-index:6;display:none}
.shl.on{display:block}
.inv{position:absolute;left:13%;width:8%;min-width:26px;top:142px;height:38px;border-radius:4px;background:#e9edf2;border:1px solid #9aa8ba;box-sizing:border-box;z-index:2;cursor:pointer;transition:box-shadow .2s,background .2s}
.inv .isc{margin:3px;height:15px;border-radius:2px;background:#0c2a1f;color:#7dff9a;font:700 7px/7.5px monospace;text-align:center;overflow:hidden;white-space:nowrap;padding-top:.5px}
.inv .il{display:flex;gap:3px;justify-content:center;margin-top:5px}
.inv .il i{width:4px;height:4px;border-radius:50%;background:#49d16b}.inv .il i:nth-child(2){background:#ffc928}
.out .inv .il i:first-child{background:#ff5a5a}
.inv.zap{background:#ffe066;box-shadow:0 0 28px 6px #ffd84d;animation:flick .1s infinite}
@keyframes flick{50%{opacity:.4}}
.bat{position:absolute;left:21.5%;width:6%;min-width:20px;top:186px;height:46px;border-radius:3px;background:#3d4a5c;z-index:2;cursor:pointer;overflow:hidden}
.bat b{position:absolute;left:3px;right:3px;bottom:3px;height:calc((100% - 6px) * var(--soc,.7));background:#49d16b;border-radius:1px;transition:height 2s}
.bat.low b{background:#ff5a5a}
.bat.chg b{background:linear-gradient(0deg,#49d16b 0 60%,#9dffb4 80%,#49d16b);background-size:100% 30px;animation:chg 1s linear infinite}
@keyframes chg{from{background-position:0 30px}to{background-position:0 0}}
.bat::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(180deg,transparent 0 13px,#3d4a5c 13px 15px)}
.tv{position:absolute;left:29%;width:9%;min-width:30px;top:162px;height:22px;border-radius:2px;background:#1b2738;border:2px solid #2b3445;box-sizing:border-box;z-index:2;cursor:pointer}
.tv.on{animation:tvf 1.2s steps(4) infinite}
@keyframes tvf{0%{background:#5ff3ff}25%{background:#7dff9a}50%{background:#ff6b9d}75%{background:#ffd84d}}
.tv.on+.tvg{display:block}
.tvg{position:absolute;left:24%;top:150px;width:22%;height:82px;background:radial-gradient(ellipse at 40% 25%,rgba(150,220,255,.28),transparent 70%);display:none;pointer-events:none;z-index:1}
.clock{position:absolute;left:31%;top:137px;width:20px;height:20px;z-index:2;cursor:pointer}
.win{position:absolute;left:38.4%;top:146px;width:13%;max-width:80px;height:40px;border:4px solid #fff;border-radius:3px;box-shadow:0 0 0 2px #8a5a3c;background:linear-gradient(#6fbcf7,#cfeaff);overflow:hidden;transition:background 2s;z-index:1;cursor:pointer;box-sizing:content-box}
.win::after{content:"";position:absolute;left:50%;top:0;bottom:0;width:3px;margin-left:-1.5px;background:#fff}
.twi .win{background:linear-gradient(#3b4f8f,#ffcf9a)}
.night .win{background:linear-gradient(#0a1430,#1d2c52)}
.w-rain .win,.w-storm .win,.w-snow .win{background:linear-gradient(#8a9aae,#c7d1dc)}
.night.w-rain .win,.night.w-storm .win,.night.w-snow .win{background:linear-gradient(#0b1220,#26324a)}
.win i{position:absolute;inset:0;display:none}
.w-rain .win i,.w-storm .win i{display:block;background:repeating-linear-gradient(105deg,transparent 0 6px,rgba(255,255,255,.6) 6px 7px);background-size:20px 20px;animation:rain .35s linear infinite}
.w-snow .win i{display:block;background-image:radial-gradient(1.5px 1.5px at 6px 6px,#fff 50%,transparent);background-size:16px 16px;animation:snow 3s linear infinite}
.fan{position:absolute;left:47%;top:132px;width:44px;margin-left:-22px;z-index:2;cursor:pointer}
.fan svg{display:block;width:44px;height:22px;overflow:visible}
.fan .fb{transform-box:view-box;transform-origin:22px 12px;animation:fanS var(--fan,1.4s) linear infinite}
.fan .fb2{animation-delay:calc(var(--fan,1.4s) / -2)}
.fan.stop .fb{animation-play-state:paused}
@keyframes fanS{0%{transform:scaleX(1)}50%{transform:scaleX(-1)}100%{transform:scaleX(1)}}
.fan s{position:absolute;left:16px;top:18px;width:12px;height:12px;border-radius:50%;background:#fff6c8;opacity:.25;transition:opacity .6s}
.lamp .fan s{opacity:1;box-shadow:0 0 60px 30px rgba(255,220,120,.35)}
.plant{position:absolute;left:49%;top:190px;width:20px;height:42px;z-index:2;cursor:pointer}
.plant .pot{position:absolute;bottom:0;left:3px;width:14px;height:11px;background:#b5562f;border-radius:1px 1px 4px 4px}
.plant svg{position:absolute;bottom:10px;left:0;width:20px;height:31px;transform-origin:50% 100%;transform:scale(var(--grow,.6));transition:transform 3s}
.plant.wig svg{animation:wig .5s ease-in-out 4}
@keyframes wig{25%{transform:scale(var(--grow,.6)) rotate(-6deg)}75%{transform:scale(var(--grow,.6)) rotate(6deg)}}
.xtree{position:absolute;left:40%;top:184px;width:28px;height:48px;z-index:2;display:none}
.xmas .xtree{display:block}
.xtree svg{width:100%;height:100%;overflow:visible}
.xtree .lt{animation:antblink 1.2s infinite}.xtree .lt:nth-of-type(2n){animation-delay:.4s}.xtree .lt:nth-of-type(3n){animation-delay:.8s}
.table{position:absolute;left:64%;width:10%;top:208px;height:24px;z-index:2}
.table::before{content:"";position:absolute;left:0;right:0;top:0;height:4px;background:#8a5a3c;border-radius:1px}
.table::after{content:"";position:absolute;left:3px;right:3px;top:4px;bottom:0;border-left:3px solid #8a5a3c;border-right:3px solid #8a5a3c}
.table i{position:absolute;left:40%;top:-7px;width:6px;height:7px;border-radius:0 0 2px 2px;background:#fff}
.fridge{position:absolute;left:78.5%;width:8%;min-width:24px;top:178px;height:54px;border-radius:3px;background:#dfe6ee;border:1px solid #9aa8ba;box-sizing:border-box;z-index:2;cursor:pointer}
.fridge::before{content:"";position:absolute;left:0;right:0;top:18px;height:1px;background:#9aa8ba}
.fridge::after{content:"";position:absolute;left:3px;top:6px;width:2px;height:8px;background:#9aa8ba;box-shadow:0 18px 0 #9aa8ba}
.dock{position:absolute;left:74%;top:224px;width:8px;height:8px;border-radius:2px 2px 0 0;background:#3d4a5c;z-index:2}
.dock::after{content:"";position:absolute;left:2px;top:2px;width:4px;height:3px;border-radius:2px;background:#49d16b;animation:antblink 1.6s infinite}
.vac{position:absolute;left:0;top:222px;width:22px;height:10px;z-index:2;cursor:pointer;display:none}
.vac.on{display:block}
.vac::before{content:"";position:absolute;inset:0;border-radius:11px 11px 3px 3px;background:#2b3445;box-shadow:inset 0 -3px 0 #1b2230}
.vac::after{content:"";position:absolute;left:12px;top:2px;width:4px;height:3px;border-radius:2px;background:#5ff3ff;animation:antblink 1s infinite}
.vac.dk::after{background:#49d16b}
.bucket{position:absolute;left:50%;top:220px;width:14px;height:12px;background:#9aa3b2;border-radius:0 0 4px 4px;z-index:2;display:none}
.drip{position:absolute;left:calc(50% + 5px);top:132px;width:4px;height:6px;border-radius:50%;background:#7cc4ff;z-index:2;display:none;animation:dripA 1.6s linear infinite}
.w-rain .bucket,.w-storm .bucket,.w-rain .drip,.w-storm .drip{display:block}
@keyframes dripA{from{transform:translateY(0)}to{transform:translateY(86px);opacity:.3}}
.ball{position:absolute;left:0;top:220px;width:12px;height:12px;z-index:2;cursor:pointer}
.flows{position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none}
.flows path{fill:none;stroke-linecap:round}
.flows .w{stroke:#3d4a5c;stroke-width:2;opacity:.55}
.flows .d{stroke-width:2.4;stroke-dasharray:2 9;display:none;animation:flow .7s linear infinite}
.flows .d.rev{animation-direction:reverse}
.flows .d.on{display:inline}
@keyframes flow{to{stroke-dashoffset:-11}}
.out .flows .gw{stroke:#ff5a5a;stroke-dasharray:4 4;opacity:.8}
canvas{position:absolute;inset:0;width:100%;height:100%;z-index:5;pointer-events:none}
.away{position:absolute;left:11%;right:11%;top:132px;height:100px;z-index:7;display:none;flex-direction:column;align-items:center;justify-content:center;gap:8px;font-size:14px;color:#3b2a1a;text-align:center;padding:6px;background:rgba(246,234,211,.85)}
.away.on{display:flex}
.btn{font:inherit;font-size:14px;min-height:40px;padding:6px 12px;border-radius:10px;border:1px solid var(--divider-color,#ccc);background:var(--card-background-color,#fff);color:var(--primary-text-color,#222);cursor:pointer}
.btn.on{background:var(--primary-color,#03a9f4);color:#fff;border-color:transparent}
.gear{position:absolute;top:8px;right:8px;width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.75);color:#333;cursor:pointer;z-index:8;display:flex;align-items:center;justify-content:center;padding:0}
.film .status{display:none}.film .gear{opacity:.12}
.status{display:flex;flex-wrap:wrap;gap:6px 14px;padding:10px 14px 12px;font-size:14px;color:var(--primary-text-color)}
.status .mood{color:var(--secondary-text-color);flex-basis:100%;font-size:13px}
.sheet{position:relative;z-index:20;color:var(--primary-text-color);padding:6px 12px 10px;border-top:1px solid var(--divider-color,#ddd)}
.quick{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 8px}
.chip{font:inherit;font-size:13px;min-height:32px;padding:4px 10px;border-radius:16px;border:1px solid var(--divider-color,#ccc);background:transparent;color:var(--secondary-text-color);cursor:pointer}
.chip.on{background:var(--primary-color,#03a9f4);border-color:transparent;color:#fff}
.acc{border-top:1px solid var(--divider-color,#ddd)}
.acc summary{list-style:none;cursor:pointer;padding:9px 2px;font-size:14px;display:flex;justify-content:space-between;align-items:center}
.acc summary::-webkit-details-marker{display:none}
.acc summary::after{content:"›";font-size:18px;color:var(--secondary-text-color);transition:transform .2s}
.acc[open] summary::after{transform:rotate(90deg)}
.ab{padding:0 2px 10px;display:flex;flex-direction:column;gap:6px}
.btn.sm{min-height:32px;padding:4px 10px;font-size:13px;border-radius:8px}
.sr{display:flex;justify-content:space-between;gap:10px;font-size:13px;padding:2px 0}
.sr span{color:var(--secondary-text-color)}.sr b{font-weight:500;text-align:right}
.pick{position:absolute;left:13%;right:13%;top:138px;z-index:12;display:none;flex-direction:column;gap:6px;padding:10px 12px;border-radius:12px;background:rgba(15,26,38,.93);color:#fff;font-size:13px;box-shadow:0 6px 20px rgba(0,0,0,.35)}
.pick.on{display:flex}
.pick b{font-size:14px;font-weight:600}
.pick .pl{display:flex;flex-wrap:wrap;gap:6px}
.pick .pb{font:inherit;font-size:13px;min-height:32px;padding:4px 10px;border-radius:8px;border:1px solid #5ff3ff;background:transparent;color:#5ff3ff;cursor:pointer}
.pick .pb.on{background:#5ff3ff;color:#0f1a26}
.pick small{color:#9fb3c8;font-size:11px}
.toast{position:absolute;left:50%;bottom:16px;transform:translate(-50%,10px);z-index:13;padding:5px 12px;border-radius:14px;background:rgba(15,26,38,.9);color:#fff;font-size:12px;opacity:0;transition:opacity .25s,transform .25s;pointer-events:none;white-space:nowrap}
.toast.on{opacity:1;transform:translate(-50%,0)}
.sheet[hidden],.egg[hidden]{display:none}
.sh{display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;font-size:17px}
.grp{border-top:1px solid var(--divider-color,#ddd);padding:10px 0}
.gt{font-size:13px;color:var(--secondary-text-color);margin-bottom:6px}
.rng{display:grid;grid-template-columns:70px minmax(0,1fr) 44px;align-items:center;gap:8px;min-height:40px;font-size:14px}
.rng input{width:100%;accent-color:var(--primary-color,#03a9f4)}
.rng output{text-align:right;font-variant-numeric:tabular-nums}
.row{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.sw{display:flex;align-items:center;justify-content:space-between;min-height:42px;font-size:14px;gap:10px}
.sw input{width:22px;height:22px;accent-color:var(--primary-color,#03a9f4)}
.hint{font-size:12px;color:var(--secondary-text-color);margin-top:6px}
.lnk{display:inline-flex;align-items:center;min-height:40px;padding:6px 14px;border-radius:10px;text-decoration:none;font-size:14px;background:#1f2937;color:#fff}
.lnk.mono{background:#ffb52e;color:#1a1300}
.foot{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12px;color:var(--secondary-text-color);padding-top:4px}
.egg{position:absolute;inset:0;z-index:30;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:14px}
.eggc{background:var(--card-background-color,#fff);color:var(--primary-text-color);border-radius:16px;padding:16px;max-width:300px;text-align:center;font-size:14px}
.eggc b{display:block;font-size:16px;margin-bottom:6px}
.eggc .row{justify-content:center;margin:10px 0}
`;

const ROOF_SVG = (u) => `<svg class="roof" viewBox="0 0 100 132" preserveAspectRatio="none"><defs><clipPath id="rc${u}"><polygon points="0,124 50,16 100,124"/></clipPath></defs>
<rect x="68" y="30" width="6.5" height="40" fill="#9c4a33"/><path d="M68 38h6.5M68 46h6.5M68 54h6.5M68 62h6.5" stroke="#7a3a28" stroke-width=".8" vector-effect="non-scaling-stroke"/><rect x="67" y="27" width="8.5" height="4" fill="#6b3426"/>
<polygon points="-1,126 50,13 101,126" fill="#7a3a28"/>
<polygon points="0,124 50,16 100,124" fill="#c2533a"/>
<g clip-path="url(#rc${u})" stroke="#9c3f2b" stroke-width="1.2" vector-effect="non-scaling-stroke" fill="none"><path vector-effect="non-scaling-stroke" d="M0 28h100M0 36h100M0 44h100M0 52h100M0 60h100M0 68h100M0 76h100M0 84h100M0 92h100M0 100h100M0 108h100M0 116h100"/></g>
<polygon points="16,91.4 30,61.2 30,74.9 16,104.9" fill="#1d3557" stroke="#c9d3de" stroke-width="1.2" vector-effect="non-scaling-stroke"/>
<path d="M23 76.3v14.6M16 98.2l14-30.2" stroke="#5b8fc7" stroke-width=".8" vector-effect="non-scaling-stroke" fill="none"/>
<polygon class="pvg" points="16,91.4 30,61.2 30,74.9 16,104.9" fill="#7fd3ff"/>
<polygon points="8,124 50,34 92,124" fill="#e6d3b0"/>
<path d="M29 79V124M50 34V124M71 79V124" stroke="#c9ad85" stroke-width="2.5" vector-effect="non-scaling-stroke"/>
<polygon class="snowcap" points="0,124 50,16 100,124 97,124 50,21 3,124" fill="#fff"/>
<rect class="snowcap" x="66.5" y="25" width="9.5" height="3" fill="#fff"/>
<rect x="8" y="124" width="84" height="8" fill="#a0703f"/>
</svg>`;
const TREE_SVG = `<svg viewBox="0 0 78 108"><rect x="32" y="56" width="8" height="52" fill="#6b4429"/><g class="crown"><g class="wb" stroke="#6b4429" stroke-width="3" fill="none" stroke-linecap="round"><path d="M36 60L20 34M36 56L52 30M36 50V18M26 42L14 40M46 40L60 36"/><path d="M14 33h8M47 29h8M33 17h7" stroke="#fff" stroke-width="3"/></g><circle class="cr" cx="36" cy="36" r="26" fill="#3f8f4a"/><circle class="cr2" cx="18" cy="50" r="15" fill="#357a3f"/><circle class="cr2" cx="56" cy="48" r="16" fill="#357a3f"/><g class="bl" fill="#ffc6dc"><circle cx="24" cy="30" r="3"/><circle cx="44" cy="22" r="3"/><circle cx="50" cy="44" r="3"/><circle cx="16" cy="48" r="3"/><circle cx="34" cy="46" r="3"/></g><g class="ap" fill="#e2483d"><circle cx="26" cy="34" r="3"/><circle cx="46" cy="28" r="3"/><circle cx="40" cy="48" r="3"/><circle cx="56" cy="52" r="3"/></g></g></svg>`;
const XTREE_SVG = `<svg viewBox="0 0 34 60"><rect x="15" y="50" width="4" height="10" fill="#6b4429"/><polygon points="17,6 30,26 4,26" fill="#2e8b57"/><polygon points="17,16 33,40 1,40" fill="#2e8b57"/><polygon points="17,28 34,52 0,52" fill="#277a4c"/><path d="M17 0l1.8 4h4l-3.2 2.4 1.2 4-3.8-2.6-3.8 2.6 1.2-4L11.2 4h4z" fill="#ffd84d"/><circle class="lt" cx="12" cy="22" r="1.6" fill="#ff5a5a"/><circle class="lt" cx="21" cy="24" r="1.6" fill="#5ff3ff"/><circle class="lt" cx="9" cy="36" r="1.6" fill="#ffd84d"/><circle class="lt" cx="24" cy="35" r="1.6" fill="#ff6b9d"/><circle class="lt" cx="16" cy="44" r="1.6" fill="#49d16b"/><circle class="lt" cx="6" cy="48" r="1.6" fill="#5ff3ff"/><circle class="lt" cx="27" cy="48" r="1.6" fill="#ff5a5a"/></svg>`;
const FLOOR = { 0: 12, 1: 120, 2: 228 };
const OBJ_SAY = {
  car: ['Наша машинка 🚗', 'Заряджаю від сонця — безкоштовно!'], star: ['Starlink: інтернет є навіть без світла 🛰'], boil: ['Котел гріє підвал 🔥', 'Тепло — це теж енергія'],
  radio: ['📻 Слухаю новини…'], suit: ['Тривожна валіза зібрана ✅'], cat: ['Мяу! 🐱 — каже кіт', 'Кіт мене не слухається 😅', 'Котику, не лізь до інвертора!'],
  fan: ['Вітерець! 🌬', 'Охолоджую процесори'], tv: ['О, мультики! 📺', 'Вимикаю, досить телевізора'], win: ['Пташка! 🐦', 'Привіт, пташко!'],
  plant: ['Не чіпай, воно росте 🌱'], fridge: ['Холодненька олійка ❄', 'Там тільки олива і батарейки'], vac: ['Пилько каже: «біп-біп» 🧹', 'Пилько, ти молодець!'],
  lamp: ['Світло! 💡', 'Економимо кіловати'], ball: ['М’ячик! ⚽']
};

class TehnikLiveCard extends HTMLElement {
  static getConfigForm() {
    const ent = (domain) => ({ entity: domain ? { domain } : {} });
    return {
      schema: [
        { name: 'g_src', type: 'expandable', flatten: true, title: '🔌 Джерела ТЕХНіКА', schema: [
          { name: 'auto_sources', selector: { boolean: {} } },
          { name: 'deye_card', selector: { text: {} } },
          { name: 'grafik_place', selector: { text: {} } },
        ] },
        { name: 'g_energy', type: 'expandable', flatten: true, title: '⚡ Енергія (вручну)', schema: [
          { name: 'power_entity', selector: ent('sensor') },
          { name: 'battery_entity', selector: ent('sensor') },
          { name: 'battery_power_entity', selector: ent('sensor') },
          { name: 'battery_power_invert', selector: { boolean: {} } },
          { name: 'grid_entity', selector: ent() },
          { name: 'grid_invert', selector: { boolean: {} } },
          { name: 'grid_power_entity', selector: ent('sensor') },
          { name: 'grid_power_invert', selector: { boolean: {} } },
          { name: 'pv_entity', selector: ent('sensor') },
          { name: 'shock_kw', selector: { number: { min: 0.5, max: 200, step: 0.5, mode: 'box', unit_of_measurement: 'кВт' } } },
          { name: 'cool_kw', selector: { number: { min: 0.5, max: 200, step: 0.5, mode: 'box', unit_of_measurement: 'кВт' } } },
        ] },
        { name: 'g_home', type: 'expandable', flatten: true, title: '🏠 Дім', schema: [
          { name: 'ev_power_entity', selector: ent('sensor') },
          { name: 'boiler_entity', selector: ent() },
        ] },
        { name: 'g_weather', type: 'expandable', flatten: true, title: '🌦 Погода', schema: [
          { name: 'weather_entity', selector: ent('weather') },
        ] },
        { name: 'g_alert', type: 'expandable', flatten: true, title: '🚨 Відключення і тривога', schema: [
          { name: 'outage_entity', selector: ent() },
          { name: 'outage_warn_min', selector: { number: { min: 5, max: 180, step: 5, mode: 'box', unit_of_measurement: 'хв' } } },
          { name: 'alarm_entity', selector: ent() },
          { name: 'alarm_warn_entity', selector: ent() },
        ] },
        { name: 'g_people', type: 'expandable', flatten: true, title: '👋 Люди', schema: [
          { name: 'person_entities', selector: { entity: { domain: 'person', multiple: true } } },
        ] },
      ],
      computeLabel: (s) => ({
        auto_sources: 'Брати сутності з карток Deye · LCD і «Графік відключень»', deye_card: 'Картка Deye · LCD (назва)', grafik_place: 'Локація графіка (сенсор)',
        ev_power_entity: 'Зарядка електромобіля (потужність)', boiler_entity: 'Котел опалення',
        power_entity: 'Потужність навантаження', battery_entity: 'Заряд батареї (SOC, %)', battery_power_entity: 'Потужність батареї',
        battery_power_invert: 'Інвертувати знак потужності батареї', grid_entity: 'Наявність мережі', grid_invert: 'Інвертувати стан мережі',
        grid_power_entity: 'Потужність мережі', grid_power_invert: 'Інвертувати знак потужності мережі',
        shock_kw: 'Поріг «удару струмом»', pv_entity: 'Сонячна генерація', cool_kw: 'Поріг «сонцезахисних окулярів»',
        weather_entity: 'Погода', outage_entity: 'Наступне відключення', outage_warn_min: 'Попереджати за',
        alarm_entity: 'Повітряна тривога', alarm_warn_entity: 'Можлива загроза (жовтий рівень)', person_entities: 'Хто приходить додому'
      }[s.name] || s.title),
      computeHelper: (s) => ({
        auto_sources: 'Ручні поля нижче мають перевагу над автоматичними',
        boiler_entity: 'climate, switch або binary_sensor. Без нього котел гріє взимку або нижче +10 °C',
        deye_card: 'Порожньо — Біп запитає на будинку, якщо карток кілька',
        battery_power_entity: 'Додатне значення = заряд. Якщо навпаки — увімкни інвертування',
        grid_power_entity: 'Додатне значення = споживання з мережі. Якщо навпаки — увімкни інвертування',
        grid_entity: 'binary_sensor (увімкнено = мережа є) або сенсор напруги мережі, В',
        shock_kw: 'Коли навантаження перевищить це значення, Біпа «вдарить струмом»',
        cool_kw: 'Коли генерація вища — Біп надягає окуляри, а на даху світяться панелі',
        outage_entity: 'Час наступного відключення (timestamp), хвилини до нього або binary_sensor «скоро відключення»',
        alarm_entity: 'binary_sensor: увімкнено = тривога. Біп іде в укриття',
        person_entities: 'Коли людина повертається додому, Біп вітається'
      }[s.name]),
    };
  }
  static getStubConfig(hass) {
    const st = (hass && hass.states) || {}, ids = Object.keys(st);
    const one = (re, units) => {
      const m = ids.filter((i) => re.test(i) && (!units || units.includes(String(st[i].attributes.unit_of_measurement || '').toLowerCase())));
      return m.length === 1 ? m[0] : undefined;
    };
    const c = { shock_kw: 5 };
    const p = one(/^sensor\..*load.*power/, ['w', 'kw']); if (p) c.power_entity = p;
    const b = one(/^sensor\..*battery.*(soc|state_of_charge|capacity)/, ['%']); if (b) c.battery_entity = b;
    const w = one(/^weather\./); if (w) c.weather_entity = w;
    return c;
  }

  setConfig(c) { this._cfg = { shock_kw: 5, cool_kw: 3, outage_warn_min: 30, auto_sources: true, ...c }; this._snap = null; if (this._built) { this._readHass(); this._syncSources(); } }
  set hass(h) { this._hass = h; if (this._built) this._readHass(); }
  getCardSize() { return 8; }
  getGridOptions() { return { columns: 12, min_columns: 6, rows: 'auto' }; }

  connectedCallback() {
    if (!this._built) this._build();
    this._run = true; this._last = performance.now();
    this._place();
    if (this._hass) this._readHass();
    if ('IntersectionObserver' in window) {
      this._io = this._io || new IntersectionObserver((es) => { this._vis = es[0].isIntersecting; });
      this._io.observe(this);
    }
    if ('ResizeObserver' in window) {
      this._ro = this._ro || new ResizeObserver(() => this._layout());
      this._ro.observe(this.$('scene'));
    }
    cancelAnimationFrame(this._raf); this._raf = requestAnimationFrame(this._loop);
  }
  disconnectedCallback() {
    this._run = false; cancelAnimationFrame(this._raf); this._clearTm(); this._stopFilm();
    if (this._io) this._io.disconnect(); if (this._ro) this._ro.disconnect();
    if (this._bip) { this._bip.destroy(); this._bip = null; }
    if (this._pib) { this._pib.destroy(); this._pib = null; }
    this._killRoam();
  }

  $(id) { return this.shadowRoot.getElementById(id); }

  _build() {
    this._built = true; this.S = loadS(); this._vis = true;
    try { this._localCh = JSON.parse(localStorage.getItem(LSC) || '{}'); } catch (e) { this._localCh = {}; }
    Object.assign(this, { _lock: 0, _cur: null, _awake: 0, _testOut: 0, _testSleep: 0, _tAlarm: 0, _tWarn: 0, _tWx: 0, _tWxI: 0, _tXmas: 0, _shockCd: 0,
      _da: 0, _tms: [], _film: [], _taps: [], _chat: 40, _sceneT: 15, _infoT: 25, _tick: 0, _pers: {}, _ball: { x: -1, v: 0, r: 0 }, _fwT: 0, _nyT: 0,
      _warnSay: 0, _vac: { x: -1, tgt: null, t: 6, dir: 1 }, _lampF: null, _lampT: 0, _tvOn: false, _fanT: 0, _ev: 0, _cat: { x: -1, tgt: null, t: 3, dir: 1, flee: 0 } });
    const u = Math.random().toString(36).slice(2, 7);
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>${BUDDY_CSS}${CARD_CSS}</style>
<ha-card>
 <div class="scene" id="scene">
  <div class="sky"></div><div class="stars"></div>
  <div class="sun" id="sun"></div><div class="moon" id="moon"></div>
  <div class="fw" id="fw"></div>
  <div class="clouds"><b></b><b></b></div>
  <div class="bird" id="bird"></div>
  <div class="precip"></div>
  <div class="tree" id="tree">${TREE_SVG}</div>
  <div class="leaves"><i></i><i></i><i></i><i></i></div>
  <div class="soil"></div><div class="grass"></div><div class="flowers"></div>
  <div class="pole"></div><div class="bush"></div>
  <div class="car" data-o="car"><svg viewBox="0 0 66 32"><path d="M4 22q0-6 6-7l9-7q3-2 7-2h14q4 0 7 3l6 6q8 1 9 7v4H4z" fill="#2f6fb5"/><path d="M21 9q2-1.5 5-1.5h6V15H14zM35 7.5h5q3 0 5 2l4 5.5H35z" fill="#bfe3ff"/><path d="M4 22h58" stroke="#245a96" stroke-width="1"/><circle cx="16" cy="26" r="5.5" fill="#1b2230"/><circle cx="16" cy="26" r="2.2" fill="#9aa8ba"/><circle cx="51" cy="26" r="5.5" fill="#1b2230"/><circle cx="51" cy="26" r="2.2" fill="#9aa8ba"/><rect x="58" y="18" width="4" height="2.5" rx="1" fill="#ffd84d"/><circle class="port" cx="8" cy="18" r="1.6" fill="#5ff3ff"/></svg></div>
  <div class="fence"></div><div class="snowman"></div>
  <div class="bas" id="bas"><div class="bl"></div><div class="bb"></div>
   <div class="shelf"><i class="jar" style="left:1px"></i><i class="jar t" style="left:9px"></i><i class="jar y" style="left:17px"></i></div>
   <div class="shelf shelf2"><i class="jar t" style="left:2px"></i><i class="jar" style="left:10px"></i><i class="jar" style="left:18px;background:#7cc4ff"></i></div>
   <div class="crate"></div>
   <div class="peg"><i></i><i></i><i></i></div><div class="wbench" id="wbench"></div><div class="spk"></div>
   <div class="gb"></div><div class="bike" id="bike"><svg viewBox="0 0 26 24"><circle class="wh" cx="18" cy="17" r="6" fill="none" stroke="#3d4a5c" stroke-width="2" stroke-dasharray="4 2"/><path d="M5 23h16M8 23l3-12h7l-1 6M11 11l-2-3h4" stroke="#5b6b7d" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="7" y="6" width="7" height="2.5" rx="1" fill="#2b3445"/></svg></div>
   <div class="wsh"></div><div class="radio" data-o="radio"></div><div class="router"></div>
   <div class="bench"></div><div class="suit" data-o="suit"></div>
   <div class="boil" data-o="boil"><i></i></div>
  </div>
  <div class="found"></div>
  <div class="gf" id="gf"></div>
  <div class="slab"></div>
  <div class="hatch" id="hatch"></div>
  <div class="ladd" id="ladd"></div>
  <div class="smk"><i></i><i></i><i></i></div>
  ${ROOF_SVG(u)}
  <div class="vane"><svg viewBox="0 0 22 16"><path d="M11 16V4" stroke="#3a3f4a" stroke-width="1.5"/><g class="vr"><path d="M3 5h16l-3-3M19 5l-3 3" stroke="#3a3f4a" stroke-width="1.5" fill="none"/></g><circle cx="11" cy="4" r="1.6" fill="#ffd84d"/></svg></div>
  <div class="star" data-o="star"><svg viewBox="0 0 18 16"><path d="M9 16V9" stroke="#9aa8ba" stroke-width="1.6"/><rect x="2" y="2" width="14" height="8" rx="1.5" fill="#f4f6f8" stroke="#9aa8ba" stroke-width=".8" transform="rotate(-18 9 6)"/><circle class="led" cx="9" cy="11.5" r="1" fill="#5ff3ff"/></svg></div>
  <div class="beacon"></div>
  <button class="tsign" id="tsign" aria-label="ТЕХНіКА">Т</button>
  <div class="abed" id="abed"><div class="hb"></div><div class="lg"></div><div class="mt"></div><div class="pw"></div><div class="pw pw2"></div></div><div class="zzb"><i>z</i><i>Z</i><i>Z</i></div>
  <div class="hole"></div>
  <div class="nl"></div>
  <div class="ladu" id="ladu"></div>
  <div class="win" data-o="win" id="win"><i></i></div>
  <svg class="clock" data-o="clock" viewBox="0 0 26 26"><circle cx="13" cy="13" r="11.5" fill="#fff" stroke="#6b4429" stroke-width="2.4"/><line id="hh" x1="13" y1="13" x2="13" y2="7.5" stroke="#333" stroke-width="2.2" stroke-linecap="round"/><line id="mm" x1="13" y1="13" x2="13" y2="4.5" stroke="#333" stroke-width="1.4" stroke-linecap="round"/><circle cx="13" cy="13" r="1.4" fill="#d62828"/></svg>
  <div class="tv" data-o="tv" id="tv"></div><div class="tvg"></div>
  <div class="fan" data-o="fan" id="fan"><svg viewBox="0 0 44 22"><rect x="21" y="0" width="2" height="8" fill="#555"/><path class="fb" d="M22 11.5h19q2 1-1 2H22z" fill="#8a5a3c"/><path class="fb fb2" d="M22 11.5h19q2 1-1 2H22z" fill="#6b4429"/><rect x="17" y="7" width="10" height="7" rx="3" fill="#3d4a5c"/></svg><s></s></div>
  <div class="inv" data-o="inv" id="inv"><div class="isc" id="isc">—</div><div class="il"><i></i><i></i></div></div>
  <div class="bat" data-o="bat" id="bat"><b></b></div>
  <div class="plant" data-o="plant" id="plant"><svg viewBox="0 0 22 34"><path d="M11 34V8" stroke="#3b8a4b" stroke-width="2"/><path d="M11 24q-9-2-10-10q8 1 10 8zM11 18q9-2 10-10q-8 1-10 8zM11 10q-5-3-4-9q5 3 4 9z" fill="#49a35b"/></svg><div class="pot"></div></div>
  <div class="easel" id="easel"><i></i></div><div class="pic"></div>
  <div class="xtree">${XTREE_SVG}</div>
  <div class="table" id="table"><i></i></div>
  <div class="fridge" data-o="fridge"></div>
  <div class="dock" id="dock"></div>
  <div class="bucket"></div><div class="drip"></div>
  <svg class="ball" data-o="ball" id="ball" viewBox="0 0 14 14"><circle cx="7" cy="7" r="6.5" fill="#fff" stroke="#333" stroke-width=".8"/><path d="M7 4.2l2.4 1.8-.9 2.8H5.5l-.9-2.8z" fill="#222"/></svg>
  <div class="vac" data-o="vac" id="vac"></div>
  <div class="cat" id="cat" data-o="cat"><svg viewBox="0 0 22 16"><g class="cw"><path class="tl" d="M3 10q-3-4 0-8" stroke="#e8913a" stroke-width="2" fill="none" stroke-linecap="round"/><g class="bd"><ellipse cx="9" cy="11" rx="7" ry="4" fill="#e8913a"/><circle cx="16.5" cy="7.5" r="4" fill="#e8913a"/><path d="M13.5 5l0.5-4 2.5 3M17 4l2.5-3 0.5 4" fill="#e8913a"/><circle cx="18" cy="7" r=".8" fill="#1b2230"/><path d="M6 14v2M10 14v2M13 14v2" stroke="#c46f22" stroke-width="1.6"/><path d="M5 9h3M5 11h3" stroke="#c46f22" stroke-width=".8"/></g></g><g class="cs"><ellipse cx="11" cy="12" rx="8" ry="4" fill="#e8913a"/><circle cx="17" cy="11" r="3.2" fill="#e8913a"/><path d="M15 9l.5-3 2 2M18 8l2-2 .3 3" fill="#e8913a"/><path d="M4 13q4 3 10 1" stroke="#c46f22" stroke-width="1.4" fill="none"/><text class="zz" x="17" y="4">z</text></g></svg></div>
  <svg class="flows" id="flows"></svg>
  <div class="blanket" id="blanket"></div>
  <canvas id="dark"></canvas>
  <div class="shl" id="shl">🛡 Біп в укритті</div>
  <div class="away" id="away"><div>Біп гуляє по дашборду 🚶</div><button class="btn" id="home">Покликати додому</button></div>
  <div class="pick" id="pick"></div><div class="toast" id="toast"></div>
  <div class="flash"></div>
  <button class="gear" id="gear" aria-label="Налаштування"><ha-icon icon="mdi:cog"></ha-icon></button>
 </div>
 <div class="status" id="status"></div>
 <div class="sheet" id="sheet" hidden>
  <div class="sh"><b>Налаштування Біпа</b><button class="btn sm" id="close" aria-label="Закрити">✕</button></div>
  <div class="quick" id="quick"><button class="chip" data-q="talk">💬 Фрази</button><button class="chip" data-q="scenes">🎬 Сценки</button><button class="chip" data-q="sleep">😴 Сон уночі</button><button class="chip" data-q="pib">👧 Піб удома</button><button class="chip" data-q="pylko">🧹 Пилько</button><button class="chip" data-q="roam">🚶 По дашборду</button></div>
  <details class="acc"><summary>🔌 Джерела даних</summary><div class="ab" id="srcs"></div></details>
  <details class="acc"><summary>🎨 Зовнішність</summary><div class="ab">
   <label class="rng">Ноги<input type="range" id="leg" min="8" max="50"><output id="legv"></output></label>
   <label class="rng">Зріст<input type="range" id="size" min="80" max="130"><output id="sizev"></output></label>
   <label class="rng">Піб: ноги<input type="range" id="pleg" min="8" max="46"><output id="plegv"></output></label>
   <label class="rng">Піб: зріст<input type="range" id="psize" min="80" max="125"><output id="psizev"></output></label>
   <div class="row" id="presets">${PRESETS.map((p) => `<button class="btn sm" data-l="${p[1]}" data-z="${p[2]}">${p[0]}</button>`).join('')}</div>
   <div class="row">«Т»: <button class="btn sm" data-t="cyan">Бірюзова</button><button class="btn sm" data-t="amber">Жовто-гаряча</button></div>
   <div class="row" id="xmas">🎄 <button class="btn sm" data-x="auto">Авто</button><button class="btn sm" data-x="on">Завжди</button><button class="btn sm" data-x="off">Вимк</button></div>
   <div class="hint">Новорічний настрій «Авто» — з 15 грудня по 14 січня. У будиночку зріст обмежений висотою кімнат.</div>
  </div></details>
  <details class="acc"><summary>🧪 Перевірка реакцій</summary><div class="ab">
   <div class="row" id="tests"><button class="btn sm" data-x="film">🎥 Режим зйомки</button><button class="btn sm" data-x="move">🦿 Механіка</button><button class="btn sm" data-x="shock">⚡ Удар</button><button class="btn sm" data-x="out">🔦 Відключення</button><button class="btn sm" data-x="warn">⏰ Скоро відключення</button><button class="btn sm" data-x="alarm">🛡 Тривога</button><button class="btn sm" data-x="wx">🌦 Погода</button><button class="btn sm" data-x="dance">🔋 Танець</button><button class="btn sm" data-x="sleep">😴 Сон</button><button class="btn sm" data-x="guest">👋 Гість</button><button class="btn sm" data-x="xmas">🎄 Новий рік</button><button class="btn sm" data-x="scene">🎬 Сценка</button></div>
   <div class="hint">Сенсори не змінюються. «Режим зйомки» — усі реакції підряд ~2 хв без рядка стану; «Механіка» — хода, біг, стрибки й драбина за пів хвилини, зупинити шестернею.</div>
  </div></details>
  <details class="acc"><summary>💛 ТЕХНіКА</summary><div class="ab">
   <div class="row"><a class="lnk" href="${YT}" target="_blank" rel="noopener">▶ YouTube</a><a class="lnk mono" href="${MONO}" target="_blank" rel="noopener">💛 Підтримати</a></div>
   <div class="foot"><span>Tehnik-live · Біп v${VERSION}</span><button class="btn sm" id="reset">Скинути налаштування</button></div>
  </div></details>
 </div>
 <div class="egg" id="egg" hidden><div class="eggc"><b>Біп дякує, що ти тут! 💛</b>Цього робота створив канал ТЕХНіКА. Якщо Біп тебе потішив, підтримай автора.<div class="row"><a class="lnk" id="e1" target="_blank" rel="noopener">▶ YouTube</a><a class="lnk mono" id="e2" target="_blank" rel="noopener">💛 Банка</a></div><button class="btn" id="eggx">Закрити</button></div></div>
</ha-card>`;
    const $ = (i) => this.$(i);
    const card = root.querySelector('ha-card'); this._card = card;
    const openS = (o) => { $('sheet').hidden = !o; if (o) this._syncSources(); };
    $('gear').onclick = () => { if (this._film.length) { this._stopFilm(); return; } this._syncSheet(); openS($('sheet').hidden); };
    $('close').onclick = () => openS(false);
    $('leg').oninput = (e) => this._set({ leg: +e.target.value });
    $('size').oninput = (e) => this._set({ size: +e.target.value });
    $('pleg').oninput = (e) => this._set({ pibLeg: +e.target.value }, true, true);
    $('psize').oninput = (e) => this._set({ pibSize: +e.target.value }, true, true);
    $('presets').onclick = (e) => { const b = e.target.closest('button'); if (b) this._set({ leg: +b.dataset.l, size: +b.dataset.z }); };
    root.querySelectorAll('[data-t]').forEach((b) => (b.onclick = () => this._set({ tcol: b.dataset.t })));
    $('xmas').onclick = (e) => { const b = e.target.closest('button'); if (b) this._set({ xmas: b.dataset.x }, true); };
    $('quick').onclick = (e) => { const b = e.target.closest('[data-q]'); if (!b) return; const k = b.dataset.q; this._set({ [k]: !this.S[k] }, true); if (k === 'roam' || k === 'pib') this._place(); };
    $('srcs').onclick = (e) => { const b = e.target.closest('[data-p]'); if (!b) return; if (b.dataset.p === 're') { this._discover(true); this._toast('Шукаю картки ТЕХНіКА…'); } else { this._pickOpen = b.dataset.p; this._syncSources(); } };
    $('pick').onclick = (e) => { const b = e.target.closest('[data-v]'); if (!b) return; this._pickOpen = null; this._pick(b.dataset.k, b.dataset.v); };
    $('home').onclick = () => { this._set({ roam: false }, true); this._place(); };
    $('reset').onclick = () => { this.S = { ...DEF }; saveS(this.S); this._place(); this._syncSheet(); };
    $('tests').onclick = (e) => { const b = e.target.closest('button'); if (b) this._test(b.dataset.x); };
    $('tsign').onclick = () => this._egg(5);
    $('eggx').onclick = () => { $('egg').hidden = true; };
    $('scene').addEventListener('click', (e) => {
      const b = this._bip; if (!b || !this._home || e.composedPath().includes(b.el)) return;
      const o = e.target.closest && e.target.closest('[data-o]'); if (o) { this._obj(o.dataset.o, o); return; }
      if (e.target.closest && e.target.closest('button')) return;
      const r = this.$('scene').getBoundingClientRect(), tx = e.clientX - r.left, ty = e.clientY - r.top;
      b.lookAt(tx, 2500, clamp((ty - (r.height - b.floor - b.h * b.s)) / 30, -1.5, 1.5));
      if (ty > 132 && ty < 240 && b.level === 1 && !b.climb && ['idle', 'torch', 'tired'].includes(b.state) && this._lock < Date.now()) { b.pause = 5; b.goTo(tx - b.base / 2, null, 66); }
    });
  }

  _set(o, noShape, pibShape) {
    this.S = { ...this.S, ...o }; saveS(this.S);
    if (pibShape && this._pib) { this._pib.shape({ leg: this.S.pibLeg, size: this.S.pibSize, tcol: this.S.tcol }); this._pib.cls(); }
    if (!noShape && this._bip) { this._bip.shape(this.S); this._layout(); }
    this._syncSheet(); this._status();
  }
  _syncSheet() {
    const $ = (i) => this.$(i), S = this.S;
    $('pleg').value = S.pibLeg; $('plegv').textContent = S.pibLeg; $('psize').value = S.pibSize; $('psizev').textContent = S.pibSize + '%';
    $('leg').value = S.leg; $('legv').textContent = S.leg; $('size').value = S.size; $('sizev').textContent = S.size + '%';
    this.shadowRoot.querySelectorAll('[data-q]').forEach((b) => b.classList.toggle('on', !!S[b.dataset.q]));
    this.shadowRoot.querySelectorAll('[data-t]').forEach((b) => b.classList.toggle('on', b.dataset.t === S.tcol));
    this.shadowRoot.querySelectorAll('#xmas [data-x]').forEach((b) => b.classList.toggle('on', b.dataset.x === S.xmas));
    this.$('scene').style.setProperty('--tl', T_COL[S.tcol] || T_COL.cyan);
  }

  /* де живе Біп: у будиночку чи на всьому дашборді */
  _place() {
    if (this._bip) { this._bip.destroy(); this._bip = null; }
    this._killRoam(); this._clearTm(); this._lock = 0; this._cur = null;
    this._sheltered = false; this._walkScene = 0; this._inBed(false);
    this.$('shl').classList.remove('on');
    let world, opts;
    const taken = window.__tehnikLive && window.__tehnikLive !== this;
    if (this.S.roam && !taken) {
      const host = document.createElement('div');
      host.style.cssText = 'position:fixed;left:0;right:0;bottom:0;height:230px;pointer-events:none;z-index:4';
      const sr = host.attachShadow({ mode: 'open' });
      sr.innerHTML = `<style>${BUDDY_CSS}.stage{position:relative;width:100%;height:100%}.buddy{pointer-events:auto}</style><div class="stage"></div>`;
      document.body.appendChild(host); this._roamHost = host; window.__tehnikLive = this;
      world = sr.querySelector('.stage'); opts = { base: 78, floor: 2 }; this._home = false;
    } else {
      world = this.$('scene'); opts = { base: 48, floor: FLOOR[1], maxH: 76 }; this._home = true;
    }
    this.$('away').classList.toggle('on', !this._home);
    const b = new Buddy(world, opts); b.shape(this.S); this._bip = b;
    if (this._home) { const bl = this.$('blanket'); world.insertBefore(b.el, bl); world.insertBefore(b.bub, this.$('dark').nextSibling); b.x = world.clientWidth * 0.62; }
    b.el.addEventListener('click', (e) => { e.stopPropagation(); this._tap(); });
    if (this._pib) { this._pib.destroy(); this._pib = null; }
    this._pc = { cur: null, lock: 0, ev: 0, sceneT: 10, walk: 0 };
    if (this.S.pib) {
      const sc = this.$('scene'), p = new Buddy(sc, { base: 46, floor: FLOOR[1], maxH: 72, kind: 'pib' });
      p.shape({ leg: this.S.pibLeg, size: this.S.pibSize, tcol: this.S.tcol });
      sc.insertBefore(p.el, this.$('blanket')); sc.insertBefore(p.bub, this.$('dark').nextSibling); p.x = sc.clientWidth * 0.4; p.dir = -1;
      p.el.addEventListener('click', (e) => { e.stopPropagation(); this._pibTap(); });
      this._pib = p;
    }
    if (this._home) {
      const obst = (q) => { if (q.level !== 1) return null; const o = [], v = this._vac, G = this._geo; if (this.S.pylko && v.x >= 0) o.push([v.x, v.x + 22, 10, v.mv || 0, 'vac']); if (this.$('hatch').classList.contains('open')) o.push([G.h0, G.h1, 12, 0, 'hatch']); return o; };
      [b, this._pib].forEach((q) => { if (!q) return; q.obst = obst; q.onHop = (k) => { if (k === 'vac' && this._cur !== 'shelter' && Math.random() < 0.5 && this.S.talk) q.say(rnd(q.pibK ? ['Оп! Пилько, бережись 💜', 'Скік-скік!'] : ['Гоп! Вибач, Пилько 😄', 'Перестрибую робопилосос!', 'Гоп-ля!']), 1800); }; });
    }
    this._syncSheet(); this._layout(); this._status();
  }
  _killRoam() {
    if (this._roamHost) { this._roamHost.remove(); this._roamHost = null; }
    if (window.__tehnikLive === this) window.__tehnikLive = null;
  }
  /* геометрія: діапазони поверхів і дроти енергії */
  _layout() {
    const sc = this.$('scene'); if (!sc) return; const W = sc.clientWidth || 360, b = this._bip; this._W = W;
    { const a = this.$('abed'), ht = this.$('hatch'); this._geo = { dock: this.$('dock').offsetLeft, abed: a.offsetLeft + a.offsetWidth * 0.5, h0: ht.offsetLeft, h1: ht.offsetLeft + ht.offsetWidth }; }
    if (b) {
      const B = b.base;
      if (this._home) {
        const bx = this._bedX(b), lx = Math.max(this._lad('up').c - HOLE - B / 2 + 1, this._bedX(this._pib || b) + 4);
        this._ranges = { 0: [W * 0.235, W * 0.765 - B], 1: [W * 0.11 + 10, W * 0.89 - 10 - B], 2: [Math.min(bx, lx) - 14, Math.max(bx, lx)] };
      } else this._ranges = null;
      b.range = this._ranges ? this._ranges[b.level] : null;
      if (this._pib && this._ranges) this._pib.range = this._ranges[this._pib.level];
    }
    const bl = this.$('blanket'), ab = this.$('abed');
    bl.style.left = (ab.offsetLeft + ab.offsetWidth * 0.27) + 'px'; bl.style.width = (ab.offsetWidth * 0.46) + 'px';
    const X = (p) => (W * p).toFixed(1);
    const P = {
      pv: `M${X(0.252)} 86V137H${X(0.17)}V142`,
      bat: `M${X(0.17)} 180V183H${X(0.245)}V186`,
      load: `M${X(0.21)} 152H${X(0.47)}V146`,
      grid: `M${X(0.05)} 134Q${X(0.08)} 146 ${X(0.11) - 0} 142L${X(0.13)} 150`,
      ev: `M${X(0.11)} 206Q${X(0.09)} 226 46 224`,
    };
    const col = { pv: '#ffd84d', bat: '#49d16b', load: '#5ff3ff', grid: '#ff9a3c', ev: '#7dff9a' };
    this.$('flows').innerHTML = Object.keys(P).map((k) => `<path class="w ${k === 'grid' ? 'gw' : ''}" d="${P[k]}"/><path class="d" id="f-${k}" d="${P[k]}" stroke="${col[k]}"/>`).join('');
    this._fl = {}; Object.keys(P).forEach((k) => { this._fl[k] = this.$('f-' + k); });
    this._flowState = '';
  }
  _lad(k) { const e = this.$(k === 'up' ? 'ladu' : 'ladd'); return { c: e.offsetLeft + e.offsetWidth / 2, w: e.offsetWidth }; }
  _ladX(k, who) { const b = who || this._bip; return this._lad(k).c - (b ? b.base / 2 : 24); }
  _spotX(name) {
    const b = this._bip, B = b ? b.base : 48, el = (i) => this.$(i), mid = (e) => e.offsetLeft + e.offsetWidth / 2 - B / 2;
    if (name === 'bed') { const e = el('abed'); return e.offsetLeft + e.offsetWidth * 0.45 - B / 2; }
    if (name === 'inv') return mid(el('inv')) + B * 0.25;
    if (name === 'window') return mid(el('win'));
    if (name === 'plant') return el('plant').offsetLeft - B * 0.72;
    if (name === 'table') return mid(el('table'));
    if (name === 'tv') return mid(el('tv')) + B * 1.1;
    if (name === 'bench') { const s = this.$('bas'); return s.offsetLeft + s.offsetWidth * 0.8 - B / 2; }
    if (name === 'workbench') { const s = this.$('bas'); return s.offsetLeft + s.offsetWidth * 0.33 - B / 2; }
    if (name === 'bike') { const s = this.$('bas'); return s.offsetLeft + s.offsetWidth * 0.55 - B / 2; }
    return b ? b.x : 0;
  }
  /* маршрут з урахуванням поверхів і драбин */
  _go(level, x, cb, speed = 52, who) {
    const b = who || this._bip; if (!b) return;
    if (!this._home && b === this._bip) { b.goTo(x, cb, speed); return; }
    if (b.climb) { b.pend = [level, x, cb, speed]; return; }
    b.pend = null; b.wait = null;
    if (b.level === level) { b.goTo(x, cb, speed); return; }
    const up = level > b.level, k = up ? (b.level === 0 ? 'down' : 'up') : (b.level === 2 ? 'up' : 'down'), L = this._lad(k), nl = b.level + (up ? 1 : -1), hb = b.base / 2;
    const goal = (nl === level ? x : this._ladX(nl === 1 && up ? 'up' : 'down', b)) + hb;
    /* вгору — стати перед драбиною; вниз — підійти до краю отвору */
    const side = up ? (nl === 2 ? -1 : Math.sign(goal - L.c) || 1) : (b.level === 2 ? -1 : b.cx < L.c ? -1 : 1), ex = (up ? L.c : L.c + side * HOLE) - hb, v = Math.max(speed, 48), from = b.cx < L.c ? -1 : 1;
    const other = b === this._bip ? this._pib : this._bip;
    const busy = () => { const c = other && other.climb; return c && c.lad === k && !(c.up === up && c.q > 0.5); };
    const start = () => {
      if (busy()) {
        const aside = b.level === 2 ? -46 : b.level === 0 ? 40 : (up ? from : side) * 38;
        b.wait = () => { if (!busy()) { b.wait = null; b.goTo(ex, start, v); } };
        b.goTo(L.c + aside - hb, null, v); return;
      }
      const mood = b.state === 'tired' ? 1.7 : b.state === 'torch' ? 1.25 : 1;
      b.startClimb(FLOOR[nl], () => {
        b.level = nl; if (this._ranges) b.range = this._ranges[nl];
        const p = b.pend; b.pend = null;
        p ? this._go(p[0], p[1], p[2], p[3], b) : this._go(level, x, cb, speed, b);
      }, { lx: L.c, lw: L.w, side, lad: k, off: HOLE, beat: clamp(18 / speed, 0.17, 0.5) * mood * (up ? 1 : 0.92) });
    };
    b.goTo(ex, start, v);
  }
  _toGround(cb, who) {
    const b = who || this._bip; if (!b) return;
    if ((!this._home && b === this._bip) || b.level === 1) { cb && cb(); return; }
    const lx = this._ladX(b.level === 0 ? 'down' : 'up');
    this._go(1, lx + (b.level === 0 ? 50 : -40) * (b.kind === 'pib' ? 1.4 : 1), cb, 70, b);
  }
  _inBed(on) {
    const b = this._bip; this._bed = !!on && this._home;
    if (b) b.lift = this._bed ? 8 + 12 * b.u : 0;
    const bl = this.$('blanket'); clearTimeout(this._blT); if (bl) { if (this._bed) this._blT = setTimeout(() => { if (this._bed) bl.classList.add('on'); }, 1000); else bl.classList.remove('on'); }
    const sc = this.$('scene'); if (sc) sc.classList.toggle('sleeping', this._bed);
  }

  _tm(fn, ms) { this._tms.push(setTimeout(fn, ms)); }
  _tmE(tok, fn, ms) { this._tm(() => { if (this._ev === tok) fn(); }, ms); }
  _clearTm() { (this._tms || []).forEach(clearTimeout); this._tms = []; }
  _say(t, ms) { if (this._bip && this.S.talk) this._bip.say(t, ms); }

  /* ---------- Піб: друга мешканка будиночка ---------- */
  _bedX(b) { const e = this.$('abed'); return e.offsetLeft + e.offsetWidth * (b && b.kind === 'pib' ? 0.64 : 0.36) - (b ? b.base : 48) / 2; }
  _pEvent(ms) { const pc = this._pc; pc.lock = Date.now() + ms; pc.cur = 'event'; return (pc.ev = (pc.ev || 0) + 1); }
  _pEnd() { const pc = this._pc, p = this._pib; pc.ev = (pc.ev || 0) + 1; pc.lock = 0; pc.cur = null; pc.walk = 0; if (p) { p.setProp(''); } const e = this.$('easel'); if (e) e.classList.remove('painting'); }
  _pTm(tok, fn, ms) { this._tm(() => { if (this._pc.ev === tok) fn(); }, ms); }
  _pSay(t, ms) { if (this._pib && this.S.talk) this._pib.say(t, ms); }
  _pibEnter(m) {
    const p = this._pib, pc = this._pc; if (!p) return;
    pc.cur = m; p.stop(); p.pend = null; p.setProp(''); p.lift = 0; pc.walk = 0;
    if (m === 'shelter') {
      p.setState('alert'); p.emote('scare', 700); p.hold = 0.65;
      this._go(0, this._spotX('bench') - 24, () => { if (pc.cur !== 'shelter') return; p.dir = 1; p.setState('shelter'); p.lift = p.seat(17); }, 115, p);
      return;
    }
    if (m === 'sleep') {
      p.setState('idle');
      this._go(2, this._bedX(p), () => { if (pc.cur !== 'sleep') return; p.dir = -1; p.setState('lie'); p.lift = 4 + 12 * p.u; this._pSay('Добраніч, Біпе 💜', 2200); }, 50, p);
      return;
    }
    if (m === 'torch') p.setState('torch');
    else if (m === 'tired') p.setState('tired');
    else if (m === 'warn') { p.setState('idle'); p.flash('alert', 3000); this._pSay('Біпе, допоможи зарядити телефони! 📱', 3000); }
    else p.setState('idle');
    this._toGround(null, p);
  }
  _pibScene(name) {
    const p = this._pib, pc = this._pc; if (!p) return;
    const tk = this._pEvent(40000); pc.cur = 'scene'; p.stop(); p.setProp(''); p.setState('idle');
    const D = { paint: 8000, water: 5200, readcat: 9000, sit: 6000, window: 4500, drink: 5000, stretch: 3000, squat: 4000, wave: 2500 }[name] || 5000;
    const go = () => {
      if (pc.ev !== tk) return;
      if (name === 'paint') { p.dir = 1; p.setState('paint'); p.setProp('brush'); this.$('easel').classList.add('painting'); this._pSay(rnd(['Малюю сонечко ☀️', 'Це буде портрет Біпа 🎨', 'Трохи рожевого — і готово!']), 3000); }
      else if (name === 'water') { p.dir = 1; p.setState('water'); p.setProp('can'); const pl = this.$('plant'); pl.classList.remove('wig'); void pl.offsetWidth; pl.classList.add('wig'); this._pSay('Квіточко, пий водичку 🌸', 2600); }
      else if (name === 'readcat') { p.setState('read'); p.setProp('book'); this._cat.tgt = p.x + p.base + 6; this._cat.t = 9; this._pSay(rnd(['Жила-була батарейка… 📖', 'Котику, слухай казку 🐱']), 3200); }
      else if (name === 'window') { p.flash('wow', D); p.lookAt(p.x + p.base / 2, D, -1.5); this._pSay(rnd(['Яке гарне небо 💜', 'Хочу на вулицю!']), 2600); }
      else if (name === 'drink') { p.setState('drink'); p.setProp('cup'); this._pSay('Чай з малиною 🍵', 2400); }
      else p.setState(name);
      this._pTm(tk, () => { p.setState('idle'); this._pEnd(); }, D);
    };
    const spot = { paint: () => this.$('easel').offsetLeft - p.base * 0.78, water: () => this._spotX('plant'), window: () => this._spotX('window'), drink: () => this._spotX('table') + 26 }[name];
    if (spot) this._go(1, spot(), go, 46, p); else if (p.level !== 1) this._toGround(go, p); else go();
  }
  _pibJoin(kind, ms) {
    const p = this._pib, pc = this._pc; if (!p || pc.cur === 'shelter' || pc.cur === 'sleep') return;
    const tk = this._pEvent(ms + 26000); p.stop(); p.setProp('');
    if (kind === 'dance') this._go(1, this._bip.W * 0.5 - p.base / 2, () => { if (pc.ev !== tk) return; p.setState('dance'); this._pTm(tk, () => { p.setState('idle'); this._pEnd(); }, ms); }, 85, p);
    if (kind === 'wave') { p.setState('wave'); p.jump(); this._pTm(tk, () => { p.setState('idle'); this._pEnd(); }, ms); }
    if (kind === 'tea') this._go(1, this._spotX('table') + 28, () => { if (pc.ev !== tk) return; p.dir = -1; p.setState('drink'); p.setProp('cup'); this._pSay('А мені чай з малиною 🍵', 2600); this._pTm(tk, () => { p.setState('idle'); this._pEnd(); }, ms); }, 60, p);
  }
  _pibTap() {
    const p = this._pib; if (!p) return;
    if (p.state === 'lie') { this._awake = Date.now() + 60000; this._testSleep = 0; this._end(); p.flash('wow', 1200); p.say('Ой! Я вже не сплю 💜'); return; }
    if (this._pc.cur === 'shelter') { p.flash('alert', 1500); p.say('Тихенько, ми в укритті 🤫', 2200); return; }
    const free = this._pc.lock < Date.now() && !p.climb && ['idle', 'torch', 'tired'].includes(p.state), r = Math.random();
    if (free && r < 0.2) { const tk = this._pEvent(1600); p.stop(); p.setState('flip'); p.say('Ух! 🤸‍♀️', 1500); this._pTm(tk, () => { p.setState('idle'); this._pEnd(); }, 950); }
    else if (free && r < 0.4) { const tk = this._pEvent(2600); p.stop(); p.setState('wave'); p.say('Привіт! Я Піб 💜', 2000); this._pTm(tk, () => { p.setState('idle'); this._pEnd(); }, 2400); }
    else { p.flash(rnd(['love', 'wink', 'happy']), 1800); p.jump(); p.say(rnd(PHR_PIB)); }
  }
  _pibStep(dt) {
    const p = this._pib, pc = this._pc; if (!p) return;
    const now = Date.now();
    if (pc.lock < now && !p.climb) { const m = this._mode(); if (m !== pc.cur) this._pibEnter(m); }
    if (pc.cur === 'idle' && this.S.scenes && pc.lock < now && p.level === 1 && !p.climb && p.target === null) {
      pc.sceneT -= dt;
      if (pc.sceneT <= 0) { pc.sceneT = 16 + Math.random() * 26; this._pibScene(rnd(['paint', 'paint', 'water', 'readcat', 'readcat', 'sit', 'window', 'drink', 'stretch', 'squat'])); }
    }
    const b = this._bip;
    if (b && pc.cur === 'idle' && this._cur === 'idle' && pc.lock < now && this._lock < now && p.level === 1 && b.level === 1 && Math.abs(p.x - b.x) < 70 && !p.target) {
      pc.meetT = (pc.meetT == null ? 20 : pc.meetT) - dt;
      if (pc.meetT <= 0) { pc.meetT = 40 + Math.random() * 40; p.dir = b.x > p.x ? 1 : -1; b.dir = -p.dir; p.lookAt(b.x + 24, 2500); b.lookAt(p.x + 24, 2500); this._say(rnd(['Піб, привіт! 👋', 'Піб, ходімо пограємо?', 'Піб, ти моя найкраща подруга 💙']), 2400); this._pibJoin('wave', 2200); p.flash('love', 2200); }
    }
    const sp = { torch: 28, tired: 20 }[p.state] || 40;
    const wander = p.level === 1 && !p.climb && !p.wait && ((pc.lock < now && ['idle', 'torch', 'tired'].includes(p.state)) || pc.walk > 0);
    p.update(dt, wander, pc.walk || sp);
  }

  /* ---------- джерела: картки ТЕХНіКА (Deye · LCD і Графік відключень) ---------- */
  _walk(node, fn) {
    if (Array.isArray(node)) { node.forEach((n) => this._walk(n, fn)); return; }
    if (!node || typeof node !== 'object') return;
    if (typeof node.type === 'string') fn(node);
    Object.keys(node).forEach((k) => { const v = node[k]; if (v && typeof v === 'object') this._walk(v, fn); });
  }
  async _discover(force) {
    const h = this._hass; if (!h || !h.connection || this._cfg.auto_sources === false) return;
    if (this._discBusy || (!force && this._discT > Date.now())) return;
    this._discBusy = true; this._discT = Date.now() + 10 * 60000;
    const deye = [], gcards = [];
    const panels = Object.values(h.panels || {}).filter((p) => p && p.component_name === 'lovelace');
    for (const p of panels) {
      let cfg; const url = p.url_path === 'lovelace' ? null : p.url_path;
      try { cfg = await h.connection.sendMessagePromise({ type: 'lovelace/config', url_path: url }); } catch (e) { continue; }
      const dash = p.title || (url ? url : 'Огляд');
      this._walk(cfg, (c) => {
        if (c.type === 'custom:deye-lcd-tehnika' || c.type === 'custom:deye-lcd-8k') deye.push({ cfg: c, dash });
        if (c.type === 'custom:grafik-tehnik' || c.type === 'custom:svitla-ryska-card') gcards.push(c);
      });
    }
    const seen = {};
    deye.forEach((d) => { let l = String(d.cfg.card_name || '').trim() || `Deye · LCD — ${d.dash}`; seen[l] = (seen[l] || 0) + 1; if (seen[l] > 1) l += ` (${seen[l]})`; d.label = l; });
    const places = [];
    gcards.forEach((g) => this._gPlaces(g).forEach((pl) => { if (!places.some((x) => x.today === pl.today)) places.push(pl); }));
    this._found = { deye, places, done: true };
    this._discBusy = false;
    this._readHass(); this._syncSources();
  }
  _gPlaces(g) {
    const h = this._hass, reg = h.entities || {}, st = h.states || {};
    const src = ['svitlo', 'yasno', 'dtek'].includes(g.source) ? g.source : 'alerts';
    const list = [], add = (today, tomorrow, name) => { if (today && !list.some((p) => p.today === today)) list.push({ today, tomorrow: tomorrow || '', name: String(name || '').trim(), source: src }); };
    add(g.today_entity, g.tomorrow_entity, g.location);
    const manual = g.auto_locations === false || Array.isArray(g.locations);
    if (manual) (Array.isArray(g.locations) ? g.locations : []).forEach((it) => it && add(it.today_entity, it.tomorrow_entity, it.name));
    else {
      const ids = Object.keys(st);
      const auto = src === 'svitlo' ? ids.filter((i) => i.startsWith('sensor.') && Array.isArray(st[i].attributes.today_48half))
        : src === 'yasno' ? ids.filter((i) => /^sensor\..*_electricity$/.test(i) && Array.isArray(st[i].attributes.options) && st[i].attributes.options.includes('outage'))
        : src === 'dtek' ? ids.filter((i) => /^calendar\..*_outage_schedule$/.test(i) && !/_possible_outage_schedule$/.test(i))
        : ids.filter((i) => i.startsWith('sensor.') && reg[i] && reg[i].platform === 'alerts_energy_outages' && ('planned_periods' in st[i].attributes || 'periods' in st[i].attributes) && !/tomorrow|zavtra|завтра/i.test(i + (st[i].attributes.friendly_name || '')));
      auto.sort().forEach((id) => add(id, '', ''));
    }
    const names = g.names && typeof g.names === 'object' ? g.names : {};
    list.forEach((p) => {
      if (src === 'alerts' && !p.tomorrow) {
        const dev = reg[p.today] && reg[p.today].device_id;
        p.tomorrow = Object.keys(st).find((i) => i !== p.today && reg[i] && dev && reg[i].device_id === dev && /tomorrow|zavtra|завтра/i.test(i + (st[i].attributes.friendly_name || ''))) || '';
      }
      const dev = h.devices && reg[p.today] && h.devices[reg[p.today].device_id];
      p.name = p.name || String(names[p.today] || '').trim() || (dev && (dev.name_by_user || dev.name)) || (st[p.today] && st[p.today].attributes.friendly_name) || p.today;
    });
    return list;
  }
  _choice(key) { return this._cfg[key] || (this._localCh || {})[key] || ''; }
  _deyeSel() {
    const f = this._found; if (!f || !f.deye.length) return null;
    const want = this._choice('deye_card');
    return f.deye.find((d) => d.label === want) || (f.deye.length === 1 || !want ? f.deye[0] : f.deye[0]);
  }
  _placeSel() {
    const f = this._found; if (!f || !f.places.length) return null;
    const want = this._choice('grafik_place');
    return f.places.find((p) => p.today === want) || f.places[0];
  }
  _needPick() {
    const f = this._found; if (!f || !f.done || this._cfg.auto_sources === false) return null;
    if (f.deye.length > 1 && !f.deye.some((d) => d.label === this._choice('deye_card'))) return 'deye';
    if (f.places.length > 1 && !this._cfg.outage_entity && !f.places.some((p) => p.today === this._choice('grafik_place'))) return 'place';
    return null;
  }
  _deyeVals() {
    const d = this._deyeSel(); if (!d) return null;
    const c = d.cfg, n = [2, 3].includes(Number(c.inverter_count)) ? Number(c.inverter_count) : 1;
    const F = (i, k) => (i === 0 ? k : `inverter_${i + 1}_${k}`);
    const sum = (key, inv, pvStrings) => {
      let tot = null;
      for (let i = 0; i < n; i++) {
        let v = this._kw(c[F(i, key)], true);
        if (v == null && pvStrings) { for (let s = 1; s <= 6; s++) { const x = this._kw(c[F(i, `pv_${s}_power`)], true); if (x != null) v = (v || 0) + x; } }
        if (v == null) continue;
        if (inv && c[F(i, inv)] === true) v = -v;
        tot = (tot || 0) + v;
      }
      return tot;
    };
    const socs = []; for (let i = 0; i < n; i++) { const s = this._st(c[F(i, 'battery_soc')]); const v = s ? parseFloat(s.state) : NaN; if (!isNaN(v)) socs.push(v); }
    let grid = null; for (let i = 0; i < n; i++) { const s = this._st(c[F(i, 'grid_connected')]); if (!s || ['unavailable', 'unknown'].includes(s.state)) continue; grid = grid || s.state !== 'off'; }
    let bp = sum('battery_power', 'invert_battery'); if (bp != null) bp = -bp * (c.battery_power_x2 === true ? 2 : 1);
    const on = (k) => typeof c[k] === 'string' && c[k] && String((this._st(c[k]) || {}).state || '').toLowerCase() === 'on';
    const anyAl = ['alarm_air', 'alarm_yellow', 'alarm_red'].some((k) => typeof c[k] === 'string' && c[k]);
    const alarm = !anyAl ? null : on('alarm_red') ? 2 : on('alarm_yellow') ? 1 : on('alarm_air') ? (c.alarm_yellow || c.alarm_red ? 1 : 2) : 0;
    const load = sum('load_power'), pv = sum('pv_power', null, true), gp = sum('grid_power', 'invert_grid');
    return { label: d.label, kw: load == null ? null : Math.abs(load), pv: pv == null ? null : Math.abs(pv), bp, gp,
      soc: socs.length ? socs.reduce((a, b) => a + b, 0) / socs.length : null, grid, alarm };
  }
  /* хвилин до наступного планового відключення за обраною локацією графіка */
  _placeOut() {
    const p = this._placeSel(); if (!p) return null;
    const st = (this._hass && this._hass.states) || {};
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Kyiv', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false })
      .formatToParts(new Date()).map(({ type, value }) => [type, value]));
    const date = `${parts.year}-${parts.month}-${parts.day}`, mins = (Number(parts.hour) % 24) * 60 + Number(parts.minute);
    const fromSlots = (slots) => { const cur = Math.floor(mins / 30); const i = slots.indexOf('planned', cur); if (i < 0) return { min: null, now: false }; return i === cur ? { min: 0, now: true } : { min: i * 30 - mins, now: false }; };
    const fromCal = (id) => { const s = st[id]; if (!s) return { min: null, now: false }; if (s.state === 'on') return { min: 0, now: true };
      const t = Date.parse(String(s.attributes.start_time || '').replace(' ', 'T')); return isNaN(t) ? { min: null, now: false } : { min: (t - Date.now()) / 60000, now: false }; };
    if (p.source === 'svitlo') {
      const a = st[p.today] ? st[p.today].attributes : {}, K = { on: 'live', off: 'planned' };
      const half = (v) => (Array.isArray(v) && v.length === 48 ? v.map((x) => K[String(x).toLowerCase()] || 'possible') : Array(48).fill('missing'));
      return fromSlots([...half(a.today_48half), ...half(a.tomorrow_48half)]);
    }
    if (p.source === 'yasno') return fromCal(p.today.replace(/^sensor\./, 'calendar.').replace(/_electricity$/, '_planned_outages'));
    if (p.source === 'dtek') return fromCal(p.today);
    const tom = (() => { const d = new Date(Date.UTC(+parts.year, +parts.month - 1, +parts.day + 1)); return d.toISOString().slice(0, 10); })();
    const bound = (t) => (t === '24:00' ? 48 : /^([01]\d|2[0-3]):(00|30)$/.test(t || '') ? Number(t.slice(0, 2)) * 2 + (t.slice(3) === '30' ? 1 : 0) : NaN);
    const day = (id, dd) => {
      const s = Array(48).fill('missing'), e = st[id]; if (!e || e.attributes.date !== dd) return s;
      s.fill('live'); const per = 'planned_periods' in e.attributes ? e.attributes.planned_periods : e.attributes.periods;
      (Array.isArray(per) ? per : []).forEach((x) => { const a = bound(x && x.start), b = bound(x && x.end); if (Number.isInteger(a) && Number.isInteger(b) && a < b) s.fill('planned', a, b); });
      return s;
    };
    let today = day(p.today, date); if (today[0] === 'missing' && p.tomorrow) today = day(p.tomorrow, date);
    const tomorrow = p.tomorrow ? day(p.tomorrow, tom) : (st[p.today] && st[p.today].attributes.date === tom ? day(p.today, tom) : Array(48).fill('missing'));
    return fromSlots([...today, ...tomorrow]);
  }
  async _pick(kind, value) {
    const key = kind === 'deye' ? 'deye_card' : 'grafik_place';
    this._localCh = { ...(this._localCh || {}), [key]: value };
    try { localStorage.setItem(LSC, JSON.stringify(this._localCh)); } catch (e) {}
    this._syncSources(); this._readHass();
    let where = 'local';
    const h = this._hass;
    if (h && h.user && h.user.is_admin && h.connection) {
      const seg = (location.pathname.split('/')[1] || 'lovelace'), url = seg === 'lovelace' ? null : seg;
      try {
        const cfg = await h.connection.sendMessagePromise({ type: 'lovelace/config', url_path: url });
        let n = 0; this._walk(cfg, (c) => { if (c.type === 'custom:' + TAG) { c[key] = value; n++; } });
        if (n) { await h.connection.sendMessagePromise({ type: 'lovelace/config/save', url_path: url, config: cfg }); where = 'all'; }
      } catch (e) { where = 'local'; }
    }
    this._toast(where === 'all' ? 'Збережено для всіх пристроїв ✓' : 'Збережено на цьому пристрої ✓');
  }
  _toast(t) { const el = this.$('toast'); el.textContent = t; el.classList.add('on'); clearTimeout(this._toastT); this._toastT = setTimeout(() => el.classList.remove('on'), 2600); }
  _syncSources() {
    const pk = this.$('pick'); if (!pk) return;
    const need = this._pickOpen || this._needPick(), f = this._found || { deye: [], places: [] };
    if (need) {
      const isD = need === 'deye', items = isD ? f.deye.map((d) => [d.label, d.label]) : f.places.map((p) => [p.today, p.name]);
      const cur = isD ? (this._deyeSel() || {}).label : (this._placeSel() || {}).today;
      pk.innerHTML = `<b>${isD ? 'Оберіть картку Deye · LCD' : 'Оберіть локацію графіка відключень'}</b><div class="pl">${items.map(([v, l]) => `<button class="pb${v === cur && this._pickOpen ? ' on' : ''}" data-k="${isD ? 'deye' : 'place'}" data-v="${esc(v)}">${esc(l)}</button>`).join('')}</div><small>${isD ? 'Біп братиме з неї енергію й тривогу' : 'Біп попереджатиме про відключення'}</small>`;
      pk.classList.add('on');
    } else pk.classList.remove('on');
    const src = this.$('srcs'); if (!src) return;
    const c = this._cfg, dv = this._deyeSel(), pl = this._placeSel();
    const row = (k, v) => `<div class="sr"><span>${k}</span><b>${v}</b></div>`;
    const auto = c.auto_sources !== false;
    src.innerHTML = (!auto ? '<div class="hint">Автоматичні джерела вимкнено в редакторі картки.</div>' : '') +
      row('Енергія', c.power_entity ? 'вручну' : auto && dv ? 'Deye · LCD «' + esc(dv.label) + '»' : (f.done ? 'не знайдено' : 'шукаю…')) +
      row('Тривога', c.alarm_entity ? 'вручну' : auto && dv && ['alarm_air', 'alarm_yellow', 'alarm_red'].some((k) => dv.cfg[k]) ? 'з Deye · LCD' : '—') +
      row('Відключення', c.outage_entity ? 'вручну' : auto && pl ? 'Графік · ' + esc(pl.name) : '—') +
      row('Погода', c.weather_entity ? 'вручну' : this._autoWeather() ? 'авто: ' + esc(this._autoWeather()) : '—') +
      `<div class="row">${f.deye.length > 1 ? '<button class="btn sm" data-p="deye">Змінити картку Deye</button>' : ''}${f.places.length > 1 ? '<button class="btn sm" data-p="place">Змінити локацію</button>' : ''}<button class="btn sm" data-p="re">Шукати знову</button></div>`;
  }
  _autoWeather() {
    if (this._cfg.weather_entity || this._cfg.auto_sources === false || !this._hass) return '';
    if (this._aw === undefined || this._awT < Date.now()) { const w = Object.keys(this._hass.states).filter((i) => i.startsWith('weather.')); this._aw = w.length === 1 ? w[0] : ''; this._awT = Date.now() + 60000; }
    return this._aw;
  }

  /* ---------- дані з HA ---------- */
  _st(e) { return e && this._hass && this._hass.states[e]; }
  _kw(e, signed) {
    const s = this._st(e); if (!s) return null; let v = parseFloat(s.state); if (isNaN(v)) return null;
    const u = String(s.attributes.unit_of_measurement || '').toLowerCase(); if (u === 'w') v /= 1000; else if (u === 'mw') v *= 1000;
    return signed ? v : Math.abs(v);
  }
  _truthy(e) {
    const s = this._st(e); if (!s) return false; const v = String(s.state).toLowerCase();
    if (['on', 'true', 'alert', 'active', 'alarm', 'тривога', 'yes'].includes(v)) return true;
    const n = parseFloat(v); return !isNaN(n) && n > 0;
  }
  _gridOn() {
    const c = this._cfg, st = this._st(c.grid_entity); if (!st) return true;
    const v = String(st.state).toLowerCase(); if (v === 'unavailable' || v === 'unknown') return true;
    let on; const n = parseFloat(v);
    if (!isNaN(n)) { const u = String(st.attributes.unit_of_measurement || '').toLowerCase(); on = u === 'v' ? n > 100 : n > 0; }
    else on = !['off', 'false', 'disconnected', 'off-grid', 'offline', 'no', 'відключено', 'немає'].includes(v);
    return c.grid_invert ? !on : on;
  }
  _outage() {
    const st = this._st(this._cfg.outage_entity); if (!st) return { min: null, soon: false };
    const v = String(st.state), lv = v.toLowerCase();
    if (lv === 'on' || lv === 'true') return { min: null, soon: true };
    if (/^\d{4}-\d{2}-\d{2}/.test(v)) { const t = Date.parse(v); return { min: isNaN(t) ? null : (t - Date.now()) / 60000, soon: false }; }
    const n = parseFloat(v); if (isNaN(n)) return { min: null, soon: false };
    const u = String(st.attributes.unit_of_measurement || '').toLowerCase();
    return { min: u === 'h' ? n * 60 : u === 's' ? n / 60 : n, soon: false };
  }
  _wx() {
    const T = [null, ['rainy', 12, 4], ['snowy', -6, 6], ['lightning-rainy', 18, 14], ['sunny', 33, 1]];
    let state = null, temp = null, wind = null;
    if (this._tWx > Date.now() && T[this._tWxI]) [state, temp, wind] = T[this._tWxI];
    else {
      const w = this._st(this._cfg.weather_entity || this._autoWeather());
      if (w) {
        state = w.state; temp = parseFloat(w.attributes.temperature); wind = parseFloat(w.attributes.wind_speed);
        const wu = String(w.attributes.wind_speed_unit || 'km/h').toLowerCase(); if (!isNaN(wind) && wu.includes('km')) wind /= 3.6;
      }
    }
    const s = String(state || '');
    let kind = 'clear';
    if (/lightning/.test(s)) kind = 'storm'; else if (/snow/.test(s)) kind = 'snow';
    else if (/rain|pouring|hail/.test(s)) kind = 'rain'; else if (/fog/.test(s)) kind = 'fog'; else if (/cloud/.test(s)) kind = 'cloudy';
    const t = temp == null || isNaN(temp) ? null : temp;
    return { kind, state: s, temp: t, wind: wind == null || isNaN(wind) ? null : wind, cold: kind === 'snow' || (t != null && t <= 0), hot: t != null && t >= 28, rain: kind === 'rain' || kind === 'storm' };
  }
  _season() { const m = new Date().getMonth(); return m >= 2 && m <= 4 ? 'spring' : m >= 5 && m <= 7 ? 'summer' : m >= 8 && m <= 10 ? 'autumn' : 'winter'; }
  _isXmas() {
    if (this._tXmas > Date.now() || this.S.xmas === 'on') return true;
    if (this.S.xmas === 'off') return false;
    const d = new Date(), m = d.getMonth(), day = d.getDate();
    return (m === 11 && day >= 15) || (m === 0 && day <= 14);
  }
  _isNY() {
    const d = new Date(), m = d.getMonth(), day = d.getDate(), h = d.getHours(), mi = d.getMinutes();
    return this._nyT > Date.now() || (m === 11 && day === 31 && h === 23 && mi >= 55) || (m === 0 && day === 1 && h === 0 && mi < 30);
  }
  _sunPos() {
    const s = this._st(this._cfg.sun_entity || 'sun.sun'); let el = null, az = null;
    if (s) { el = parseFloat(s.attributes.elevation); az = parseFloat(s.attributes.azimuth); }
    if (el == null || isNaN(el) || isNaN(az)) {
      const d = new Date(), h = d.getHours() + d.getMinutes() / 60;
      el = 50 * Math.sin((h - 6) / 12 * Math.PI); az = 90 + (h - 6) * 15;
      if (s && s.state === 'below_horizon' && el > 0) el = -10;
    }
    return { el, az };
  }
  _readHass() {
    const h = this._hass, c = this._cfg; if (!h || !c) return;
    if (!this._found) { this._found = { deye: [], places: [], done: false }; }
    this._discover();
    const D = (c.auto_sources !== false && this._deyeVals()) || {};
    const kw = c.power_entity ? this._kw(c.power_entity) : (D.kw ?? null), pv = c.pv_entity ? this._kw(c.pv_entity) : (D.pv ?? null);
    let bp = c.battery_power_entity ? this._kw(c.battery_power_entity, true) : (D.bp ?? null); if (c.battery_power_entity && bp != null && c.battery_power_invert) bp = -bp;
    let gp = c.grid_power_entity ? this._kw(c.grid_power_entity, true) : (D.gp ?? null); if (c.grid_power_entity && gp != null && c.grid_power_invert) gp = -gp;
    let soc = null; if (c.battery_entity) { const socS = this._st(c.battery_entity); soc = socS ? parseFloat(socS.state) : null; if (isNaN(soc)) soc = null; } else soc = D.soc ?? null;
    const grid = c.grid_entity ? this._gridOn() : (D.grid == null ? true : D.grid);
    const sun = h.states[c.sun_entity || 'sun.sun'];
    const hr = new Date().getHours();
    const night = sun ? sun.state === 'below_horizon' : (hr >= 22 || hr < 7);
    const alarm = c.alarm_entity || c.alarm_warn_entity ? (this._truthy(c.alarm_entity) ? 2 : this._truthy(c.alarm_warn_entity) ? 1 : 0) : (D.alarm || 0);
    const out = c.outage_entity ? this._outage() : (c.auto_sources !== false ? this._placeOut() || { min: null } : { min: null });
    const ev = this._kw(c.ev_power_entity);
    const p = this._snap; this._snap = { kw, pv, bp, gp, soc, grid, night, alarm, ev, outMin: out.min, outSoon: !!out.soon, hasGrid: !!(c.grid_entity || D.grid != null) };
    if (p && this._bip) {
      if (kw != null && p.kw != null && kw >= c.shock_kw && p.kw < c.shock_kw) this._trigger('shock');
      if (soc != null && p.soc != null && soc >= 100 && p.soc < 100) this._trigger('dance');
      if (p.grid && !grid && this._cur !== 'shelter') this._cur = null;
      if (!p.grid && grid) this._trigger('gridback');
      if (alarm === 1 && p.alarm === 0) { this._say(L.alarmY, 3500); this._bip.flash('alert', 3500); }
    }
    (c.person_entities || []).forEach((id) => {
      const s = h.states[id]; if (!s) return; const prev = this._pers[id]; this._pers[id] = s.state;
      if (prev && prev !== 'home' && s.state === 'home') this._greet(String(s.attributes.friendly_name || '').split(' ')[0]);
    });
    this._status();
  }
  _status() {
    const s = this._snap || {}, c = this._cfg || {}, el = this.$('status'); if (!el) return;
    const now = Date.now(), wx = this._wx(), parts = [];
    if (s.kw != null) parts.push(`⚡ ${s.kw.toFixed(1)} кВт`);
    if (s.pv != null) parts.push(`☀️ ${s.pv.toFixed(1)} кВт`);
    if (s.soc != null) parts.push(`🔋 ${Math.round(s.soc)}%`);
    if (s.hasGrid) parts.push(s.grid === false ? '🔴 Мережі немає' : '🟢 Мережа є');
    if (s.outMin != null && s.outMin > 0 && s.outMin < 360) { const m = Math.round(s.outMin); parts.push(`⏰ ${m >= 60 ? Math.floor(m / 60) + ' год ' + (m % 60 ? (m % 60) + ' хв' : '') : m + ' хв'}`.trim()); }
    if (wx.state) parts.push(`${{ rain: '🌧', storm: '⛈', snow: '❄️', fog: '🌫', cloudy: '☁️', clear: s.night ? '🌙' : '☀️' }[wx.kind]}${wx.temp != null ? ' ' + Math.round(wx.temp) + '°' : ''}`);
    if (s.alarm === 2 || this._tAlarm > now) parts.push('🚨 Тривога');
    if (s.ev != null && s.ev > 0.05) parts.push(`🚗 ${s.ev.toFixed(1)} кВт`);
    const moods = { idle: 'гуляє вдома', torch: 'світить ліхтариком', sleep: 'спить на горищі', tired: 'втомився', event: 'зайнятий', scene: 'має справи',
      shelter: 'в укритті', warn: 'попереджає про відключення' };
    const mood = !this._home ? 'гуляє по дашборду' : (moods[this._cur] || 'вдома');
    const html = (parts.length ? parts.map((p) => `<span>${p}</span>`).join('') : '<span>Обери сенсори в редакторі картки</span>') + `<span class="mood">Біп ${mood}</span>`;
    if (html !== this._sHtml) { this._sHtml = html; el.innerHTML = html; }
    const sc = this.$('scene'), out = s.grid === false || this._testOut > now, cl = (k, on) => sc.classList.toggle(k, !!on);
    /* небо, сонце, місяць */
    const sp = this._sunPos(), W = sc.clientWidth || 360, night = s.night || this._testSleep > now || (s.night == null && sp.el < -4);
    const xs = (az) => W * (0.04 + 0.92 * clamp((((az % 360) + 360) % 360 - 60) / 240, 0, 1));
    const roofY = (x) => { const xr = (x / W - 0.04) / 0.92 * 100; return xr < -3 || xr > 103 ? 236 : 16 + 2.16 * Math.abs(xr - 50); };
    const ys = (e, x) => Math.max(14, Math.min(236 - clamp(e, -10, 60) / 60 * 222, roofY(x) - 18));
    const sun = this.$('sun'), moon = this.$('moon');
    const sx = xs(sp.az), mx = xs(sp.az + 180);
    sun.style.left = sx + 'px'; sun.style.top = ys(sp.el, sx) + 'px';
    moon.style.left = mx + 'px'; moon.style.top = ys(clamp(-sp.el, 15, 60), mx) + 'px';
    cl('night', night); cl('twi', !night && sp.el < 8);
    cl('out', out);
    ['rain', 'storm', 'snow', 'fog', 'cloudy'].forEach((k) => cl('w-' + k, wx.kind === k));
    ['spring', 'summer', 'autumn', 'winter'].forEach((k) => cl('s-' + k, this._season() === k));
    cl('xmas', this._isXmas());
    const bo = this._st(c.boiler_entity);
    cl('heat', bo ? (['heat', 'on', 'heating', 'auto'].includes(String(bo.state).toLowerCase()) || bo.attributes.hvac_action === 'heating') && bo.attributes.hvac_action !== 'idle' : (this._season() === 'winter' || (wx.temp != null && wx.temp < 10)));
    cl('evc', s.ev != null && s.ev > 0.05);
    cl('radio-on', this._cur === 'shelter');
    const al = this._tAlarm > now ? 2 : s.alarm; cl('al-red', al === 2); cl('al-yel', al === 1);
    const lampOn = this._lampT > now && this._lampF != null ? this._lampF : (night && !out);
    cl('lamp', lampOn);
    /* вітер */
    const wind = wx.wind != null ? wx.wind : 2;
    sc.style.setProperty('--sw', clamp(1 + wind * 0.6, 1, 9).toFixed(1) + 'deg');
    sc.style.setProperty('--swd', clamp(4 - wind * 0.2, 1, 4).toFixed(1) + 's');
    sc.style.setProperty('--vs', clamp(8 - wind * 0.6, 0.4, 8).toFixed(1) + 's');
    /* інвертор, батарея, вентилятор, вазон, годинник */
    this.$('isc').innerHTML = `${s.kw != null ? s.kw.toFixed(1) + 'kW' : 'ТЕХНіКА'}<br>${s.soc != null ? Math.round(s.soc) + '%' : ''}`;
    const bat = this.$('bat'); bat.style.setProperty('--soc', (s.soc != null ? s.soc / 100 : 0.7).toFixed(2));
    bat.classList.toggle('low', s.soc != null && s.soc < 20); bat.classList.toggle('chg', s.bp != null && s.bp > 0.05);
    const kwv = (s.kw || 0) + (this._fanT > now ? 8 : 0), fan = this.$('fan');
    fan.classList.toggle('stop', kwv < 0.05); fan.style.setProperty('--fan', clamp(1.6 - kwv * 0.15, 0.18, 1.6).toFixed(2) + 's');
    const pvMax = Math.max(1, (c.cool_kw || 3) * 2), pvr = s.pv != null ? clamp(s.pv / pvMax, 0, 1) : (night ? 0 : 0.5);
    sc.style.setProperty('--pvg', (pvr * 0.55).toFixed(2));
    this.$('plant').style.setProperty('--grow', (0.55 + pvr * 0.45).toFixed(2));
    const d = new Date();
    this.$('hh').setAttribute('transform', `rotate(${(d.getHours() % 12) * 30 + d.getMinutes() / 2} 13 13)`);
    this.$('mm').setAttribute('transform', `rotate(${d.getMinutes() * 6} 13 13)`);
    this.$('tv').classList.toggle('on', !!(this._tvOn || this._tvScene));
    /* потоки енергії */
    if (this._fl) {
      const f = { pv: s.pv != null && s.pv > 0.05 ? 1 : 0, load: s.kw != null && s.kw > 0.05 && !(out && (s.soc == null)) ? 1 : 0,
        bat: s.bp != null && Math.abs(s.bp) > 0.05 ? (s.bp > 0 ? 1 : -1) : 0, ev: s.ev != null && s.ev > 0.05 ? 1 : 0, grid: !out && s.gp != null && Math.abs(s.gp) > 0.05 ? (s.gp > 0 ? 1 : -1) : 0 };
      const key = JSON.stringify(f);
      if (key !== this._flowState) {
        this._flowState = key;
        Object.keys(f).forEach((k) => { const p = this._fl[k]; if (!p) return; p.classList.toggle('on', f[k] !== 0); p.classList.toggle('rev', f[k] < 0); });
      }
    }
  }

  /* ---------- поведінка ---------- */
  _mode() {
    const now = Date.now(), s = this._snap || {};
    if (this._tAlarm > now) return 'shelter';
    if (this._testSleep > now) return 'sleep';
    if (this._testOut > now) return 'torch';
    if (this._tWarn > now) return 'warn';
    if (s.alarm === 2) return 'shelter';
    if (this.S.sleep && s.night && this._awake < now) return 'sleep';
    if (s.grid === false) return 'torch';
    const om = s.outMin;
    if (s.outSoon || (om != null && om > 0 && om <= (this._cfg.outage_warn_min || 30))) return 'warn';
    if (s.soc != null && s.soc < 20) return 'tired';
    return 'idle';
  }
  _enter(m) {
    const b = this._bip, prev = this._cur;
    this._cur = m; b.stop(); b.pend = null; this._inBed(false); this._goingBed = false; b.setProp(''); this._walkScene = 0;
    if (this._sheltered && m !== 'shelter') { this._sheltered = false; this.$('shl').classList.remove('on'); b.flash('happy', 2500); this._say(L.clear, 3200); }
    if (m === 'shelter') {
      b.setState('alert'); b.emote('scare', 700); b.hold = 0.5; this._say(L.alarm, 3000);
      if (this._home) this._go(0, this._spotX('bench'), () => { if (this._cur !== 'shelter') return; b.dir = 1; b.setState('shelter'); b.lift = b.seat(17); this._sheltered = true; this.$('shl').classList.add('on'); this._status(); }, 120);
      return this._status();
    }
    if (m === 'sleep') {
      b.setState('idle');
      if (this._home) {
        this._goingBed = true;
        this._go(2, this._bedX(b), () => { this._goingBed = false; if (this._cur !== 'sleep') return; b.dir = 1; b.setState('lie'); this._inBed(true); this._say(L.night, 2200); }, 55);
      } else b.setState('sleep');
      return this._status();
    }
    if (m === 'torch') { b.setState('torch'); b.pause = 0.5; if (prev && prev !== 'shelter') this._say(L.on); }
    else if (m === 'warn') { b.setState('warn'); b.setProp('sign'); b.pause = 0; this._warnSay = 0; }
    else if (m === 'tired') { b.setState('tired'); this._say(L.tired); }
    else {
      b.setState('idle');
      if (prev === 'sleep' && this._home && b.level === 2) { const tk = this._event(3600); b.setState('stretch'); this._say(L.morning, 3000); this._tmE(tk, () => { b.setState('idle'); this._end(); }, 3200); return this._status(); }
    }
    this._toGround();
    this._status();
  }
  _event(ms) { this._lock = Date.now() + ms; this._cur = 'event'; this._inBed(false); this._goingBed = false; this._walkScene = 0; return (this._ev = (this._ev || 0) + 1); }
  _end() { this._tvScene = false; const scn = this.$('scene'); if (scn) scn.classList.remove('solder', 'biking'); this._ev = (this._ev || 0) + 1; const b = this._bip; if (b) b.setProp(''); this._walkScene = 0; this._lock = 0; this._cur = null; }
  _trigger(ev) {
    const b = this._bip; if (!b || this._cur === 'shelter' || this._sheltered) return; const now = Date.now();
    if (ev === 'shock') {
      if (this._shockCd > now) return; this._shockCd = now + 60000; const tk = this._event(28000); b.stop(); b.setProp(''); b.setState('idle');
      const act = () => {
        if (this._ev !== tk) return;
        b.setState('shock'); this._say(L.shock, 2000);
        if (this._pib && this._pc.cur !== 'shelter') { this._pib.lookAt(b.x + 24, 3000); this._pib.flash('wow', 2500); this._tm(() => this._pSay('Біпе, ти цілий?! 😱', 2400), 1200); } const p = this.$('inv'); if (this._home) p.classList.add('zap');
        this._tm(() => p.classList.remove('zap'), 2100);
        this._tmE(tk, () => { b.setState('dizzy'); b.flash('dizzy', 1400); this._say(L.dizzy, 2800); }, 2000);
        this._tmE(tk, () => { b.setState('idle'); b.flash('happy', 1500); this._end(); }, 5000);
      };
      this._go(1, this._spotX('inv'), act, 100);
    } else if (ev === 'dance' || ev === 'gridback') {
      const tk = this._event(26000); b.stop(); b.setProp(''); b.setState('idle');
      if (this._pib) this._pibJoin('dance', ev === 'dance' ? 4500 : 2600);
      const act = () => { if (this._ev !== tk) return; b.setState('dance'); this._say(ev === 'dance' ? L.dance : L.off, 2600); this._tmE(tk, () => { b.setState('idle'); this._end(); }, ev === 'dance' ? 4500 : 2600); };
      this._go(1, b.W * 0.66 - b.base / 2, act, 85);
    }
  }
  _greet(name) {
    const b = this._bip; if (!b || this._lock > Date.now() || this._cur === 'shelter' || this._sheltered || b.climb) return;
    const tk = this._event(4200); b.stop(); b.setState('wave'); b.jump();
    this._say(`Привіт${name ? ', ' + name : ''}! З поверненням 👋`, 3500);
    if (this._pib) this._pibJoin('wave', 3000);
    this._tmE(tk, () => { b.setState('idle'); this._end(); }, 3800);
  }
  _runScene(name) {
    const b = this._bip, sc = SC[name]; if (!b || !sc) return;
    if (sc.spot && !this._home) return;
    const tk = this._event(sc.dur + 34000); this._cur = 'scene'; b.stop(); b.setProp(''); b.setState('idle');
    if (name === 'ball') return this._kick(tk);
    const go = () => {
      if (this._ev !== tk) return;
      if (sc.spot === 'plant') b.dir = 1;
      if (name === 'tv') { b.dir = -1; this._tvScene = true; }
      if (name === 'coffee') { b.dir = 1; if (this._pib && this._pc.cur === 'idle' && this._pc.lock < Date.now()) this._pibJoin('tea', 5500); }
      if (name === 'solder') { b.dir = 1; this.$('scene').classList.add('solder'); }
      if (name === 'bike') { b.dir = 1; this.$('scene').classList.add('biking'); }
      b.setState(sc.st); b.setProp(sc.prop || '');
      if (sc.face) b.flash(sc.face, sc.dur);
      let line = sc.say ? rnd(sc.say) : null;
      if (name === 'window') {
        const w = this._wx();
        line = { rain: 'Дощить… добре, що я вдома 🌧', storm: 'Ого, гроза! ⛈', snow: 'Сніжок! ❄ Красота', fog: 'Туман, нічого не видно 🌫', cloudy: 'Хмарно сьогодні ☁️' }[w.kind] || (this._snap && this._snap.night ? 'Які гарні зорі ✨' : 'Яка гарна погода ☀️');
        b.lookAt(b.x + b.base / 2, sc.dur, -1.5);
      }
      if (line) this._say(line, 3200);
      if (name === 'water') { const pl = this.$('plant'); pl.classList.remove('wig'); void pl.offsetWidth; pl.classList.add('wig'); }
      if (sc.walk) { this._walkScene = sc.walk; b.pause = 0; }
      this._status();
      this._tmE(tk, () => { b.setState('idle'); this._end(); this._status(); }, sc.dur);
    };
    const spot = sc.spot === 'panel' ? 'inv' : sc.spot;
    if (spot) this._go(['workbench', 'bike'].includes(spot) ? 0 : 1, this._spotX(spot), go, 50);
    else if (b.level !== 1) this._toGround(go);
    else go();
  }
  _kick(tk) {
    const b = this._bip, bl = this._ball, W = b.W;
    if (bl.x < 0) bl.x = W * 0.7;
    const right = b.x + b.base / 2 < bl.x;
    this._go(1, right ? bl.x - b.base * 0.78 : bl.x - b.base * 0.1, () => {
      if (this._ev !== tk) return;
      b.dir = right ? 1 : -1; b.lookAt(bl.x, 1800); const w = b.vd === b.dir ? 120 : 520;
      this._tmE(tk, () => b.setState('kick'), w);
      this._tmE(tk, () => { bl.v = b.dir * (200 + Math.random() * 120); b.flash('happy', 1500); this._say(rnd(SC.ball.say), 2000); }, w + 170);
      this._tmE(tk, () => { b.setState('idle'); this._end(); }, w + 1900);
    }, 70);
  }
  _obj(k, el) {
    const b = this._bip, now = Date.now(), r = el.getBoundingClientRect(), sr = this.$('scene').getBoundingClientRect();
    b.lookAt(r.left - sr.left + r.width / 2, 2500, clamp((r.top - sr.top - (sr.height - b.floor - b.h * b.s)) / 30, -1.5, 1.5));
    if (b.emote && !['clock', 'cat'].includes(k)) b.emote('look', 1700);
    const s = this._snap || {};
    if (k === 'fan') { this._fanT = now + 5000; this._lampF = !this.$('scene').classList.contains('lamp'); this._lampT = now + 60000; }
    if (k === 'tv') this._tvOn = !this._tvOn;
    if (k === 'win') { const bd = this.$('bird'); bd.classList.remove('fly'); void bd.offsetWidth; bd.classList.add('fly'); }
    if (k === 'plant') { el.classList.remove('wig'); void el.offsetWidth; el.classList.add('wig'); }
    if (k === 'ball') { this._ball.v = (Math.random() < 0.5 ? -1 : 1) * (150 + Math.random() * 100); }
    if (k === 'clock') { b.flash('info:' + new Date().toTimeString().slice(0, 5), 2500); }
    if (k === 'cat') { this._cat.flee = 2; }
    if (k === 'car' && s.ev != null) { this._say(s.ev > 0.05 ? `Машина заряджається: ${s.ev.toFixed(1)} кВт ⚡` : 'Машина стоїть, не заряджається 🚗', 2800); this._status(); return; }
    if (k === 'inv') { this._say(`Інвертор: ${s.kw != null ? s.kw.toFixed(1) + ' кВт' : '—'}${s.pv != null ? ', сонце ' + s.pv.toFixed(1) + ' кВт' : ''}`, 3200); }
    else if (k === 'bat') { this._say(s.soc != null ? `Батарея ${Math.round(s.soc)}% ${s.bp != null ? (s.bp > 0.05 ? '— заряджається ⚡' : s.bp < -0.05 ? '— віддає енергію' : '') : ''}` : 'Батарея на місці 🔋', 3200); }
    else if (k === 'clock') this._say('Котра година? Ось 🕒', 2000);
    else if (OBJ_SAY[k === 'fan' ? 'lamp' : k]) this._say(rnd(OBJ_SAY[k === 'fan' ? 'lamp' : k]), 2400);
    this._status();
  }
  _test(x) {
    const now = Date.now(), T = 30000;
    if (x === 'film') return this._startFilm();
    if (x === 'move') { this._motion(); return this._status(); }
    if (x === 'shock') { this._shockCd = 0; this._trigger('shock'); }
    if (x === 'dance') this._trigger('dance');
    if (x === 'out') { this._testOut = this._testOut > now ? 0 : now + T; this._testSleep = 0; this._end(); }
    if (x === 'cat') { this._cat.flee = 3; }
    if (x === 'sleep') { this._testSleep = this._testSleep > now ? 0 : now + 25000; this._testOut = 0; this._tWarn = 0; this._awake = 0; this._end(); if (this._testSleep) this._say('Йду спати 😴', 2000); }
    if (x === 'warn') { this._tWarn = this._tWarn > now ? 0 : now + T; this._end(); }
    if (x === 'alarm') { this._tAlarm = this._tAlarm > now ? 0 : now + T; this._end(); }
    if (x === 'wx') { this._tWxI = this._tWx > now ? (this._tWxI % 4) + 1 : 1; this._tWx = now + 45000; }
    if (x === 'guest') { this._lock = 0; this._greet('гостю'); }
    if (x === 'xmas') { this._tXmas = this._tXmas > now ? 0 : now + 60000; this._nyT = this._tXmas ? now + 12000 : 0; }
    if (x === 'scene') { this._end(); this._runScene(rnd(this._scenes())); }
    this._status();
  }
  /* показ механіки: іде, зупиняється, розвертається, біжить, стрибає, лізе вгору і вниз */
  _motion() {
    const b = this._bip; if (!b) return; this._end(); this._testSleep = this._testOut = this._tAlarm = this._tWarn = 0; this._awake = Date.now() + 60000;
    const tk = this._event(70000), W = b.W, X = (q) => W * q - b.base / 2, ok = (f) => () => { if (this._ev === tk) f(); }, later = (f, ms) => this._tmE(tk, f, ms);
    b.stop(); b.setProp(''); b.setState('idle');
    const fin = ok(() => { b.flash('happy', 1600); this._say('Ось як я тепер рухаюсь! 🦿', 2600); later(() => { this._awake = 0; this._end(); this._status(); }, 2600); });
    const down = ok(() => { this._say('А тепер униз…', 1600); this._go(1, X(0.42), fin, 52); });
    const up = ok(() => { if (!this._home) return fin(); this._say('Лізу по щаблях', 1800); this._go(2, this._lad('up').c - HOLE - b.base / 2 - 14, ok(() => later(down, 1300)), 52); });
    const hop = ok(() => { b.jump(); later(() => b.jump({ h: 30 }), 1000); later(up, 2300); });
    const run = ok(() => this._go(1, X(0.3), ok(() => later(hop, 700)), 112));
    this._go(1, X(0.24), ok(() => later(ok(() => this._go(1, X(0.76), ok(() => later(run, 900)), 46)), 500)), 50);
  }
  /* режим зйомки: усі реакції підряд */
  _startFilm() {
    this._stopFilm(); this._card.classList.add('film');
    const T = (fn, at) => this._film.push(setTimeout(fn, at));
    const now = () => Date.now();
    const seq = [
      [0, () => { this._end(); this._greet('друже'); }],
      [4500, () => { this._end(); this._runScene('water'); }],
      [13000, () => { this._shockCd = 0; this._end(); this._trigger('shock'); }],
      [22000, () => { this._end(); this._testOut = now() + 9000; }],
      [32000, () => { this._end(); this._tWarn = now() + 8000; }],
      [41000, () => { this._end(); this._tAlarm = now() + 17000; }],
      [66000, () => { this._tWxI = 1; this._tWx = now() + 7500; this._end(); this._runScene('umb'); }],
      [74500, () => { this._tWxI = 2; this._tWx = now() + 6000; this._end(); this._runScene('shiver'); }],
      [81000, () => { this._tWx = 0; this._tXmas = now() + 12000; this._nyT = now() + 8000; this._end(); }],
      [93000, () => { this._tXmas = 0; this._nyT = 0; this._end(); this._testSleep = now() + 21000; }],
      [114000, () => { this._testSleep = 0; this._end(); }],
      [123500, () => { this._end(); this._trigger('dance'); }],
      [132000, () => this._stopFilm()],
    ];
    seq.forEach(([at, fn]) => T(() => { fn(); this._status(); }, at));
  }
  _stopFilm() { (this._film || []).forEach(clearTimeout); this._film = []; if (this._card) this._card.classList.remove('film'); }
  _scenes() {
    const w = this._wx(), h = new Date().getHours(), l = ['water', 'fix', 'drink', 'window', 'read', 'squat', 'sweep', 'ball', 'stretch', 'sit', 'solder', 'solder', 'bike', 'bike'];
    if (h >= 6 && h < 11) l.push('coffee', 'coffee', 'coffee');
    if (h >= 18 && h < 23) l.push('tv', 'tv', 'tv');
    if (w.rain) l.push('umb', 'umb', 'window'); if (w.cold) l.push('shiver'); if (w.kind === 'snow') l.push('window');
    return this._home ? l : l.filter((n) => !SC[n].spot);
  }
  _tap() {
    const b = this._bip; if (!b) return;
    this._egg(7);
    if (this._sheltered) { b.flash('alert', 1500); b.say('Тихо, я в укритті 🤫', 2200); return; }
    if (b.climb) { b.say('Обережно, я на драбині!', 1800); return; }
    if (b.state === 'sleep' || b.state === 'lie') { this._awake = Date.now() + 60000; this._testSleep = 0; this._end(); b.flash('wow', 1200); b.say(L.wake); return; }
    const free = this._lock < Date.now() && ['idle', 'torch', 'tired', 'warn'].includes(b.state);
    const r = Math.random();
    if (free && r < 0.18) {
      const tk = this._event(1600); b.stop(); b.setState('flip'); b.say('Ух! 🤸', 1500); this._tmE(tk, () => { b.setState('idle'); this._end(); }, 950);
    } else if (free && r < 0.38) {
      const tk = this._event(2600); b.stop(); b.setState('wave'); b.say('Привіт! 👋', 2000); this._tmE(tk, () => { b.setState('idle'); this._end(); }, 2400);
    } else if (r < 0.5) {
      b.flash('love', 2000); b.jump(); b.say(rnd(['Дякую, мені приємно 💙', 'Ще! Ще!', 'Біп-біп 💙']));
    } else if (r < 0.6) {
      const s = this._snap || {}; b.flash('info:' + (s.soc != null ? Math.round(s.soc) + '%' : new Date().toTimeString().slice(0, 5)), 2500); b.say('Ось тобі цифри 🤓', 2000);
    } else {
      b.flash(rnd(['wink', 'happy', 'wow']), 1600); b.jump(); b.say(rnd(PHR));
    }
  }
  _egg(n) {
    const now = Date.now(); this._taps = this._taps.filter((t) => now - t < 4000); this._taps.push(now);
    if (this._taps.length >= n) {
      this._taps = []; const d = (s) => atob(s);
      this.$('e1').href = d('aHR0cHM6Ly93d3cueW91dHViZS5jb20vQFRFWEhpS0EyMDI0');
      this.$('e2').href = d('aHR0cHM6Ly9zZW5kLm1vbm9iYW5rLnVhL2phci85VFdHVFVCd1Vk');
      this.$('egg').hidden = false;
    }
  }
  _chatter(dt) {
    const b = this._bip; if (!b || b.state !== 'idle' || this._cur !== 'idle' || Math.abs(b.v) > 5 || b.climb) return;
    const s = this._snap || {};
    this._infoT -= dt;
    if (this._infoT <= 0) {
      this._infoT = 30 + Math.random() * 40;
      const o = [new Date().toTimeString().slice(0, 5)];
      if (s.soc != null) o.push(Math.round(s.soc) + '%'); if (s.kw != null) o.push(s.kw.toFixed(1) + 'kW');
      const w = this._wx(); if (w.temp != null) o.push(Math.round(w.temp) + '°C');
      b.flash('info:' + rnd(o), 3000); return;
    }
    if (!this.S.talk) return;
    this._chat -= dt; if (this._chat > 0) return; this._chat = 45 + Math.random() * 60;
    const w = this._wx(), opts = [...PHR], vac = this._vac;
    if (s.soc != null) opts.push(`Батарея ${Math.round(s.soc)}%. ${s.soc > 60 ? 'Живемо! 😎' : 'Економимо 🤏'}`);
    if (s.kw != null) opts.push(`Зараз будинок їсть ${s.kw.toFixed(1)} кВт`);
    if (s.pv != null && s.pv > 0.3) opts.push(`Сонце дає ${s.pv.toFixed(1)} кВт. Дякую, сонечко ☀️`);
    if (w.hot) opts.push('Спекотно… 🥵 Вентилятор, рятуй!');
    if (w.cold) opts.push('Холодно надворі ❄ Добре, що в мене шарф');
    if (w.rain) opts.push('Дощ стукає по даху… затишно 🌧');
    if (w.wind != null && w.wind > 8) opts.push('Ого, який вітер! Флюгер аж крутиться 🌬');
    const sea = this._season();
    opts.push({ spring: 'Весна! Квіти у дворі 🌸', summer: 'Літо, яблука на дереві 🍎', autumn: 'Осінь, листя падає 🍂', winter: 'Зима! Сніговик у дворі ☃️' }[sea]);
    if (this._isXmas()) opts.push('Скоро Новий рік! 🎄', 'Хо-хо-хо! 🎅');
    if (this.S.pylko && this._home && vac.x >= 0) { opts.push('Привіт, Пилько! 🧹', 'Пилько, не їж мої гвинтики!'); b.lookAt(vac.x + 11, 2500); }
    const h = new Date().getHours(); if (h >= 6 && h < 10) opts.push('Доброго ранку! Кава? Олійка? ☕');
    b.flash(rnd(['happy', 'wink', 'normal']), 2000); b.say(rnd(opts));
  }
  _fireworks(dt) {
    this._fwT -= dt; if (this._fwT > 0) return; this._fwT = 0.5 + Math.random() * 0.6;
    const fw = this.$('fw'), i = document.createElement('i');
    i.style.left = (6 + Math.random() * 88) + '%'; i.style.top = (10 + Math.random() * 50) + '%';
    i.style.color = rnd(['#ffd84d', '#ff6b9d', '#5ff3ff', '#7dff9a', '#ff5a5a']); i.style.background = 'currentColor';
    fw.appendChild(i); setTimeout(() => i.remove(), 1300);
  }
  _vacStep(dt) {
    const el = this.$('vac'), v = this._vac, on = this.S.pylko && this._home;
    el.classList.toggle('on', on); if (!on) return;
    const W = this._W, dx = this._geo.dock - 7, a = W * 0.11 + 10, z = W * 0.89 - 32;
    if (v.x < 0) v.x = dx;
    const out = this.$('scene').classList.contains('out'), night = this.$('scene').classList.contains('night');
    if (out || night) v.tgt = dx;
    else { v.t -= dt; if (v.t <= 0) { v.t = 8 + Math.random() * 12; v.tgt = Math.random() < 0.3 ? dx : a + Math.random() * (z - a); } }
    if (v.tgt != null) { const d = v.tgt - v.x; if (Math.abs(d) < 1) { v.x = v.tgt; v.tgt = null; } else { v.dir = Math.sign(d); v.x += v.dir * Math.min(Math.abs(d), 26 * dt); } } v.mv = v.tgt != null ? v.dir * 26 : 0;
    el.classList.toggle('dk', Math.abs(v.x - dx) < 2);
    el.style.transform = `translateX(${v.x.toFixed(1)}px) scaleX(${v.dir})`;
  }

  _catStep(dt) {
    const el = this.$('cat'), c = this._cat, sc = this.$('scene'); if (!el || !sc) return;
    el.style.display = this._home ? '' : 'none'; if (!this._home) return;
    const W = this._W, a = W * 0.11 + 10, z = W * 0.89 - 34;
    const sleep = this._bed || (sc.classList.contains('night') && !this._film.length);
    if (sleep) {
      el.classList.add('sl'); el.classList.remove('mv');
      el.style.transform = `translate(${(this._geo.abed - 11).toFixed(1)}px,93px)`; c.x = -1; return;
    }
    el.classList.remove('sl');
    if (c.x < 0) c.x = W * 0.36;
    const bl = this._ball, vac = this._vac;
    let speed = 26;
    const threat = (Math.abs(bl.v) > 40 && Math.abs(bl.x - c.x) < 60) ? bl.x : (vac.x >= 0 && this.S.pylko && Math.abs(vac.x - c.x) < 26 ? vac.x : null);
    if (c.flee > 0 || threat != null) {
      const from = threat != null ? threat : (this._bip ? this._bip.x + 24 : c.x - 1);
      c.tgt = clamp(c.x + (c.x >= from ? 1 : -1) * 90, a, z); c.flee = Math.max(0, c.flee - dt); speed = 95;
    } else { c.t -= dt; if (c.t <= 0) { c.t = 4 + Math.random() * 8; c.tgt = Math.random() < 0.35 ? null : a + Math.random() * (z - a); } }
    let mv = false;
    if (c.tgt != null) { const d = c.tgt - c.x; if (Math.abs(d) < 1) c.tgt = null; else { c.dir = Math.sign(d); c.x += c.dir * Math.min(Math.abs(d), speed * dt); mv = true; } }
    el.classList.toggle('mv', mv);
    el.style.transform = `translate(${c.x.toFixed(1)}px,216px) scaleX(${c.dir})`;
  }
  _drawDark(dt) {
    const cv = this.$('dark'), sc = this.$('scene'); if (!cv || !sc) return;
    const b = this._bip, want = this._home && ((b && b.torchy) || (this._pib && this._pib.torchy)) ? 1 : 0;
    this._da += (want - this._da) * (1 - Math.exp(-dt * 3.7));
    if (this._da < 0.01 && this._daClear) return;
    const w = this._W || sc.clientWidth, h = 352, dpr = Math.min(2, window.devicePixelRatio || 1);
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    const x = cv.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, w, h);
    this._daClear = this._da < 0.01; if (this._daClear) return;
    x.globalCompositeOperation = 'source-over'; x.fillStyle = `rgba(3,6,16,${0.9 * this._da})`;
    x.beginPath();
    x.rect(w * 0.11, 132, w * 0.78, 100);
    x.rect(w * 0.22, 248, w * 0.56, 96);
    x.moveTo(w * (0.04 + 0.0092 * 8), 124); x.lineTo(w * 0.5, 34); x.lineTo(w * (0.04 + 0.0092 * 92), 124); x.closePath();
    x.fill();
    x.globalCompositeOperation = 'source-atop';
    let g; const lit = [b, this._pib].filter((q) => q && q.torchy);
    x.globalCompositeOperation = 'destination-out';
    lit.forEach((q) => { const cx = q.cx, cy = h - q.floor - q.z - 30, r = q.climb ? 74 : 60; g = x.createRadialGradient(cx, cy, 6, cx, cy, r); g.addColorStop(0, 'rgba(0,0,0,.6)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); });
    lit.filter((q) => q.state === 'torch').forEach((b) => {
      x.globalCompositeOperation = 'destination-out';
      const [hx, hy, a] = b.hand(h), R = Math.max(160, w * 0.5);
      g = x.createRadialGradient(hx, hy, 4, hx, hy, R); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.65, 'rgba(0,0,0,.9)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g; x.beginPath(); x.moveTo(hx, hy); x.arc(hx, hy, R, a - 0.42, a + 0.42); x.closePath(); x.fill();
      x.globalCompositeOperation = 'source-over';
      g = x.createRadialGradient(hx, hy, 4, hx, hy, R); g.addColorStop(0, `rgba(255,230,150,${0.14 * this._da})`); g.addColorStop(1, 'rgba(255,230,150,0)');
      x.fillStyle = g; x.beginPath(); x.moveTo(hx, hy); x.arc(hx, hy, R, a - 0.42, a + 0.42); x.closePath(); x.fill();
    });
    x.globalCompositeOperation = 'source-over';
  }

  _ballStep(dt) {
    const bl = this._ball, el = this.$('ball'), sc = this.$('scene'); if (!el || !sc) return;
    const W = this._W, a = W * 0.11 + 8, z = W * 0.89 - 20; if (bl.x < 0) bl.x = W * 0.7;
    if (Math.abs(bl.v) > 1) {
      bl.x += bl.v * dt; bl.v *= Math.max(0, 1 - 1.3 * dt);
      if (bl.x < a) { bl.x = a; bl.v = -bl.v * 0.7; } if (bl.x > z) { bl.x = z; bl.v = -bl.v * 0.7; }
      bl.r += bl.v * dt / 6;
    }
    el.style.transform = `translateX(${bl.x.toFixed(1)}px) rotate(${bl.r.toFixed(2)}rad)`;
  }

  _loop = (t) => {
    if (!this._run) return;
    /* слабкий пристрій: якщо 60 кадрів не тягне, малюємо рівно кожен другий кадр. Рух рахується за часом, тож швидкість та сама */
    const raw = t - this._last;
    if (this._half) { if (raw < 26) { this._raf = requestAnimationFrame(this._loop); return; } if (t > this._halfT) { this._half = false; this._slow = 0; } }
    else if (raw > 23 && raw < 200) { this._slow = (this._slow || 0) + 1; if (this._slow > 90) { this._half = true; this._halfT = t + 120000; } } else if (this._slow) this._slow -= 1;
    const dt = Math.min(0.1, raw / 1000); this._last = t;
    const sc = this._sc || (this._sc = this.$('scene')), paused = !this._vis && this._home;
    if (sc.classList.contains('paused') !== paused) sc.classList.toggle('paused', paused);
    const b = this._bip;
    if (b && !paused) {
      const now = Date.now();
      if (this._lock < now && !b.climb) { const m = this._mode(); if (m !== this._cur) this._enter(m); }
      /* люк і підвал */
      if (this._home) {
        const p = this._pib, dn = (q) => q && (q.level === 0 || (q.climb && q.climb.lad === 'down')), down = dn(b) || dn(p);
        b.haste = this._mode() === 'shelter'; if (p) p.haste = b.haste;
        if (b.wait) b.wait(); if (p && p.wait) p.wait();
        this.$('hatch').classList.toggle('open', !!down);
        this.$('bas').classList.toggle('lit', !!down || this._cur === 'shelter');
      }
      /* одяг, настрій, статус — раз на секунду */
      this._tick -= dt;
      if (this._tick <= 0) {
        this._tick = 1; const w = this._wx(), s = this._snap || {}, awake = b.state !== 'sleep' && b.state !== 'lie';
        if (this._pib) { const pa = this._pib.state !== 'lie'; this._pib.setWear('scarf', w.cold); this._pib.setWear('sweat', w.hot && pa); this._pib.setWear('xhat', this._isXmas()); this._pib.mood = s.pv != null && s.pv >= (this._cfg.cool_kw || 3) && !s.night ? 'cool' : 'normal'; }
        b.setWear('scarf', w.cold); b.setWear('sweat', w.hot && awake); b.setWear('xhat', this._isXmas());
        b.mood = s.pv != null && s.pv >= (this._cfg.cool_kw || 3) && !s.night ? 'cool' : 'normal';
        this._status();
        if (this._cur === 'warn' && this.S.talk) {
          this._warnSay -= 1;
          if (this._warnSay <= 0) { this._warnSay = 25; const m = this._tWarn > now ? 25 : s.outMin; b.say(`⚡ ${m != null ? 'Відключення через ' + Math.max(1, Math.round(m)) + ' хв!' : 'Скоро відключення!'} Заряджай телефони 📱`, 4000); }
        }
      }
      /* сценки */
      if (this._cur === 'idle' && this.S.scenes && this._lock < now && (b.level === 1 || !this._home) && !b.climb && b.target === null && !b.wait) {
        this._sceneT -= dt; if (this._sceneT <= 0) { this._sceneT = 20 + Math.random() * 30; this._runScene(rnd(this._scenes())); }
      }
      const wsp = { torch: 30, tired: 21, warn: 100 }[b.state] || 44;
      const onGround = !this._home || b.level === 1;
      const wander = onGround && !b.climb && !b.wait && ((this._lock < now && !this._goingBed && ['idle', 'torch', 'tired', 'warn'].includes(b.state) && this._cur !== 'shelter') || this._walkScene > 0);
      b.update(dt, wander, this._walkScene || wsp);
      if (this._pib) this._pibStep(dt);
      if (this._home) { this._drawDark(dt); this._ballStep(dt); this._vacStep(dt); this._catStep(dt); }
      if (this._cur === 'shelter' && this._sheltered && this.S.talk) { this._radT = (this._radT || 20) - dt; if (this._radT <= 0) { this._radT = 30 + Math.random() * 30; b.say(rnd(['📻 Слухаю новини…', 'Тут тепло і є вода. Чекаємо відбою 💙💛', 'Інтернет через Starlink є 🛰'])); } }
      this._chatter(dt);
      if (this._isNY()) { this._fireworks(dt); if (this._cur === 'idle' && this._lock < now && onGround) { const tk = this._event(5000); b.setState('dance'); this._say(L.ny, 3000); this._tmE(tk, () => { b.setState('idle'); this._end(); }, 4500); } }
      ['_testOut', '_testSleep', '_tAlarm', '_tWarn', '_tWx', '_tXmas'].forEach((k) => { if (this[k] && this[k] < now) { this[k] = 0; this._status(); } });
    }
    this._raf = requestAnimationFrame(this._loop);
  };
}

if (!customElements.get(TAG)) customElements.define(TAG, TehnikLiveCard);
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === TAG)) {
  window.customCards.push({
    type: TAG, name: 'Tehnik-live · Біп',
    description: 'Анімований робот Біп у своєму будиночку: реагує на енергосистему, погоду, відключення й тривогу. Від каналу ТЕХНіКА.',
    preview: true, documentationURL: 'https://github.com/hrudkaav/Tehnik-live'
  });
}
console.info(`%c TEHNIK-LIVE %c Біп v${VERSION} `, 'background:#5ff3ff;color:#0f1a26;font-weight:700', 'background:#0f1a26;color:#5ff3ff');
})();
