/*!
 * Tehnik-live · Біп — анімований робот для Home Assistant
 * Автор: канал ТЕХНіКА · https://www.youtube.com/@TEXHiKA2024
 * Репозиторій: https://github.com/hrudkaav/Tehnik-live
 * Ліцензія: CC BY-NC-SA 4.0
 */
(() => {
const VERSION = '0.2.0';
const TAG = 'tehnik-live-card';
const LS = 'tehnik-live:settings';
const YT = 'https://www.youtube.com/@TEXHiKA2024';
const MONO = 'https://send.monobank.ua/jar/9TWGTUBwUd';
const DEF = { leg: 24, size: 100, tcol: 'cyan', talk: true, roam: false, sleep: true, scenes: true, xmas: 'auto' };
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
  sweep: { st: 'sweep', prop: 'broom', dur: 6500, walk: 32, say: ['Порядок у щитовій — порядок у домі 🧹'] },
  ball: { spot: 'ball', st: 'kick', dur: 1500, say: ['Гооол! ⚽'] },
  stretch: { st: 'stretch', dur: 3000, say: ['Потягусь…'] },
  sit: { st: 'sit', dur: 7000, say: ['Посиджу трохи', 'Відпочиваю між кіловатами'] },
  umb: { st: 'umb', dur: 7000, walk: 40, say: ['Дощ надворі, а я з парасолькою. Про всяк випадок ☂'] },
  shiver: { st: 'shiver', dur: 3500, say: ['Бррр… холоднеча ❄'] },
};
const FACE_OF = { shock: 'x', dizzy: 'bsod', dance: 'happy', sleep: 'sleepy', tired: 'tired', torch: 'alert', water: 'happy', fix: 'think',
  drink: 'happy', read: 'think', squat: 'angry', sweep: 'normal', wave: 'love', stretch: 'yawn', sit: 'normal', kick: 'happy', flip: 'happy',
  warn: 'alert', umb: 'happy', alert: 'alert', shiver: 'cold' };

const loadS = () => { try { return { ...DEF, ...JSON.parse(localStorage.getItem(LS) || '{}') }; } catch (e) { return { ...DEF }; } };
const saveS = (s) => { try { localStorage.setItem(LS, JSON.stringify(s)); } catch (e) {} };

/* ---------- обличчя на екрані ---------- */
function faceSVG(n, Y) {
  const st = `stroke="${C}" stroke-width="1.8" fill="none" stroke-linecap="round"`;
  const E = (x, y = 29, h = 8) => `<rect class="ey" x="${x}" y="${Y(y)}" width="6" height="${h}" rx="3" fill="${C}"/>`;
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
function bipSVG(Lg, tc, uid) {
  const d = Lg - 24, Y = (n) => +(n - d).toFixed(1);
  return `<svg viewBox="0 ${-d} 100 ${140 + d}">
<defs><filter id="g${uid}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="1.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
<ellipse class="shd" cx="50" cy="133" rx="24" ry="4" fill="#000" opacity=".3"/>
<g class="all">
 <g class="arm arm-b" style="transform-origin:31.5px ${Y(62)}px"><rect x="28" y="${Y(60)}" width="7" height="24" rx="3.5" fill="#6d7f95"/><path d="M27 ${Y(84)}h9v4l-2 4h-5l-2-4z" fill="#46556a"/></g>
 <g class="leg leg-b" style="transform-origin:44.5px ${Y(97)}px"><rect x="41" y="${120 - Lg}" width="7" height="${Lg + 1}" rx="3" fill="#6d7f95"/><rect x="36" y="119" width="15" height="9" rx="4.5" fill="#3d4a5c"/></g>
 <g class="leg leg-f" style="transform-origin:55.5px ${Y(97)}px"><rect x="52" y="${120 - Lg}" width="7" height="${Lg + 1}" rx="3" fill="#7d8ea3"/><rect x="49" y="119" width="15" height="9" rx="4.5" fill="#46556a"/></g>
 <g class="upper">
  <g class="torso">
   <rect x="45" y="${Y(48)}" width="10" height="9" fill="#6d7f95"/>
   <rect x="29" y="${Y(55)}" width="42" height="43" rx="10" fill="#a9b8c9"/>
   <rect x="29" y="${Y(55)}" width="42" height="8" rx="4" fill="#c3d0dd"/>
   <rect x="31" y="${Y(57)}" width="5" height="36" rx="2.5" fill="#fff" opacity=".18"/>
   <rect x="36" y="${Y(64)}" width="28" height="21" rx="4" fill="#1b2738"/>
   <path class="logoT" filter="url(#g${uid})" d="M45.5 ${Y(69.5)}h9v2.2h-3.4v8.3h-2.2v-8.3h-3.4z" fill="${tc}"/>
   <circle class="led1" cx="41" cy="${Y(91)}" r="2" fill="#ff5a5a"/><circle class="led2" cx="47" cy="${Y(91)}" r="2" fill="#ffc928"/><circle class="led3" cx="53" cy="${Y(91)}" r="2" fill="#49d16b"/>
  </g>
  <g class="head" style="transform-origin:50px ${Y(50)}px">
   <g class="antg"><line x1="50" y1="${Y(18)}" x2="50" y2="${Y(9)}" stroke="#6d7f95" stroke-width="2.5"/><circle class="ant" cx="50" cy="${Y(7)}" r="4" fill="#ff5a5a"/></g>
   <rect x="23" y="${Y(27)}" width="6" height="13" rx="3" fill="#7d8ea3"/><rect x="71" y="${Y(27)}" width="6" height="13" rx="3" fill="#7d8ea3"/>
   <rect x="28" y="${Y(17)}" width="44" height="33" rx="11" fill="#c3d0dd"/>
   <rect x="31" y="${Y(18.5)}" width="22" height="3" rx="1.5" fill="#fff" opacity=".45"/>
   <rect x="33" y="${Y(22)}" width="34" height="23" rx="7" fill="#0f1a26"/>
   <g class="face"></g>
   <rect x="35" y="${Y(23.5)}" width="9" height="2" rx="1" fill="#fff" opacity=".12"/>
   <g class="cap"><path d="M30 ${Y(20)}q18-22 40 0z" fill="#5b7bd5"/><path d="M62 ${Y(8)}q14 3 14 18" stroke="#5b7bd5" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="76" cy="${Y(28)}" r="4" fill="#fff"/></g>
   <g class="xhat"><path d="M31 ${Y(16)}Q38 ${Y(-6)} 62 ${Y(-2)}Q76 ${Y(2)} 78 ${Y(14)}L69 ${Y(16)}Z" fill="#d62828"/><rect x="28" y="${Y(14)}" width="44" height="6" rx="3" fill="#fff"/><circle cx="78" cy="${Y(15)}" r="4" fill="#fff"/></g>
   <g class="sweat"><path d="M74 ${Y(20)}q2 4 0 5q-2-1 0-5z" fill="#7cc4ff"/></g>
  </g>
  <g class="scarf"><rect x="38" y="${Y(47)}" width="24" height="7" rx="3.5" fill="#e2483d"/><path d="M42 ${Y(47)}v7M48 ${Y(47)}v7M54 ${Y(47)}v7" stroke="#fff" stroke-width="1.2" opacity=".7"/><rect x="53" y="${Y(51)}" width="6" height="15" rx="2" fill="#c73a30"/></g>
  <g class="umb"><path d="M29 ${Y(37)}V${Y(-4)}" stroke="#3a3f4a" stroke-width="1.6"/><path d="M-1 ${Y(-3)}Q29 ${Y(-26)} 59 ${Y(-3)}Q51.5 ${Y(-8)} 44 ${Y(-3)}Q36.5 ${Y(-8)} 29 ${Y(-3)}Q21.5 ${Y(-8)} 14 ${Y(-3)}Q6.5 ${Y(-8)} -1 ${Y(-3)}z" fill="#e2483d"/></g>
 </g>
 <g class="arm arm-f" style="transform-origin:68.5px ${Y(62)}px">
  <rect x="65" y="${Y(60)}" width="7" height="24" rx="3.5" fill="#7d8ea3"/>
  <g class="torch"><rect x="65.5" y="${Y(86)}" width="6" height="11" rx="1.5" fill="#3a3f4a"/><rect x="64" y="${Y(95)}" width="9" height="5" rx="1.5" fill="#9aa3b2"/><rect x="65" y="${Y(99.5)}" width="7" height="1.6" fill="#fff6b0"/></g>
  <g class="p-can"><rect x="63" y="${Y(91)}" width="12" height="10" rx="2" fill="#49a35b"/><path d="M64 ${Y(99)}L57 ${Y(106)}" stroke="#49a35b" stroke-width="2.4" stroke-linecap="round"/><path d="M75 ${Y(92)}q4 4 0 8" stroke="#3b8a4b" stroke-width="1.8" fill="none"/><g class="drops" fill="#7cc4ff"><circle cx="56" cy="${Y(108)}" r="1.2"/><circle cx="55" cy="${Y(111)}" r="1"/></g></g>
  <g class="p-drv"><rect x="66.5" y="${Y(89)}" width="4" height="7" rx="1.5" fill="#ffc928"/><rect x="67.8" y="${Y(96)}" width="1.4" height="8" fill="#9aa3b2"/></g>
  <g class="p-cup"><rect x="70" y="${Y(83)}" width="9" height="10" rx="1.5" fill="#fff"/><rect x="77" y="${Y(84)}" width="2" height="8" fill="#8b5a2b"/><path d="M73 ${Y(83)}q2-4 4 0" stroke="#fff" stroke-width="1.5" fill="none"/><path class="steam" d="M82 ${Y(86)}q1 1 2 0t2 0M82 ${Y(89)}q1 1 2 0t2 0" stroke="#cfd6df" stroke-width="1" fill="none"/></g>
  <g class="p-book" transform="rotate(60 68.5 ${Y(88)})"><rect x="57" y="${Y(79)}" width="23" height="15" rx="1.5" fill="#2f6fb5"/><rect x="58.5" y="${Y(80.5)}" width="9.5" height="12" fill="#fff"/><rect x="69" y="${Y(80.5)}" width="9.5" height="12" fill="#f4f4f4"/><path d="M60 ${Y(84)}h6M60 ${Y(87)}h6M71 ${Y(84)}h6M71 ${Y(87)}h6" stroke="#9aa3b2" stroke-width=".8"/></g>
  <g class="p-broom"><rect x="67.5" y="${Y(88)}" width="2" height="30" fill="#a0703f"/><path d="M63 ${Y(118)}h11l3 10h-17z" fill="#e8b23a"/></g>
  <g class="p-sign"><rect x="67.8" y="${Y(88)}" width="1.5" height="16" fill="#a0703f"/><g transform="rotate(180 68.5 ${Y(110)})"><rect x="55" y="${Y(103)}" width="27" height="14" rx="2" fill="#ffc928" stroke="#7a5600"/><text x="68.5" y="${Y(112.5)}" text-anchor="middle" font-size="8" font-weight="700" font-family="sans-serif" fill="#1a1300">!!!</text></g></g>
  <path d="M64 ${Y(84)}h9v4l-2 4h-5l-2-4z" fill="#46556a"/>
 </g>
 <g class="sparks" fill="#ffe14d"><path d="M16 ${Y(46)}l6-9-2 7 6-1-7 10 2-7z"/><path d="M80 ${Y(36)}l6-9-2 7 6-1-7 10 2-7z"/><path d="M82 90l5-7-2 6 5-1-6 8 2-6z"/><path d="M14 90l5-7-2 6 5-1-6 8 2-6z"/></g>
 <g class="smoke" fill="#8b93a1"><circle cx="40" cy="${Y(14)}" r="4"/><circle cx="50" cy="${Y(8)}" r="5"/><circle cx="60" cy="${Y(14)}" r="3.5"/></g>
 <g class="zzz" fill="#9fb8e8" font-weight="700" font-family="sans-serif"><text x="68" y="${Y(18)}" font-size="10">z</text><text x="74" y="${Y(10)}" font-size="13">Z</text><text x="82" y="${Y(1)}" font-size="16">Z</text></g>
 <g class="notes" fill="#ffb52e" font-size="16"><text x="78" y="${Y(22)}">♪</text><text x="12" y="${Y(26)}">♫</text></g>
</g></svg>`;
}

/* ---------- анімації Біпа ---------- */
const BUDDY_CSS = `
.buddy{position:absolute;left:0;bottom:0;cursor:pointer;z-index:3;-webkit-tap-highlight-color:transparent}
.flip{width:100%;height:100%;transform-origin:50% 100%}
.buddy svg{width:100%;height:100%;overflow:visible;display:block}
.buddy svg *{transform-box:view-box}
.bubble{position:absolute;z-index:6;background:#fff;color:#111;border-radius:12px;padding:6px 10px;font-size:13px;line-height:1.3;max-width:210px;opacity:0;transform:translateY(6px);transition:opacity .2s,transform .2s;pointer-events:none;box-shadow:0 4px 14px rgba(0,0,0,.35);font-family:var(--paper-font-body1_-_font-family,system-ui,sans-serif)}
.bubble.show{opacity:1;transform:none}
.torch,.cap,.xhat,.sweat,.scarf,.umb,.sparks,.smoke,.zzz,.notes,.p-can,.p-drv,.p-cup,.p-book,.p-broom,.p-sign{display:none}
.prop-can .p-can,.prop-drv .p-drv,.prop-cup .p-cup,.prop-book .p-book,.prop-broom .p-broom,.prop-sign .p-sign{display:inline}
.wear-scarf .scarf,.wear-xhat .xhat{display:inline}
.wear-sweat .sweat{display:inline;animation:fall2 1.4s infinite}
.face .ey{transform-box:fill-box;transform-origin:center;animation:blink 4.2s infinite}
@keyframes blink{0%,93%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
.face .dots circle{animation:dotp 1.2s infinite}.face .dots circle:nth-child(2){animation-delay:.2s}.face .dots circle:nth-child(3){animation-delay:.4s}
@keyframes dotp{0%,60%,100%{opacity:.2}30%{opacity:1}}
.face .spin{transform-box:fill-box;transform-origin:center;animation:spin 1s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.face .beat{transform-box:fill-box;transform-origin:center;animation:beat .6s ease-in-out infinite alternate}
@keyframes beat{to{transform:scale(1.18)}}
.face .tear{animation:fall2 1.4s infinite}
@keyframes fall2{from{transform:translateY(0);opacity:1}to{transform:translateY(6px);opacity:0}}
.face .chat{animation:shake .12s infinite}
.face .prog{transform-box:fill-box;transform-origin:left center;animation:prog 2.6s linear forwards}
@keyframes prog{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.ant{animation:antblink 1.6s infinite}
@keyframes antblink{0%,60%{opacity:1}70%,90%{opacity:.3}}
.led1{animation:antblink 2.1s infinite}.led2{animation:antblink 1.3s infinite .4s}.led3{animation:antblink 1.7s infinite .9s}
.logoT{animation:pulseT 2.6s ease-in-out infinite}
@keyframes pulseT{0%,100%{opacity:.65}50%{opacity:1}}
.st-idle .upper{animation:breathe 2.4s ease-in-out infinite}
@keyframes breathe{50%{transform:translateY(1.2px)}}
.moving .leg-f,.moving .arm-b{animation:swing var(--wd,.5s) ease-in-out infinite alternate}
.moving .leg-b,.moving .arm-f{animation:swing var(--wd,.5s) ease-in-out infinite alternate-reverse}
.moving .upper{animation:bob calc(var(--wd,.5s) / 2) ease-in-out infinite alternate}
@keyframes swing{from{transform:rotate(-24deg)}to{transform:rotate(24deg)}}
@keyframes bob{to{transform:translateY(-2px)}}
.st-tired.moving .upper{animation:none;transform:translateY(2px)}
.st-tired .head{transform:rotate(9deg) translateY(2px)}
.st-tired .logoT{animation-duration:5s;opacity:.5}
.st-shock .all{animation:shake .07s infinite}
.st-shock svg{filter:drop-shadow(0 0 8px #ffe066)}
.st-shock .sparks{display:inline;animation:flick .1s infinite}
.st-shock .arm-f{transform:rotate(-155deg)}
.st-shock .arm-b{transform:rotate(155deg)}
.st-shock .logoT{animation:flick .1s infinite}
.st-shock .ant{animation:antblink .12s infinite}
@keyframes shake{0%{transform:translate(-2px,0)}50%{transform:translate(2px,-1px)}100%{transform:translate(-1px,1px)}}
@keyframes flick{50%{opacity:.25}}
.st-dizzy .smoke{display:inline}
.st-dizzy .all{animation:wobble 1s ease-in-out infinite;transform-origin:50px 130px}
.st-dizzy .smoke circle{animation:rise 1.4s infinite}
.st-dizzy .smoke circle:nth-child(2){animation-delay:.45s}.st-dizzy .smoke circle:nth-child(3){animation-delay:.9s}
@keyframes wobble{25%{transform:rotate(-4deg)}75%{transform:rotate(4deg)}}
@keyframes rise{from{transform:translateY(0);opacity:.8}to{transform:translateY(-16px);opacity:0}}
.st-dance .upper{animation:hop .38s ease-in-out infinite alternate}
.st-dance .arm-f{animation:wave-f .38s infinite alternate}
.st-dance .arm-b{animation:wave-b .38s infinite alternate}
.st-dance .leg-f{animation:swing .38s infinite alternate}
.st-dance .head{animation:tilt .76s infinite alternate}
.st-dance .notes{display:inline}
.st-dance .notes text{animation:rise 1.2s infinite}
.st-dance .notes text:nth-child(2){animation-delay:.6s}
.st-dance .logoT{animation-duration:.38s}
@keyframes hop{to{transform:translateY(-6px)}}
@keyframes wave-f{from{transform:rotate(-135deg)}to{transform:rotate(-165deg)}}
@keyframes wave-b{from{transform:rotate(135deg)}to{transform:rotate(165deg)}}
@keyframes tilt{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
.st-sleep .all,.st-read .all,.st-sit .all{transform:translateY(var(--sit,22px))}
.st-sleep .leg-f,.st-sleep .leg-b,.st-read .leg-f,.st-read .leg-b,.st-sit .leg-f,.st-sit .leg-b{transform:rotate(-84deg)}
.st-sleep .head{transform:rotate(12deg)}
.st-sleep .zzz,.st-sleep .cap{display:inline}
.st-sleep .xhat{display:none}
.st-sleep .ant,.st-sleep .led1,.st-sleep .led2,.st-sleep .led3{animation:none;opacity:.25}
.st-sleep .logoT{animation-duration:5s}
.st-sleep .zzz text{animation:rise 2s infinite}
.st-sleep .zzz text:nth-child(2){animation-delay:.7s}.st-sleep .zzz text:nth-child(3){animation-delay:1.4s}
.st-sit .upper{animation:breathe 3s ease-in-out infinite}
.st-torch .torch{display:inline}
.st-torch .arm-f,.st-torch.moving .arm-f{animation:none;transform:rotate(-105deg)}
.st-torch.moving .upper{transform:translateY(2px)}
.st-water .arm-f{animation:pour 1.2s ease-in-out infinite alternate}
@keyframes pour{from{transform:rotate(-60deg)}to{transform:rotate(-80deg)}}
.st-water .drops circle{animation:drop .6s linear infinite}
.st-water .drops circle:nth-child(2){animation-delay:.3s}
@keyframes drop{from{transform:translate(0,0);opacity:1}to{transform:translate(-7px,3px);opacity:0}}
.st-fix .arm-f{animation:fixA .22s ease-in-out infinite alternate}
@keyframes fixA{from{transform:rotate(-150deg)}to{transform:rotate(-138deg)}}
.st-fix .head{transform:rotate(-6deg)}
.st-drink .arm-f{animation:sip 2.2s ease-in-out infinite}
@keyframes sip{0%,100%{transform:rotate(-105deg)}50%{transform:rotate(-128deg)}}
.st-drink .steam{animation:flick 1s infinite}
.st-read .arm-f,.st-read .arm-b{transform:rotate(-60deg)}
.st-read .head{animation:readH 3s ease-in-out infinite}
@keyframes readH{50%{transform:rotate(7deg)}}
.st-squat .upper{animation:squat .9s ease-in-out infinite}
.st-squat .arm-f,.st-squat .arm-b{transform:rotate(-90deg)}
@keyframes squat{50%{transform:translateY(8px)}}
.st-sweep .arm-f,.st-sweep.moving .arm-f{animation:sweepA .5s ease-in-out infinite alternate}
@keyframes sweepA{from{transform:rotate(-8deg)}to{transform:rotate(-32deg)}}
.st-wave .arm-f{animation:waveA .28s ease-in-out infinite alternate}
@keyframes waveA{from{transform:rotate(-160deg)}to{transform:rotate(-125deg)}}
.st-wave .head{transform:rotate(-5deg)}
.st-stretch .arm-f{transform:rotate(-172deg)}.st-stretch .arm-b{transform:rotate(172deg)}
.st-stretch .upper{animation:str 1.5s ease-in-out infinite}
@keyframes str{50%{transform:translateY(-3px)}}
.st-kick .leg-f{animation:kickL .45s ease-out}
@keyframes kickL{40%{transform:rotate(-65deg)}100%{transform:rotate(0)}}
.st-flip .all{transform-origin:50px 80px;animation:flipA .9s ease-in-out}
@keyframes flipA{0%{transform:none}15%{transform:translateY(4px) scale(1.06,.92)}55%{transform:translateY(-34px) rotate(200deg)}85%{transform:translateY(-4px) rotate(360deg)}93%{transform:translateY(2px) rotate(360deg) scale(1.05,.94)}100%{transform:rotate(360deg)}}
.st-warn .arm-f,.st-warn.moving .arm-f{animation:none;transform:rotate(-165deg)}
.st-umb .umb{display:inline}
.st-umb .arm-b,.st-umb.moving .arm-b{animation:none;transform:rotate(175deg)}
.st-shiver .all{animation:shake .09s infinite}
.st-shiver .arm-f{transform:rotate(-30deg)}.st-shiver .arm-b{transform:rotate(30deg)}
.jump .all{transform-origin:50px 130px;animation:jumpA .55s ease-out}
@keyframes jumpA{0%{transform:none}20%{transform:scale(1.1,.88)}50%{transform:translateY(-16px) scale(.94,1.07)}80%{transform:translateY(0) scale(1.08,.92)}100%{transform:none}}
@media (prefers-reduced-motion:reduce){.buddy *{animation-duration:0s!important;animation-iteration-count:1!important}}
`;

/* ---------- логіка руху ---------- */
class Buddy {
  constructor(world, { base = 96, floor = 0 } = {}) {
    this.world = world; this.base = base; this.floor = floor; this.lift = 0;
    this.x = Math.max(4, (world.clientWidth || 300) / 2 - base / 2); this.dir = 1; this.v = 0; this.pv = 0; this.th = 0; this.om = 0;
    this.target = null; this.cb = null; this.speed = 60; this.acc = 160; this.pause = 2; this.state = 'idle'; this.s = 1; this.h = base * 1.4;
    this.prop = ''; this.wear = new Set(); this.mood = 'normal'; this.flashF = null; this.flashT = 0; this.faceName = '';
    this.lx = 0; this.ly = 0; this.tlx = 0; this.tly = 0; this.sacc = 1; this.look = null; this.jumpT = 0; this.moving = false; this.wd = 0;
    this.uid = Math.random().toString(36).slice(2, 8);
    this.el = document.createElement('div'); this.el.innerHTML = '<div class="flip"></div>'; this.flip = this.el.firstChild;
    this.bub = document.createElement('div'); this.bub.className = 'bubble';
    world.append(this.el, this.bub); this.cls();
  }
  get W() { return this.world.clientWidth || 300; }
  shape(S) {
    this.Lg = S.leg; this.s = S.size / 100; this.d = S.leg - 24; const d = this.d; this.Y = (n) => +(n - d).toFixed(1);
    this.flip.innerHTML = bipSVG(S.leg, T_COL[S.tcol] || T_COL.cyan, this.uid);
    this.faceEl = this.flip.querySelector('.face'); this.antEl = this.flip.querySelector('.antg'); this.faceName = '';
    this.h = this.base * (140 + d) / 100;
    this.el.style.width = this.base + 'px'; this.el.style.height = this.h + 'px';
    this.el.style.setProperty('--sit', (S.leg * 0.92) + 'px');
  }
  cls() {
    let c = 'buddy st-' + this.state + (this.moving ? ' moving' : '') + (this.prop ? ' prop-' + this.prop : '');
    this.wear.forEach((w) => { c += ' wear-' + w; });
    if (this.jumpT > performance.now()) c += ' jump';
    if (c !== this._c) { this._c = c; this.el.className = c; }
  }
  setState(s) { this.state = s; this.cls(); }
  setProp(p) { this.prop = p || ''; this.cls(); }
  setWear(w, on) { if (!!on === this.wear.has(w)) return; on ? this.wear.add(w) : this.wear.delete(w); this.cls(); }
  flash(f, ms) { this.flashF = f; this.flashT = performance.now() + ms; }
  lookAt(x, ms = 2000, y = 0) { this.look = { x, y, t: performance.now() + ms }; }
  goTo(x, cb, speed) { this.target = Math.max(2, Math.min(this.W - this.base - 2, x)); this.cb = cb || null; this.speed = speed || 60; }
  stop() { this.target = null; this.cb = null; }
  say(t, ms = 3200) { this.bub.textContent = t; this.bub.classList.add('show'); clearTimeout(this.bt); this.bt = setTimeout(() => this.bub.classList.remove('show'), ms); }
  jump() { this.jumpT = performance.now() + 560; this.cls(); setTimeout(() => this.cls(), 600); }
  update(dt, wander, wspeed) {
    const now = performance.now();
    if (this.target !== null) {
      const dx = this.target - this.x, ad = Math.abs(dx);
      if (ad < 1.5 && Math.abs(this.v) < 25) { this.x = this.target; this.v = 0; const cb = this.cb; this.stop(); cb && cb(); }
      else { const des = Math.sign(dx) * Math.min(this.speed, Math.sqrt(2 * this.acc * ad)); this.v += (des - this.v) * Math.min(1, dt * 5); }
    } else {
      this.v *= Math.max(0, 1 - dt * 8);
      if (wander) {
        this.pause -= dt;
        if (this.pause <= 0) {
          const slow = wspeed < 35;
          this.pause = slow ? 4 + Math.random() * 5 : 2.5 + Math.random() * 4;
          this.goTo(Math.random() * (this.W - this.base), null, wspeed);
        }
      }
    }
    if (Math.abs(this.v) > 4) this.dir = Math.sign(this.v);
    this.x += this.v * dt;
    const mx = this.W - this.base - 2;
    if (this.x < 2 || this.x > mx) { this.x = clamp(this.x, 2, mx); if (this.target === null) this.v = 0; }
    /* антена на пружині */
    const a = (this.v - this.pv) / Math.max(dt, 0.001); this.pv = this.v;
    this.om += (-110 * this.th - 7 * this.om - a * 0.05) * dt;
    if (this.moving) this.om += Math.sin(now * 0.018) * dt * 30 * Math.min(1, Math.abs(this.v) / 60);
    this.th = clamp(this.th + this.om * dt, -32, 32);
    if (this.antEl) this.antEl.setAttribute('transform', `rotate(${(this.th * this.dir).toFixed(2)} 50 ${this.Y(18)})`);
    /* хода */
    const mv = Math.abs(this.v) > 6;
    if (mv !== this.moving) { this.moving = mv; this.cls(); }
    if (mv) { const wd = clamp(26 / Math.abs(this.v), 0.22, 0.9); if (Math.abs(wd - this.wd) > 0.04) { this.wd = wd; this.el.style.setProperty('--wd', wd.toFixed(2) + 's'); } }
    /* обличчя */
    const want = this.flashT > now ? this.flashF : (this.state === 'idle' ? this.mood : (FACE_OF[this.state] || 'normal'));
    if (want !== this.faceName && this.faceEl) { this.faceName = want; this.faceEl.innerHTML = faceSVG(want, this.Y); this.lookEl = this.faceEl.querySelector('.look'); }
    /* погляд */
    if (this.look && this.look.t > now) { this.tlx = clamp((this.look.x - (this.x + this.base / 2)) / 40, -1, 1) * 2.4 * this.dir; this.tly = this.look.y; }
    else if (this.moving) { this.tlx = 1.6; this.tly = 0; }
    else { this.sacc -= dt; if (this.sacc <= 0) { this.sacc = 1.5 + Math.random() * 3.5; this.tlx = (Math.random() - 0.5) * 3.2; this.tly = (Math.random() - 0.5) * 2; } }
    this.lx += (this.tlx - this.lx) * Math.min(1, dt * 10); this.ly += (this.tly - this.ly) * Math.min(1, dt * 10);
    if (this.lookEl) this.lookEl.setAttribute('transform', `translate(${this.lx.toFixed(2)} ${this.ly.toFixed(2)})`);
    /* позиція */
    this.el.style.transform = `translate(${this.x.toFixed(1)}px,${(-(this.floor + this.lift)).toFixed(1)}px)`;
    this.el.style.clipPath = this.lift < 0 ? `inset(-300px -300px ${(-this.lift + 1).toFixed(1)}px -300px)` : '';
    this.flip.style.transform = `scale(${this.dir * this.s},${this.s})`;
    const bw = this.bub.offsetWidth || 120;
    this.bub.style.left = Math.max(4, Math.min(this.W - bw - 4, this.x + this.base / 2 - bw / 2)) + 'px';
    this.bub.style.bottom = (this.floor + Math.max(0, this.lift) + this.h * this.s + 6) + 'px';
  }
  hand(H) {
    const u = this.base * this.s / 100, cx = this.x + this.base / 2;
    return [cx + this.dir * 52 * u, H - this.floor - this.lift - (140 - (53 - this.d)) * u];
  }
  destroy() { clearTimeout(this.bt); this.el.remove(); this.bub.remove(); }
}

/* ---------- стилі картки ---------- */
const CARD_CSS = `
:host{display:block}
ha-card{position:relative;overflow:hidden;padding:0}
.scene{position:relative;height:300px;overflow:hidden;user-select:none;-webkit-user-select:none}
.paused *,.paused *::before,.paused *::after{animation-play-state:paused!important}
.sky{position:absolute;inset:0;background:linear-gradient(#7cc4ff,#cfeaff);transition:background 1.5s}
.night .sky{background:linear-gradient(#0a1430,#1d2c52)}
.w-rain .sky,.w-storm .sky,.w-snow .sky{background:linear-gradient(#8a9aae,#c7d1dc)}
.night.w-rain .sky,.night.w-storm .sky,.night.w-snow .sky{background:linear-gradient(#0b1220,#26324a)}
.sun{position:absolute;right:64px;top:14px;width:34px;height:34px;border-radius:50%;background:#ffd84d;box-shadow:0 0 24px #ffd84d;transition:all 1.5s}
.night .sun{background:transparent;box-shadow:-8px 6px 0 0 #ffe9a8}
.w-rain .sun,.w-storm .sun,.w-snow .sun,.w-cloudy .sun{opacity:.35}
.stars{position:absolute;inset:0 0 50% 0;opacity:0;transition:opacity 1.5s;background-image:radial-gradient(1.5px 1.5px at 12% 20%,#fff 50%,transparent),radial-gradient(1.5px 1.5px at 30% 8%,#fff 50%,transparent),radial-gradient(1px 1px at 70% 30%,#fff 50%,transparent),radial-gradient(1.5px 1.5px at 85% 12%,#fff 50%,transparent),radial-gradient(1px 1px at 55% 18%,#fff 50%,transparent),radial-gradient(1px 1px at 6% 40%,#fff 50%,transparent)}
.night .stars{opacity:1}
.night.w-rain .stars,.night.w-storm .stars,.night.w-snow .stars,.night.w-cloudy .stars{opacity:.2}
.clouds{position:absolute;inset:0;pointer-events:none;display:none}
.w-cloudy .clouds,.w-rain .clouds,.w-storm .clouds,.w-snow .clouds{display:block}
.clouds b{position:absolute;top:18px;width:70px;height:22px;border-radius:20px;background:#eef3f8;opacity:.9;animation:drift 40s linear infinite}
.clouds b::before{content:"";position:absolute;left:14px;top:-12px;width:34px;height:28px;border-radius:50%;background:inherit}
.clouds b:nth-child(2){top:40px;width:56px;animation-duration:55s;animation-delay:-20s}
.w-rain .clouds b,.w-storm .clouds b{background:#9aa6b4}
.night .clouds b{background:#3a4458}
@keyframes drift{from{left:-90px}to{left:105%}}
.precip{position:absolute;inset:0;pointer-events:none;display:none}
.w-rain .precip,.w-storm .precip{display:block;background:repeating-linear-gradient(105deg,transparent 0 9px,rgba(220,232,255,.55) 9px 10px);background-size:30px 30px;animation:rain .35s linear infinite}
@keyframes rain{to{background-position:-8px 30px}}
.w-snow .precip{display:block;background-image:radial-gradient(2px 2px at 10px 10px,#fff 50%,transparent),radial-gradient(1.5px 1.5px at 32px 38px,#fff 50%,transparent);background-size:50px 50px,70px 70px;animation:snow 4s linear infinite}
@keyframes snow{to{background-position:10px 50px,-10px 70px}}
.w-fog .precip{display:block;background:rgba(225,230,236,.5)}
.flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;z-index:9}
.w-storm .flash{animation:thunder 7s infinite}
@keyframes thunder{0%,90%,94%,100%{opacity:0}91%,95%{opacity:.6}}
.ground{position:absolute;left:0;right:0;bottom:0;height:24px;background:#5f9e4a;transition:background 1.5s}
.night .ground{background:#25402a}
.w-snow .ground,.xmas .ground{background:#eef3f8}
.night.w-snow .ground,.night.xmas .ground{background:#9aa8bc}
.roof{position:absolute;left:3%;right:3%;top:30px;height:64px;width:94%}
.roof .snowcap{display:none}.w-snow .roof .snowcap,.xmas .roof .snowcap{display:inline}
.roof .pvg{opacity:var(--pvg,0);transition:opacity 2s}
.beacon{position:absolute;left:calc(3% + 94% * .78);top:21px;width:12px;height:10px;border-radius:6px 6px 2px 2px;display:none;z-index:3}
.al-red .beacon{display:block;background:#ff3b3b;color:#ff3b3b;animation:bcn .7s infinite}
.al-yel .beacon{display:block;background:#ffc928;color:#ffc928;animation:bcn 1.4s infinite}
@keyframes bcn{50%{box-shadow:0 0 18px 7px currentColor}}
.tsign{position:absolute;left:50%;top:58px;width:30px;height:30px;margin-left:-15px;border-radius:50%;border:2px solid var(--tl,#5ff3ff);background:#14202e;color:var(--tl,#5ff3ff);font:700 16px/26px sans-serif;text-align:center;padding:0;cursor:pointer;box-shadow:0 0 10px var(--tl,#5ff3ff);animation:pulse 2.6s ease-in-out infinite;-webkit-tap-highlight-color:transparent}
@keyframes pulse{50%{box-shadow:0 0 18px var(--tl,#5ff3ff);opacity:1}0%,100%{opacity:.75}}
.fw{position:absolute;inset:0 0 40% 0;pointer-events:none}
.fw i{position:absolute;width:4px;height:4px;border-radius:50%;animation:boom 1.2s ease-out forwards}
@keyframes boom{0%{transform:scale(.2);opacity:1;box-shadow:0 0 0 0 currentColor}100%{transform:scale(1);opacity:0;box-shadow:0 -26px 0 0 currentColor,18px -18px 0 0 currentColor,26px 0 0 0 currentColor,18px 18px 0 0 currentColor,0 26px 0 0 currentColor,-18px 18px 0 0 currentColor,-26px 0 0 0 currentColor,-18px -18px 0 0 currentColor}}
.house{position:absolute;left:6%;right:6%;top:92px;bottom:22px;background:#8a5a3c;border-radius:2px;padding:6px 6px 0}
.room{position:relative;width:100%;height:100%;overflow:hidden;background:repeating-linear-gradient(90deg,#f6ead3 0 14px,#f1e2c6 14px 28px);transition:filter 1s}
.night .room{background:repeating-linear-gradient(90deg,#d9c9ab 0 14px,#d2c09f 14px 28px)}
.al-red .room{filter:brightness(.82) saturate(.8)}
.floorb{position:absolute;left:0;right:0;bottom:0;height:14px;background:repeating-linear-gradient(90deg,#a0703f 0 38px,#93653a 38px 40px);z-index:1}
.win{position:absolute;left:40%;top:12%;width:20%;max-width:90px;height:34%;border:4px solid #fff;border-radius:3px;box-shadow:0 0 0 2px #8a5a3c;background:linear-gradient(#7cc4ff,#cfeaff);overflow:hidden;transition:background 1.5s}
.win::after{content:"";position:absolute;left:50%;top:0;bottom:0;width:3px;margin-left:-1.5px;background:#fff}
.night .win{background:linear-gradient(#0a1430,#1d2c52)}
.w-rain .win,.w-storm .win,.w-snow .win{background:linear-gradient(#8a9aae,#c7d1dc)}
.night.w-rain .win,.night.w-storm .win,.night.w-snow .win{background:linear-gradient(#0b1220,#26324a)}
.win i{position:absolute;inset:0;display:none}
.w-rain .win i,.w-storm .win i{display:block;background:repeating-linear-gradient(105deg,transparent 0 6px,rgba(255,255,255,.6) 6px 7px);background-size:20px 20px;animation:rain .35s linear infinite}
.w-snow .win i{display:block;background-image:radial-gradient(1.5px 1.5px at 6px 6px,#fff 50%,transparent);background-size:16px 16px;animation:snow 3s linear infinite}
.clock{position:absolute;left:13%;top:9%;width:26px;height:26px;z-index:1}
.fan{position:absolute;left:69%;top:0;width:46px;margin-left:-23px;z-index:2}
.fan svg{display:block;width:46px;height:24px;overflow:visible}
.fan .bl{transform-box:view-box;transform-origin:23px 13px;animation:fanS var(--fan,1.4s) linear infinite}
.fan .bl2{animation-delay:calc(var(--fan,1.4s) / -2)}
.fan.stop .bl{animation-play-state:paused}
@keyframes fanS{0%{transform:scaleX(1)}50%{transform:scaleX(-1)}100%{transform:scaleX(1)}}
.fan s{position:absolute;left:17px;top:20px;width:12px;height:12px;border-radius:50%;background:radial-gradient(#fff6c8,rgba(255,220,120,0));opacity:0;transition:opacity .6s}
.night .fan s{opacity:1;box-shadow:0 0 60px 30px rgba(255,220,120,.35)}
.out .fan s{opacity:0;box-shadow:none}
.panel{position:absolute;right:5%;top:10%;width:40px;height:54px;border-radius:4px;background:#cfd6df;border:3px solid #8e99a8;z-index:1;transition:box-shadow .2s,background .2s}
.panel .pd{margin:5px 4px 0;height:14px;background:#0c2a1f;color:#7dff9a;font:700 8px/14px monospace;text-align:center;border-radius:2px;overflow:hidden;white-space:nowrap}
.panel .pl{width:6px;height:6px;border-radius:50%;background:#49d16b;margin:6px auto 0}
.out .panel .pl{background:#ff5a5a}
.panel.zap{background:#ffe066;box-shadow:0 0 28px 6px #ffd84d;animation:flick .1s infinite}
.plant{position:absolute;left:34%;bottom:14px;width:22px;height:46px;z-index:2}
.plant .pot{position:absolute;bottom:0;left:3px;width:16px;height:12px;background:#b5562f;border-radius:1px 1px 4px 4px}
.plant svg{position:absolute;bottom:11px;left:0;width:22px;height:34px;transform-origin:50% 100%;transform:scale(var(--grow,.6));transition:transform 3s}
.plant.wig svg{animation:wig .5s ease-in-out 4}
@keyframes wig{25%{transform:scale(var(--grow,.6)) rotate(-6deg)}75%{transform:scale(var(--grow,.6)) rotate(6deg)}}
.tree{position:absolute;left:61%;bottom:14px;width:34px;height:60px;z-index:2;display:none}
.xmas .tree{display:block}
.tree svg{width:100%;height:100%;overflow:visible}
.tree .lt{animation:antblink 1.2s infinite}.tree .lt:nth-of-type(2n){animation-delay:.4s}.tree .lt:nth-of-type(3n){animation-delay:.8s}
.hatch{position:absolute;left:78%;bottom:3px;width:38px;height:8px;margin-left:-19px;background:#6b4429;border:1px solid #4a2f1c;border-radius:2px;z-index:2}
.hatch.open{background:#111}
.hatch.open::after{content:"";position:absolute;left:-3px;bottom:5px;width:4px;height:24px;background:#6b4429;border-radius:2px}
.shl{position:absolute;left:78%;bottom:16px;transform:translateX(-50%);font-size:11px;background:rgba(0,0,0,.65);color:#fff;padding:3px 7px;border-radius:8px;white-space:nowrap;z-index:6;display:none}
.shl.on{display:block}
.bucket{position:absolute;left:49%;bottom:14px;width:16px;height:12px;background:#9aa3b2;border-radius:0 0 4px 4px;z-index:2;display:none}
.drip{position:absolute;left:calc(49% + 6px);top:0;width:4px;height:6px;border-radius:50%;background:#7cc4ff;z-index:2;display:none;animation:dripA 1.6s linear infinite}
.w-rain .bucket,.w-storm .bucket,.w-rain .drip,.w-storm .drip{display:block}
@keyframes dripA{from{transform:translateY(0)}to{transform:translateY(150px);opacity:.3}}
.ball{position:absolute;left:0;bottom:13px;width:14px;height:14px;z-index:2}
.bed{position:absolute;left:3%;bottom:14px;width:30%;max-width:130px;height:30px;z-index:2}
.bed .hb{position:absolute;left:0;bottom:0;width:8px;height:44px;border-radius:4px 4px 0 0;background:#6b4429}
.bed .ft{position:absolute;right:0;bottom:0;width:6px;height:26px;border-radius:3px 3px 0 0;background:#6b4429}
.bed .mt{position:absolute;left:6px;right:4px;bottom:6px;height:14px;border-radius:4px;background:#fff}
.bed .pw{position:absolute;left:10px;bottom:18px;width:24px;height:10px;border-radius:6px;background:#e8eefc}
.blanket{position:absolute;bottom:20px;height:20px;border-radius:8px 8px 4px 4px;background:repeating-linear-gradient(45deg,#5b7bd5 0 8px,#6c8be0 8px 16px);z-index:4;display:none}
.blanket.on{display:block}
canvas{position:absolute;inset:0;width:100%;height:100%;z-index:5;pointer-events:none}
.away{position:absolute;inset:0;z-index:7;display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;font-size:15px;color:#3b2a1a;text-align:center;padding:8px}
.away.on{display:flex}
.btn{font:inherit;font-size:14px;min-height:40px;padding:6px 12px;border-radius:10px;border:1px solid var(--divider-color,#ccc);background:var(--card-background-color,#fff);color:var(--primary-text-color,#222);cursor:pointer}
.btn.on{background:var(--primary-color,#03a9f4);color:#fff;border-color:transparent}
.gear{position:absolute;top:8px;right:8px;width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.75);color:#333;cursor:pointer;z-index:8;display:flex;align-items:center;justify-content:center;padding:0}
.status{display:flex;flex-wrap:wrap;gap:6px 14px;padding:10px 14px 12px;font-size:14px;color:var(--primary-text-color)}
.status .mood{color:var(--secondary-text-color);flex-basis:100%;font-size:13px}
.sheet{position:relative;z-index:20;color:var(--primary-text-color);padding:12px 14px 16px}
.cfg .scene,.cfg .status{display:none}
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
.foot{display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--secondary-text-color);padding-top:8px;border-top:1px solid var(--divider-color,#ddd)}
.egg{position:absolute;inset:0;z-index:30;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:14px}
.eggc{background:var(--card-background-color,#fff);color:var(--primary-text-color);border-radius:16px;padding:16px;max-width:300px;text-align:center;font-size:14px}
.eggc b{display:block;font-size:16px;margin-bottom:6px}
.eggc .row{justify-content:center;margin:10px 0}
`;

const ROOF_SVG = `<svg class="roof" viewBox="0 0 100 60" preserveAspectRatio="none"><rect x="74" y="4" width="8" height="30" fill="#7a3a28"/><polygon points="0,60 50,0 100,60" fill="#b8492f"/><polygon points="13,60 50,14 87,60" fill="#5c3424"/><polygon points="58,11 80,37.5 80,49 58,22.5" fill="#1d3557" stroke="#9aa8ba" stroke-width=".4"/><path d="M63.5 17.6v11.4M69 24.2v11.4M74.5 30.8v11.4M58 16.8l22 26.4" stroke="#9aa8ba" stroke-width=".3" fill="none"/><polygon class="pvg" points="58,11 80,37.5 80,49 58,22.5" fill="#7fd3ff"/><polygon class="snowcap" points="0,60 50,0 100,60 96,60 50,5 4,60" fill="#fff"/><rect class="snowcap" x="73.5" y="2.5" width="9" height="3" rx="1.5" fill="#fff"/></svg>`;
const TREE_SVG = `<svg viewBox="0 0 34 60"><rect x="15" y="50" width="4" height="10" fill="#6b4429"/><polygon points="17,6 30,26 4,26" fill="#2e8b57"/><polygon points="17,16 33,40 1,40" fill="#2e8b57"/><polygon points="17,28 34,52 0,52" fill="#277a4c"/><path d="M17 0l1.8 4h4l-3.2 2.4 1.2 4-3.8-2.6-3.8 2.6 1.2-4L11.2 4h4z" fill="#ffd84d"/><circle class="lt" cx="12" cy="22" r="1.6" fill="#ff5a5a"/><circle class="lt" cx="21" cy="24" r="1.6" fill="#5ff3ff"/><circle class="lt" cx="9" cy="36" r="1.6" fill="#ffd84d"/><circle class="lt" cx="24" cy="35" r="1.6" fill="#ff6b9d"/><circle class="lt" cx="16" cy="44" r="1.6" fill="#49d16b"/><circle class="lt" cx="6" cy="48" r="1.6" fill="#5ff3ff"/><circle class="lt" cx="27" cy="48" r="1.6" fill="#ff5a5a"/></svg>`;

class TehnikLiveCard extends HTMLElement {
  static getConfigForm() {
    const ent = (domain) => ({ entity: domain ? { domain } : {} });
    return {
      schema: [
        { name: 'g_energy', type: 'expandable', flatten: true, title: '⚡ Енергія', schema: [
          { name: 'power_entity', selector: ent('sensor') },
          { name: 'battery_entity', selector: ent('sensor') },
          { name: 'grid_entity', selector: ent() },
          { name: 'grid_invert', selector: { boolean: {} } },
          { name: 'shock_kw', selector: { number: { min: 0.5, max: 200, step: 0.5, mode: 'box', unit_of_measurement: 'кВт' } } },
          { name: 'pv_entity', selector: ent('sensor') },
          { name: 'cool_kw', selector: { number: { min: 0.5, max: 200, step: 0.5, mode: 'box', unit_of_measurement: 'кВт' } } },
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
        power_entity: 'Потужність навантаження', battery_entity: 'Заряд батареї (SOC, %)', grid_entity: 'Наявність мережі',
        grid_invert: 'Інвертувати стан мережі', shock_kw: 'Поріг «удару струмом»', pv_entity: 'Сонячна генерація',
        cool_kw: 'Поріг «сонцезахисних окулярів»', weather_entity: 'Погода', outage_entity: 'Наступне відключення',
        outage_warn_min: 'Попереджати за', alarm_entity: 'Повітряна тривога', alarm_warn_entity: 'Можлива загроза (жовтий рівень)',
        person_entities: 'Хто приходить додому'
      }[s.name] || s.title),
      computeHelper: (s) => ({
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

  setConfig(c) { this._cfg = { shock_kw: 5, cool_kw: 3, outage_warn_min: 30, ...c }; this._snap = null; }
  set hass(h) { this._hass = h; if (this._built) this._readHass(); }
  getCardSize() { return 7; }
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
    cancelAnimationFrame(this._raf); this._raf = requestAnimationFrame(this._loop);
  }
  disconnectedCallback() {
    this._run = false; cancelAnimationFrame(this._raf); this._clearTm();
    if (this._io) this._io.disconnect();
    if (this._bip) { this._bip.destroy(); this._bip = null; }
    this._killRoam();
  }

  $(id) { return this.shadowRoot.getElementById(id); }

  _build() {
    this._built = true; this.S = loadS(); this._vis = true;
    Object.assign(this, { _lock: 0, _cur: null, _awake: 0, _testOut: 0, _testSleep: 0, _tAlarm: 0, _tWarn: 0, _tWx: 0, _tWxI: 0, _tXmas: 0, _shockCd: 0,
      _da: 0, _tms: [], _taps: [], _chat: 40, _sceneT: 15, _infoT: 25, _tick: 0, _pers: {}, _ball: { x: -1, v: 0, r: 0 }, _fwT: 0, _nyT: 0, _warnSay: 0 });
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>${BUDDY_CSS}${CARD_CSS}</style>
<ha-card>
 <div class="scene" id="scene">
  <div class="sky"><div class="stars"></div><div class="sun"></div></div>
  <div class="fw" id="fw"></div>
  <div class="clouds"><b></b><b></b></div>
  <div class="precip"></div>
  <div class="ground"></div>
  ${ROOF_SVG}
  <div class="beacon"></div>
  <button class="tsign" id="tsign" aria-label="ТЕХНіКА">Т</button>
  <div class="house"><div class="room" id="room">
   <div class="win" id="win"><i></i></div>
   <svg class="clock" viewBox="0 0 26 26"><circle cx="13" cy="13" r="11.5" fill="#fff" stroke="#6b4429" stroke-width="2"/><path d="M13 3.5v2M13 20.5v2M3.5 13h2M20.5 13h2" stroke="#9aa3b2" stroke-width="1.2"/><line id="hh" x1="13" y1="13" x2="13" y2="7.5" stroke="#333" stroke-width="2" stroke-linecap="round"/><line id="mm" x1="13" y1="13" x2="13" y2="4.5" stroke="#333" stroke-width="1.3" stroke-linecap="round"/><circle cx="13" cy="13" r="1.3" fill="#d62828"/></svg>
   <div class="fan" id="fan"><svg viewBox="0 0 46 24"><rect x="22" y="0" width="2" height="9" fill="#555"/><path class="bl" d="M23 12.5h20q2 1-1 2H23z" fill="#8a5a3c"/><path class="bl bl2" d="M23 12.5h20q2 1-1 2H23z" fill="#6b4429"/><rect x="18" y="8" width="10" height="7" rx="3" fill="#3d4a5c"/></svg><s></s></div>
   <div class="panel" id="panel"><div class="pd" id="pkw">—</div><div class="pl"></div></div>
   <div class="bed" id="bed"><div class="hb"></div><div class="ft"></div><div class="mt"></div><div class="pw"></div></div>
   <div class="plant" id="plant"><svg viewBox="0 0 22 34"><path d="M11 34V8" stroke="#3b8a4b" stroke-width="2"/><path d="M11 24q-9-2-10-10q8 1 10 8zM11 18q9-2 10-10q-8 1-10 8zM11 10q-5-3-4-9q5 3 4 9z" fill="#49a35b"/></svg><div class="pot"></div></div>
   <div class="tree">${TREE_SVG}</div>
   <div class="bucket"></div><div class="drip"></div>
   <svg class="ball" id="ball" viewBox="0 0 14 14"><circle cx="7" cy="7" r="6.5" fill="#fff" stroke="#333" stroke-width=".8"/><path d="M7 4.2l2.4 1.8-.9 2.8H5.5l-.9-2.8z" fill="#222"/></svg>
   <div class="hatch" id="hatch"></div><div class="shl" id="shl">🛡 Біп в укритті</div>
   <div class="blanket" id="blanket"></div>
   <div class="floorb"></div>
   <canvas id="dark"></canvas>
   <div class="away" id="away"><div>Біп гуляє по дашборду 🚶</div><button class="btn" id="home">Покликати додому</button></div>
  </div></div>
  <div class="flash"></div>
  <button class="gear" id="gear" aria-label="Налаштування"><ha-icon icon="mdi:cog"></ha-icon></button>
 </div>
 <div class="status" id="status"></div>
 <div class="sheet" id="sheet" hidden>
  <div class="sh"><b>Налаштування Біпа</b><button class="btn" id="close" aria-label="Закрити">✕</button></div>
  <div class="grp"><div class="gt">Зовнішність</div>
   <label class="rng">Ноги<input type="range" id="leg" min="8" max="50"><output id="legv"></output></label>
   <label class="rng">Зріст<input type="range" id="size" min="80" max="130"><output id="sizev"></output></label>
   <div class="row" id="presets">${PRESETS.map((p) => `<button class="btn" data-l="${p[1]}" data-z="${p[2]}">${p[0]}</button>`).join('')}</div>
   <div class="row" style="margin-top:8px">Літера «Т»: <button class="btn" data-t="cyan">Бірюзова</button><button class="btn" data-t="amber">Жовто-гаряча</button></div>
  </div>
  <div class="grp"><div class="gt">Поведінка</div>
   <label class="sw">Говорить фрази<input type="checkbox" id="talk"></label>
   <label class="sw">Сценки, коли все спокійно<input type="checkbox" id="scenes"></label>
   <label class="sw">Спить уночі<input type="checkbox" id="sleepo"></label>
   <label class="sw">Гуляє по всьому дашборду<input type="checkbox" id="roam"></label>
   <div class="row" id="xmas" style="margin-top:6px">Новорічний настрій: <button class="btn" data-x="auto">Авто</button><button class="btn" data-x="on">Завжди</button><button class="btn" data-x="off">Вимк</button></div>
   <div class="hint">«Авто» — з 15 грудня по 14 січня.</div>
  </div>
  <div class="grp"><div class="gt">Перевірка реакцій</div>
   <div class="row" id="tests"><button class="btn" data-x="shock">⚡ Удар</button><button class="btn" data-x="out">🔦 Відключення</button><button class="btn" data-x="warn">⏰ Скоро відключення</button><button class="btn" data-x="alarm">🛡 Тривога</button><button class="btn" data-x="wx">🌦 Погода</button><button class="btn" data-x="dance">🔋 Танець</button><button class="btn" data-x="sleep">😴 Сон</button><button class="btn" data-x="guest">👋 Гість</button><button class="btn" data-x="xmas">🎄 Новий рік</button><button class="btn" data-x="scene">🎬 Сценка</button></div>
   <div class="hint">Для перевірки та зйомки відео. Сенсори не змінюються. «Погода» перемикає дощ → сніг → грозу → спеку.</div>
  </div>
  <div class="grp"><div class="gt">ТЕХНіКА</div>
   <div class="row"><a class="lnk" href="${YT}" target="_blank" rel="noopener">▶ YouTube</a><a class="lnk mono" href="${MONO}" target="_blank" rel="noopener">💛 Підтримати</a></div>
  </div>
  <div class="foot"><span>Tehnik-live · Біп v${VERSION}</span><button class="btn" id="reset">Скинути</button></div>
  <div class="hint">Налаштування зберігаються на цьому пристрої.</div>
 </div>
 <div class="egg" id="egg" hidden><div class="eggc"><b>Біп дякує, що ти тут! 💛</b>Цього робота створив канал ТЕХНіКА. Якщо Біп тебе потішив, підтримай автора.<div class="row"><a class="lnk" id="e1" target="_blank" rel="noopener">▶ YouTube</a><a class="lnk mono" id="e2" target="_blank" rel="noopener">💛 Банка</a></div><button class="btn" id="eggx">Закрити</button></div></div>
</ha-card>`;
    const $ = (i) => this.$(i);
    const card = root.querySelector('ha-card');
    const openS = (o) => { $('sheet').hidden = !o; card.classList.toggle('cfg', o); };
    $('gear').onclick = () => { this._syncSheet(); openS(true); };
    $('close').onclick = () => openS(false);
    $('leg').oninput = (e) => this._set({ leg: +e.target.value });
    $('size').oninput = (e) => this._set({ size: +e.target.value });
    $('presets').onclick = (e) => { const b = e.target.closest('button'); if (b) this._set({ leg: +b.dataset.l, size: +b.dataset.z }); };
    root.querySelectorAll('[data-t]').forEach((b) => (b.onclick = () => this._set({ tcol: b.dataset.t })));
    $('xmas').onclick = (e) => { const b = e.target.closest('button'); if (b) this._set({ xmas: b.dataset.x }, true); };
    $('talk').onchange = (e) => this._set({ talk: e.target.checked }, true);
    $('scenes').onchange = (e) => this._set({ scenes: e.target.checked }, true);
    $('sleepo').onchange = (e) => this._set({ sleep: e.target.checked }, true);
    $('roam').onchange = (e) => { this._set({ roam: e.target.checked }, true); this._place(); };
    $('home').onclick = () => { this._set({ roam: false }, true); this._place(); };
    $('reset').onclick = () => { this.S = { ...DEF }; saveS(this.S); this._place(); this._syncSheet(); };
    $('tests').onclick = (e) => { const b = e.target.closest('button'); if (b) { openS(false); this._test(b.dataset.x); } };
    $('tsign').onclick = () => this._egg(5);
    $('eggx').onclick = () => { $('egg').hidden = true; };
    $('scene').addEventListener('click', (e) => {
      const b = this._bip; if (!b || !this._home || e.composedPath().includes(b.el)) return;
      if (e.target.closest && e.target.closest('button')) return;
      const r = this.$('room').getBoundingClientRect(), tx = e.clientX - r.left;
      b.lookAt(tx, 2500, clamp((e.clientY - (r.bottom - b.h)) / 30, -1.5, 1.5));
      if (['idle', 'torch', 'tired'].includes(b.state) && this._lock < Date.now()) { b.pause = 5; b.goTo(tx - b.base / 2, null, 80); }
    });
  }

  _set(o, noShape) {
    this.S = { ...this.S, ...o }; saveS(this.S);
    if (!noShape && this._bip) { this._bip.shape(this.S); this._fixBed(); }
    this._syncSheet(); this._status();
  }
  _syncSheet() {
    const $ = (i) => this.$(i), S = this.S;
    $('leg').value = S.leg; $('legv').textContent = S.leg; $('size').value = S.size; $('sizev').textContent = S.size + '%';
    $('talk').checked = S.talk; $('scenes').checked = S.scenes; $('sleepo').checked = S.sleep; $('roam').checked = S.roam;
    this.shadowRoot.querySelectorAll('[data-t]').forEach((b) => b.classList.toggle('on', b.dataset.t === S.tcol));
    this.shadowRoot.querySelectorAll('#xmas [data-x]').forEach((b) => b.classList.toggle('on', b.dataset.x === S.xmas));
    this.$('scene').style.setProperty('--tl', T_COL[S.tcol] || T_COL.cyan);
  }

  /* де живе Біп: у будиночку чи на всьому дашборді */
  _place() {
    if (this._bip) { this._bip.destroy(); this._bip = null; }
    this._killRoam(); this._clearTm(); this._lock = 0; this._cur = null; this._inBed(false);
    this._sinking = this._rising = this._sheltered = false; this._walkScene = 0;
    this.$('hatch').classList.remove('open'); this.$('shl').classList.remove('on');
    let world, opts;
    const taken = window.__tehnikLive && window.__tehnikLive !== this;
    if (this.S.roam && !taken) {
      const host = document.createElement('div');
      host.style.cssText = 'position:fixed;left:0;right:0;bottom:0;height:230px;pointer-events:none;z-index:4';
      const sr = host.attachShadow({ mode: 'open' });
      sr.innerHTML = `<style>${BUDDY_CSS}.stage{position:relative;width:100%;height:100%}.buddy{pointer-events:auto}</style><div class="stage"></div>`;
      document.body.appendChild(host); this._roamHost = host; window.__tehnikLive = this;
      world = sr.querySelector('.stage'); opts = { base: 78, floor: 6 }; this._home = false;
    } else {
      world = this.$('room'); opts = { base: 62, floor: 12 }; this._home = true;
    }
    this.$('away').classList.toggle('on', !this._home);
    const b = new Buddy(world, opts); b.shape(this.S); this._bip = b;
    b.el.addEventListener('click', (e) => { e.stopPropagation(); this._tap(); });
    this._syncSheet(); this._fixBed(); this._status();
  }
  _killRoam() {
    if (this._roamHost) { this._roamHost.remove(); this._roamHost = null; }
    if (window.__tehnikLive === this) window.__tehnikLive = null;
  }
  _fixBed() {
    const bed = this.$('bed'), bl = this.$('blanket'); if (!bed || !bl) return;
    bl.style.left = (bed.offsetLeft + bed.offsetWidth * 0.32) + 'px';
    bl.style.width = (bed.offsetWidth * 0.62) + 'px';
  }
  _inBed(on) {
    const b = this._bip; this._bed = on && this._home;
    if (b) b.lift = this._bed ? 14 : (b.lift > 0 ? 0 : b.lift);
    const bl = this.$('blanket'); if (bl) bl.classList.toggle('on', !!this._bed);
  }
  _spotX(name) {
    const b = this._bip, el = (i) => this.$(i), mid = (e) => e.offsetLeft + e.offsetWidth / 2 - b.base / 2;
    if (name === 'bed') { const bed = el('bed'); return bed.offsetLeft + bed.offsetWidth * 0.42 - b.base / 2; }
    if (name === 'panel') return mid(el('panel'));
    if (name === 'hatch') return mid(el('hatch'));
    if (name === 'window') return mid(el('win'));
    if (name === 'plant') return el('plant').offsetLeft - b.base * 0.72;
    return b.x;
  }

  _tm(fn, ms) { this._tms.push(setTimeout(fn, ms)); }
  _clearTm() { (this._tms || []).forEach(clearTimeout); this._tms = []; }
  _say(t, ms) { if (this._bip && this.S.talk) this._bip.say(t, ms); }

  /* ---------- дані з HA ---------- */
  _st(e) { return e && this._hass && this._hass.states[e]; }
  _kw(e) {
    const s = this._st(e); if (!s) return null; let v = parseFloat(s.state); if (isNaN(v)) return null;
    const u = String(s.attributes.unit_of_measurement || '').toLowerCase(); if (u === 'w') v /= 1000; else if (u === 'mw') v *= 1000;
    return Math.abs(v);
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
    const T = [null, ['rainy', 12], ['snowy', -6], ['lightning-rainy', 18], ['sunny', 33]];
    let state = null, temp = null;
    if (this._tWx > Date.now() && T[this._tWxI]) [state, temp] = T[this._tWxI];
    else { const w = this._st(this._cfg.weather_entity); if (w) { state = w.state; temp = parseFloat(w.attributes.temperature); } }
    const s = String(state || '');
    let kind = 'clear';
    if (/lightning/.test(s)) kind = 'storm'; else if (/snow/.test(s)) kind = 'snow';
    else if (/rain|pouring|hail/.test(s)) kind = 'rain'; else if (/fog/.test(s)) kind = 'fog'; else if (/cloud/.test(s)) kind = 'cloudy';
    const t = temp == null || isNaN(temp) ? null : temp;
    return { kind, state: s, temp: t, cold: kind === 'snow' || (t != null && t <= 0), hot: t != null && t >= 28, rain: kind === 'rain' || kind === 'storm' };
  }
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
  _readHass() {
    const h = this._hass, c = this._cfg; if (!h || !c) return;
    const kw = this._kw(c.power_entity), pv = this._kw(c.pv_entity);
    const socS = this._st(c.battery_entity); let soc = socS ? parseFloat(socS.state) : null; if (isNaN(soc)) soc = null;
    const grid = this._gridOn();
    const sun = h.states[c.sun_entity || 'sun.sun'];
    const hr = new Date().getHours();
    const night = sun ? sun.state === 'below_horizon' : (hr >= 22 || hr < 7);
    const alarm = this._truthy(c.alarm_entity) ? 2 : this._truthy(c.alarm_warn_entity) ? 1 : 0;
    const out = this._outage();
    const p = this._snap; this._snap = { kw, pv, soc, grid, night, alarm, outMin: out.min, outSoon: out.soon };
    if (p && this._bip) {
      if (kw != null && p.kw != null && kw >= c.shock_kw && p.kw < c.shock_kw) this._trigger('shock');
      if (soc != null && p.soc != null && soc >= 100 && p.soc < 100) this._trigger('dance');
      if (p.grid && !grid) this._cur = null;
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
    if (c.grid_entity) parts.push(s.grid === false ? '🔴 Мережі немає' : '🟢 Мережа є');
    if (wx.state) parts.push(`${{ rain: '🌧', storm: '⛈', snow: '❄️', fog: '🌫', cloudy: '☁️', clear: s.night ? '🌙' : '☀️' }[wx.kind]}${wx.temp != null ? ' ' + Math.round(wx.temp) + '°' : ''}`);
    if (s.alarm === 2 || this._tAlarm > now) parts.push('🚨 Тривога');
    const moods = { idle: 'гуляє вдома', torch: 'світить ліхтариком', sleep: 'спить', tired: 'втомився', event: 'зайнятий', scene: 'має справи',
      shelter: 'в укритті', rising: 'виходить з укриття', warn: 'попереджає про відключення' };
    const mood = !this._home ? 'гуляє по дашборду' : (moods[this._cur] || 'вдома');
    const html = (parts.length ? parts.map((p) => `<span>${p}</span>`).join('') : '<span>Обери сенсори в редакторі картки</span>') + `<span class="mood">Біп ${mood}</span>`;
    if (html !== this._sHtml) { this._sHtml = html; el.innerHTML = html; }
    const pk = this.$('pkw'); if (pk) pk.textContent = s.kw != null ? s.kw.toFixed(1) + 'kW' : 'Т';
    const sc = this.$('scene'), out = s.grid === false || this._testOut > now;
    const cl = (k, on) => sc.classList.toggle(k, !!on);
    cl('night', s.night || this._testSleep > now); cl('out', out);
    ['rain', 'storm', 'snow', 'fog', 'cloudy'].forEach((k) => cl('w-' + k, wx.kind === k));
    cl('xmas', this._isXmas());
    const al = this._tAlarm > now ? 2 : s.alarm; cl('al-red', al === 2); cl('al-yel', al === 1);
    const kwv = s.kw || 0, fan = this.$('fan');
    fan.classList.toggle('stop', kwv < 0.05); fan.style.setProperty('--fan', clamp(1.6 - kwv * 0.15, 0.18, 1.6).toFixed(2) + 's');
    const pvMax = Math.max(1, (c.cool_kw || 3) * 2), pvr = s.pv != null ? clamp(s.pv / pvMax, 0, 1) : (s.night ? 0 : 0.5);
    sc.style.setProperty('--pvg', (pvr * 0.55).toFixed(2));
    this.$('plant').style.setProperty('--grow', (0.55 + pvr * 0.45).toFixed(2));
    const d = new Date();
    this.$('hh').setAttribute('transform', `rotate(${(d.getHours() % 12) * 30 + d.getMinutes() / 2} 13 13)`);
    this.$('mm').setAttribute('transform', `rotate(${d.getMinutes() * 6} 13 13)`);
  }

  /* ---------- поведінка ---------- */
  _mode() {
    const now = Date.now(), s = this._snap || {};
    if (s.alarm === 2 || this._tAlarm > now) return 'shelter';
    if (s.grid === false || this._testOut > now) return 'torch';
    const om = this._tWarn > now ? 25 : s.outMin;
    if (s.outSoon || (om != null && om > 0 && om <= (this._cfg.outage_warn_min || 30))) return 'warn';
    if (this._testSleep > now || (this.S.sleep && s.night && this._awake < now)) return 'sleep';
    if (s.soc != null && s.soc < 20) return 'tired';
    return 'idle';
  }
  _enter(m) {
    const b = this._bip, prev = this._cur;
    if (this._sheltered && m !== 'shelter') {
      this._rising = true; this._lock = Date.now() + 60000; this._cur = 'rising';
      this.$('hatch').classList.add('open'); this.$('shl').classList.remove('on'); return;
    }
    this._cur = m; b.stop(); this._inBed(false); this._goingBed = false; b.setProp(''); this._walkScene = 0;
    if (m === 'shelter') {
      b.setState('alert'); this._say(L.alarm, 3000);
      if (this._home) b.goTo(this._spotX('hatch'), () => { if (this._cur !== 'shelter') return; this.$('hatch').classList.add('open'); this._sinking = true; }, 120);
    } else if (m === 'sleep') {
      if (this._home) {
        this._goingBed = true; b.setState('idle');
        b.goTo(this._spotX('bed'), () => { this._goingBed = false; if (this._cur !== 'sleep') return; b.dir = 1; b.setState('sleep'); this._inBed(true); this._say(L.night, 2200); }, 55);
      } else b.setState('sleep');
    } else if (m === 'torch') { b.setState('torch'); b.pause = 0.5; if (prev) this._say(L.on); }
    else if (m === 'warn') { b.setState('warn'); b.setProp('sign'); b.pause = 0; this._warnSay = 0; }
    else if (m === 'tired') { b.setState('tired'); this._say(L.tired); }
    else {
      b.setState('idle');
      if (prev === 'sleep') { const tk = this._event(3400); b.setState('stretch'); this._say(L.morning, 3000); this._tmE(tk, () => { b.setState('idle'); this._end(); }, 3200); }
    }
    this._status();
  }
  _event(ms) { this._lock = Date.now() + ms; this._cur = 'event'; this._inBed(false); this._goingBed = false; this._walkScene = 0; return (this._ev = (this._ev || 0) + 1); }
  _tmE(tok, fn, ms) { this._tm(() => { if (this._ev === tok) fn(); }, ms); }
  _end() { this._ev = (this._ev || 0) + 1; const b = this._bip; if (b) b.setProp(''); this._walkScene = 0; this._lock = 0; this._cur = null; }
  _trigger(ev) {
    const b = this._bip; if (!b || this._cur === 'shelter' || this._cur === 'rising' || this._sheltered) return; const now = Date.now();
    if (ev === 'shock') {
      if (this._shockCd > now) return; this._shockCd = now + 60000; const tk = this._event(9000); b.stop(); b.setProp(''); b.setState('idle');
      const act = () => {
        if (this._ev !== tk) return;
        b.setState('shock'); this._say(L.shock, 2000); const p = this.$('panel'); if (this._home) p.classList.add('zap');
        this._tmE(tk, () => { p.classList.remove('zap'); b.setState('dizzy'); b.flash('dizzy', 1400); this._say(L.dizzy, 2800); }, 2000);
        this._tm(() => p.classList.remove('zap'), 2100);
        this._tmE(tk, () => { b.flash('happy', 1500); b.setState('idle'); this._end(); }, 5000);
      };
      this._home ? b.goTo(this._spotX('panel'), act, 100) : act();
    } else if (ev === 'dance' || ev === 'gridback') {
      const tk = this._event(8000); b.stop(); b.setProp(''); b.setState('idle');
      const act = () => { if (this._ev !== tk) return; b.setState('dance'); this._say(ev === 'dance' ? L.dance : L.off, 2600); this._tmE(tk, () => { b.setState('idle'); this._end(); }, ev === 'dance' ? 4500 : 2600); };
      this._home ? b.goTo(b.W / 2 - b.base / 2, act, 85) : act();
    }
  }
  _greet(name) {
    const b = this._bip; if (!b || this._lock > Date.now() || ['shelter', 'rising'].includes(this._cur) || this._sheltered) return;
    const tk = this._event(4200); b.stop(); b.setState('wave'); b.jump();
    this._say(`Привіт${name ? ', ' + name : ''}! З поверненням 👋`, 3500);
    this._tmE(tk, () => { b.setState('idle'); this._end(); }, 3800);
  }
  _runScene(name) {
    const b = this._bip, sc = SC[name]; if (!b || !sc) return;
    if (sc.spot && !this._home) return;
    const tk = this._event(sc.dur + 15000); this._cur = 'scene'; b.stop(); b.setProp(''); b.setState('idle');
    if (name === 'ball') return this._kick(tk);
    const go = () => {
      if (this._ev !== tk) return;
      if (sc.spot === 'plant') b.dir = 1;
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
      this._tmE(tk, () => { b.setState('idle'); this._end(); }, sc.dur);
    };
    sc.spot ? b.goTo(this._spotX(sc.spot), go, 60) : go();
  }
  _kick(tk) {
    const b = this._bip, bl = this._ball, W = b.W;
    if (bl.x < 0) bl.x = W * 0.72;
    const right = b.x + b.base / 2 < bl.x;
    b.goTo(right ? bl.x - b.base * 0.78 : bl.x - b.base * 0.1, () => {
      if (this._ev !== tk) return;
      b.dir = right ? 1 : -1; b.setState('kick'); b.lookAt(bl.x, 2000);
      this._tmE(tk, () => { bl.v = b.dir * (220 + Math.random() * 120); b.flash('happy', 1500); this._say(rnd(SC.ball.say), 2000); }, 170);
      this._tmE(tk, () => { b.setState('idle'); this._end(); }, 1500);
    }, 70);
  }
  _test(x) {
    const now = Date.now(), T = 30000;
    if (x === 'shock') { this._shockCd = 0; this._trigger('shock'); }
    if (x === 'dance') this._trigger('dance');
    if (x === 'out') { this._testOut = this._testOut > now ? 0 : now + T; this._testSleep = 0; this._end(); }
    if (x === 'sleep') { this._testSleep = now + 15000; this._testOut = 0; this._awake = 0; this._end(); }
    if (x === 'warn') { this._tWarn = this._tWarn > now ? 0 : now + T; this._end(); }
    if (x === 'alarm') { this._tAlarm = this._tAlarm > now ? 0 : now + T; if (!this._sheltered) this._end(); }
    if (x === 'wx') { this._tWxI = this._tWx > now ? (this._tWxI % 4) + 1 : 1; this._tWx = now + 45000; }
    if (x === 'guest') { this._lock = 0; this._greet('гостю'); }
    if (x === 'xmas') { this._tXmas = this._tXmas > now ? 0 : now + 60000; this._nyT = this._tXmas ? now + 12000 : 0; }
    if (x === 'scene') { this._end(); this._runScene(rnd(this._scenes())); }
    this._status();
  }
  _scenes() {
    const w = this._wx(), l = ['water', 'fix', 'drink', 'window', 'read', 'squat', 'sweep', 'ball', 'stretch', 'sit'];
    if (w.rain) l.push('umb', 'umb', 'window'); if (w.cold) l.push('shiver'); if (w.kind === 'snow') l.push('window');
    return this._home ? l : l.filter((n) => !SC[n].spot);
  }
  _tap() {
    const b = this._bip; if (!b || this._sheltered || this._rising) return;
    this._egg(7);
    if (b.state === 'sleep') { this._awake = Date.now() + 60000; this._testSleep = 0; this._end(); b.flash('wow', 1200); b.say(L.wake); return; }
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
    const b = this._bip; if (!b || b.state !== 'idle' || this._cur !== 'idle' || Math.abs(b.v) > 5) return;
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
    const w = this._wx(), opts = [...PHR];
    if (s.soc != null) opts.push(`Батарея ${Math.round(s.soc)}%. ${s.soc > 60 ? 'Живемо! 😎' : 'Економимо 🤏'}`);
    if (s.kw != null) opts.push(`Зараз будинок їсть ${s.kw.toFixed(1)} кВт`);
    if (s.pv != null && s.pv > 0.3) opts.push(`Сонце дає ${s.pv.toFixed(1)} кВт. Дякую, сонечко ☀️`);
    if (w.hot) opts.push('Спекотно… 🥵 Вентилятор, рятуй!');
    if (w.cold) opts.push('Холодно надворі ❄ Добре, що в мене шарф');
    if (w.rain) opts.push('Дощ стукає по даху… затишно 🌧');
    if (this._isXmas()) opts.push('Скоро Новий рік! 🎄', 'Хо-хо-хо! 🎅');
    const h = new Date().getHours(); if (h >= 6 && h < 10) opts.push('Доброго ранку! Кава? Олійка? ☕');
    b.flash(rnd(['happy', 'wink', 'normal']), 2000); b.say(rnd(opts));
  }
  _fireworks(dt) {
    this._fwT -= dt; if (this._fwT > 0) return; this._fwT = 0.5 + Math.random() * 0.6;
    const fw = this.$('fw'), i = document.createElement('i');
    i.style.left = (10 + Math.random() * 80) + '%'; i.style.top = (15 + Math.random() * 45) + '%';
    i.style.color = rnd(['#ffd84d', '#ff6b9d', '#5ff3ff', '#7dff9a', '#ff5a5a']); i.style.background = 'currentColor';
    fw.appendChild(i); setTimeout(() => i.remove(), 1300);
  }

  _drawDark() {
    const cv = this.$('dark'), room = this.$('room'); if (!cv || !room) return;
    const b = this._bip, want = this._home && b && b.state === 'torch' ? 1 : 0;
    this._da += (want - this._da) * 0.06;
    if (this._da < 0.01 && this._daClear) return;
    const w = room.clientWidth, h = room.clientHeight, dpr = window.devicePixelRatio || 1;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    const x = cv.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, w, h);
    this._daClear = this._da < 0.01; if (this._daClear) return;
    x.globalCompositeOperation = 'source-over'; x.fillStyle = `rgba(3,6,16,${0.9 * this._da})`; x.fillRect(0, 0, w, h);
    x.globalCompositeOperation = 'destination-out';
    const cx = b.x + b.base / 2, cy = h - b.floor - b.h * b.s * 0.5;
    let g = x.createRadialGradient(cx, cy, 6, cx, cy, 60); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g; x.beginPath(); x.arc(cx, cy, 60, 0, 7); x.fill();
    if (b.state === 'torch') {
      const [hx, hy] = b.hand(h), R = Math.max(160, w * 0.5), a = b.dir > 0 ? -0.3 : Math.PI + 0.3;
      g = x.createRadialGradient(hx, hy, 4, hx, hy, R); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.65, 'rgba(0,0,0,.9)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g; x.beginPath(); x.moveTo(hx, hy); x.arc(hx, hy, R, a - 0.42, a + 0.42); x.closePath(); x.fill();
      x.globalCompositeOperation = 'source-over';
      g = x.createRadialGradient(hx, hy, 4, hx, hy, R); g.addColorStop(0, `rgba(255,230,150,${0.16 * this._da})`); g.addColorStop(1, 'rgba(255,230,150,0)');
      x.fillStyle = g; x.beginPath(); x.moveTo(hx, hy); x.arc(hx, hy, R, a - 0.42, a + 0.42); x.closePath(); x.fill();
    }
    x.globalCompositeOperation = 'source-over';
  }

  _ballStep(dt) {
    const bl = this._ball, el = this.$('ball'), room = this.$('room'); if (!el || !room) return;
    const W = room.clientWidth; if (bl.x < 0) bl.x = W * 0.72;
    if (Math.abs(bl.v) > 1) {
      bl.x += bl.v * dt; bl.v *= Math.max(0, 1 - 1.3 * dt);
      if (bl.x < 2) { bl.x = 2; bl.v = -bl.v * 0.7; } if (bl.x > W - 16) { bl.x = W - 16; bl.v = -bl.v * 0.7; }
      bl.r += bl.v * dt / 7;
    }
    el.style.transform = `translateX(${bl.x.toFixed(1)}px) rotate(${bl.r.toFixed(2)}rad)`;
  }

  _loop = (t) => {
    if (!this._run) return;
    const dt = Math.min(0.05, (t - this._last) / 1000); this._last = t;
    const sc = this.$('scene'), paused = !this._vis && this._home;
    if (sc.classList.contains('paused') !== paused) sc.classList.toggle('paused', paused);
    const b = this._bip;
    if (b && !paused) {
      const now = Date.now();
      if (this._lock < now) { const m = this._mode(); if (m !== this._cur) this._enter(m); }
      /* укриття */
      if (this._sinking) { b.lift -= dt * 70; if (b.lift < -(b.h * b.s + 6)) { b.lift = -(b.h * b.s + 6); this._sinking = false; this._sheltered = true; this.$('hatch').classList.remove('open'); this.$('shl').classList.add('on'); this._status(); } }
      if (this._rising) { b.lift += dt * 70; if (b.lift >= 0) { b.lift = 0; this._rising = this._sheltered = false; this.$('hatch').classList.remove('open'); this._lock = 0; this._cur = null; b.flash('happy', 2500); this._say(L.clear, 3200); } }
      /* одяг, настрій, статус — раз на секунду */
      this._tick -= dt;
      if (this._tick <= 0) {
        this._tick = 1; const w = this._wx(), s = this._snap || {}, awake = b.state !== 'sleep';
        b.setWear('scarf', w.cold); b.setWear('sweat', w.hot && awake); b.setWear('xhat', this._isXmas());
        b.mood = s.pv != null && s.pv >= (this._cfg.cool_kw || 3) && !s.night ? 'cool' : 'normal';
        this._status();
        if (this._cur === 'warn' && this.S.talk) {
          this._warnSay -= 1;
          if (this._warnSay <= 0) { this._warnSay = 25; const m = this._tWarn > now ? 25 : s.outMin; b.say(`⚡ ${m != null ? 'Відключення через ' + Math.max(1, Math.round(m)) + ' хв!' : 'Скоро відключення!'} Заряджай телефони 📱`, 4000); }
        }
      }
      /* сценки */
      if (this._cur === 'idle' && this.S.scenes && this._lock < now) { this._sceneT -= dt; if (this._sceneT <= 0) { this._sceneT = 20 + Math.random() * 30; this._runScene(rnd(this._scenes())); } }
      const wsp = { torch: 38, tired: 25, warn: 95 }[b.state] || 52;
      const wander = (this._lock < now && !this._goingBed && ['idle', 'torch', 'tired', 'warn'].includes(b.state) && !this._sinking && !this._sheltered) || (this._walkScene > 0);
      b.update(dt, wander, this._walkScene || wsp);
      if (this._home) { this._drawDark(); this._ballStep(dt); }
      this._chatter(dt);
      if (this._isNY()) { this._fireworks(dt); if (this._cur === 'idle' && this._lock < now) { const tk = this._event(5000); b.setState('dance'); this._say(L.ny, 3000); this._tmE(tk, () => { b.setState('idle'); this._end(); }, 4500); } }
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
