/*!
 * Tehnik-live · Біп — анімований робот для Home Assistant
 * Автор: канал ТЕХНіКА · https://www.youtube.com/@TEXHiKA2024
 * Репозиторій: https://github.com/hrudkaav/Tehnik-live
 * Ліцензія: CC BY-NC-SA 4.0
 */
(() => {
const VERSION = '0.1.0';
const TAG = 'tehnik-live-card';
const LS = 'tehnik-live:settings';
const YT = 'https://www.youtube.com/@TEXHiKA2024';
const MONO = 'https://send.monobank.ua/jar/9TWGTUBwUd';
const DEF = { leg: 24, size: 100, tcol: 'cyan', talk: true, roam: false, sleep: true };
const T_COL = { cyan: '#5ff3ff', amber: '#ffb52e' };
const PRESETS = [['Коротун', 10, 92], ['Класика', 24, 100], ['Довгоногий', 40, 104]];

const PHR = [
  'Біп-буп. Все під контролем.', '01001000 01000001 🤖', 'Обробляю дані… дані смачні.',
  'Я не лінивий, я в режимі енергозбереження', 'Сканую дашборд… 98% красиво',
  'Потрібно більше кіловат!', 'Оновлення прошивки? Може, завтра.', 'Підписуйся на ТЕХНіКУ ⚡'
];
const L = {
  shock: 'П-П-ПЕРЕНАПРУГА!!!', dizzy: 'Самодіагностика… все ок… мабуть 😵',
  dance: '100%! Біп-біп-біп! 🎶', on: 'Мережа зникла. Вмикаю ліхтар 🔦',
  off: 'Світло дали! Ура! 💡', wake: 'Перезавантаження… 100%!',
  night: 'На добраніч 😴', morning: 'Доброго ранку! ☀️', tired: 'Батарея сідає… я теж 🥱'
};

const loadS = () => { try { return { ...DEF, ...JSON.parse(localStorage.getItem(LS) || '{}') }; } catch (e) { return { ...DEF }; } };
const saveS = (s) => { try { localStorage.setItem(LS, JSON.stringify(s)); } catch (e) {} };

/* ---------- Біп (SVG) ---------- */
function bipSVG(Lg, tc, uid) {
  const d = Lg - 24, Y = (n) => +(n - d).toFixed(1);
  return `<svg viewBox="0 ${-d} 100 ${140 + d}">
<defs><filter id="g${uid}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="1.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
<ellipse cx="50" cy="133" rx="24" ry="4" fill="#000" opacity=".3"/>
<g class="all">
 <g class="arm arm-b" style="transform-origin:31.5px ${Y(62)}px"><rect x="28" y="${Y(60)}" width="7" height="24" rx="3.5" fill="#6d7f95"/><path d="M27 ${Y(84)}h9v4l-2 4h-5l-2-4z" fill="#46556a"/></g>
 <g class="leg leg-b" style="transform-origin:44.5px ${Y(97)}px"><rect x="41" y="${120 - Lg}" width="7" height="${Lg + 1}" rx="3" fill="#6d7f95"/><rect x="36" y="119" width="15" height="9" rx="4.5" fill="#3d4a5c"/></g>
 <g class="leg leg-f" style="transform-origin:55.5px ${Y(97)}px"><rect x="52" y="${120 - Lg}" width="7" height="${Lg + 1}" rx="3" fill="#7d8ea3"/><rect x="49" y="119" width="15" height="9" rx="4.5" fill="#46556a"/></g>
 <g class="upper">
  <g class="torso">
   <rect x="45" y="${Y(48)}" width="10" height="9" fill="#6d7f95"/>
   <rect x="29" y="${Y(55)}" width="42" height="43" rx="10" fill="#a9b8c9"/>
   <rect x="29" y="${Y(55)}" width="42" height="8" rx="4" fill="#c3d0dd"/>
   <rect x="36" y="${Y(64)}" width="28" height="21" rx="4" fill="#1b2738"/>
   <path class="logoT" filter="url(#g${uid})" d="M45.5 ${Y(69.5)}h9v2.2h-3.4v8.3h-2.2v-8.3h-3.4z" fill="${tc}"/>
   <circle cx="41" cy="${Y(91)}" r="2" fill="#ff5a5a"/><circle cx="47" cy="${Y(91)}" r="2" fill="#ffc928"/><circle cx="53" cy="${Y(91)}" r="2" fill="#49d16b"/>
  </g>
  <g class="head" style="transform-origin:50px ${Y(50)}px">
   <line x1="50" y1="${Y(18)}" x2="50" y2="${Y(9)}" stroke="#6d7f95" stroke-width="2.5"/>
   <circle class="ant" cx="50" cy="${Y(7)}" r="4" fill="#ff5a5a"/>
   <rect x="23" y="${Y(27)}" width="6" height="13" rx="3" fill="#7d8ea3"/><rect x="71" y="${Y(27)}" width="6" height="13" rx="3" fill="#7d8ea3"/>
   <rect x="28" y="${Y(17)}" width="44" height="33" rx="11" fill="#c3d0dd"/>
   <rect x="33" y="${Y(22)}" width="34" height="23" rx="7" fill="#0f1a26"/>
   <g class="brows" stroke="#5ff3ff" stroke-width="1.4" stroke-linecap="round" opacity=".7"><path d="M39 ${Y(27)}h7M54 ${Y(27)}h7"/></g>
   <g class="eyes" style="transform-origin:50px ${Y(33)}px"><rect x="40" y="${Y(29)}" width="6" height="8" rx="3" fill="#5ff3ff"/><rect x="54" y="${Y(29)}" width="6" height="8" rx="3" fill="#5ff3ff"/></g>
   <g class="xeyes" stroke="#ff6b6b" stroke-width="1.8" stroke-linecap="round"><path d="M40 ${Y(30)}l6 6M46 ${Y(30)}l-6 6M54 ${Y(30)}l6 6M60 ${Y(30)}l-6 6"/></g>
   <path class="mouth-n" d="M45 ${Y(40)}q5 3 10 0" stroke="#5ff3ff" stroke-width="1.6" fill="none" stroke-linecap="round"/>
   <path class="mouth-o" d="M44 ${Y(41)}l2-2 2 2 2-2 2 2 2-2 2 2" stroke="#ff6b6b" stroke-width="1.5" fill="none"/>
   <g class="cap"><path d="M30 ${Y(20)}q18-22 40 0z" fill="#5b7bd5"/><path d="M62 ${Y(8)}q14 3 14 18" stroke="#5b7bd5" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="76" cy="${Y(28)}" r="4" fill="#fff"/></g>
  </g>
 </g>
 <g class="arm arm-f" style="transform-origin:68.5px ${Y(62)}px">
  <rect x="65" y="${Y(60)}" width="7" height="24" rx="3.5" fill="#7d8ea3"/>
  <g class="torch"><rect x="65.5" y="${Y(86)}" width="6" height="11" rx="1.5" fill="#3a3f4a"/><rect x="64" y="${Y(95)}" width="9" height="5" rx="1.5" fill="#9aa3b2"/><rect x="65" y="${Y(99.5)}" width="7" height="1.6" fill="#fff6b0"/></g>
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
.bubble{position:absolute;z-index:6;background:#fff;color:#111;border-radius:12px;padding:6px 10px;font-size:13px;line-height:1.3;max-width:200px;opacity:0;transform:translateY(6px);transition:opacity .2s,transform .2s;pointer-events:none;box-shadow:0 4px 14px rgba(0,0,0,.35);font-family:var(--paper-font-body1_-_font-family,system-ui,sans-serif)}
.bubble.show{opacity:1;transform:none}
.hair,.mouth-o,.soot,.sparks,.zzz,.notes,.torch,.cap,.xeyes,.smoke{display:none}
.eyes{animation:blink 4.2s infinite}
@keyframes blink{0%,93%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
.ant{animation:antblink 1.6s infinite}
@keyframes antblink{0%,60%{opacity:1}70%,90%{opacity:.3}}
.logoT{animation:pulseT 2.6s ease-in-out infinite}
@keyframes pulseT{0%,100%{opacity:.65}50%{opacity:1}}
.st-idle .upper{animation:breathe 2.4s ease-in-out infinite}
@keyframes breathe{50%{transform:translateY(1.2px)}}
.moving .leg-f,.moving .arm-b{animation:swing .5s ease-in-out infinite alternate}
.moving .leg-b,.moving .arm-f{animation:swing .5s ease-in-out infinite alternate-reverse}
.moving .upper{animation:bob .25s ease-in-out infinite alternate}
@keyframes swing{from{transform:rotate(-24deg)}to{transform:rotate(24deg)}}
@keyframes bob{to{transform:translateY(-2px)}}
.st-shock .all{animation:shake .07s infinite}
.st-shock svg{filter:drop-shadow(0 0 8px #ffe066)}
.st-shock .sparks,.st-shock .mouth-o,.st-shock .xeyes{display:inline}
.st-shock .eyes,.st-shock .mouth-n{display:none}
.st-shock .arm-f{transform:rotate(-155deg)}
.st-shock .arm-b{transform:rotate(155deg)}
.st-shock .sparks,.st-shock .logoT{animation:flick .1s infinite}
.st-shock .ant{animation:antblink .12s infinite}
@keyframes shake{0%{transform:translate(-2px,0)}50%{transform:translate(2px,-1px)}100%{transform:translate(-1px,1px)}}
@keyframes flick{50%{opacity:.25}}
.st-dizzy .smoke,.st-dizzy .xeyes{display:inline}
.st-dizzy .eyes{display:none}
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
.st-sleep .all{transform:translateY(var(--sit,22px))}
.st-sleep .leg-f,.st-sleep .leg-b{transform:rotate(-84deg)}
.st-sleep .head{transform:rotate(12deg)}
.st-sleep .eyes{animation:none;transform:scaleY(.12)}
.st-sleep .zzz,.st-sleep .cap{display:inline}
.st-sleep .ant{animation:none;opacity:.25}
.st-sleep .logoT{animation-duration:5s}
.st-sleep .zzz text{animation:rise 2s infinite}
.st-sleep .zzz text:nth-child(2){animation-delay:.7s}.st-sleep .zzz text:nth-child(3){animation-delay:1.4s}
.st-tired .head{transform:rotate(9deg) translateY(2px)}
.st-tired .eyes{animation:none;transform:scaleY(.45)}
.st-tired .upper{transform:translateY(2px)}
.st-tired .ant{animation:antblink 3s infinite}
.st-tired .logoT{animation-duration:5s;opacity:.5}
.st-torch .torch{display:inline}
.st-torch .arm-f,.st-torch.moving .arm-f{animation:none;transform:rotate(-105deg)}
.st-torch .brows{transform:translateY(-1.5px)}
.hop .all{animation:jump .35s ease-out}
@keyframes jump{50%{transform:translateY(-12px)}}
@media (prefers-reduced-motion:reduce){.buddy *{animation-duration:0s!important;animation-iteration-count:1!important}}
`;

/* ---------- логіка руху ---------- */
class Buddy {
  constructor(world, { base = 96, floor = 0 } = {}) {
    this.world = world; this.base = base; this.floor = floor; this.lift = 0;
    this.x = Math.max(4, (world.clientWidth || 300) / 2 - base / 2); this.dir = 1;
    this.target = null; this.cb = null; this.speed = 60; this.pause = 2; this.state = 'idle'; this.s = 1; this.h = base * 1.4;
    this.uid = Math.random().toString(36).slice(2, 8);
    this.el = document.createElement('div'); this.el.innerHTML = '<div class="flip"></div>'; this.flip = this.el.firstChild;
    this.bub = document.createElement('div'); this.bub.className = 'bubble';
    world.append(this.el, this.bub); this.setState('idle');
  }
  get W() { return this.world.clientWidth || 300; }
  shape(S) {
    this.Lg = S.leg; this.s = S.size / 100;
    this.flip.innerHTML = bipSVG(S.leg, T_COL[S.tcol] || T_COL.cyan, this.uid);
    this.h = this.base * (140 + S.leg - 24) / 100;
    this.el.style.width = this.base + 'px'; this.el.style.height = this.h + 'px';
    this.el.style.setProperty('--sit', (S.leg * 0.92) + 'px');
  }
  setState(s) { this.state = s; this.el.className = 'buddy st-' + s + (this.target !== null ? ' moving' : ''); }
  goTo(x, cb, speed) { this.target = Math.max(2, Math.min(this.W - this.base - 2, x)); this.cb = cb || null; this.speed = speed || 60; this.el.classList.add('moving'); }
  stop() { this.target = null; this.cb = null; this.el.classList.remove('moving'); }
  say(t, ms = 3000) { this.bub.textContent = t; this.bub.classList.add('show'); clearTimeout(this.bt); this.bt = setTimeout(() => this.bub.classList.remove('show'), ms); }
  hop() { this.el.classList.remove('hop'); void this.el.offsetWidth; this.el.classList.add('hop'); }
  update(dt, wander) {
    if (this.target !== null) {
      const d = this.target - this.x;
      if (Math.abs(d) < 2) { this.x = this.target; const cb = this.cb; this.stop(); cb && cb(); }
      else { this.dir = Math.sign(d); this.x += this.dir * Math.min(Math.abs(d), this.speed * dt); }
    } else if (wander) {
      this.pause -= dt;
      if (this.pause <= 0) {
        const slow = this.state === 'tired';
        this.pause = slow ? 5 + Math.random() * 5 : 2.5 + Math.random() * 4;
        this.goTo(Math.random() * (this.W - this.base), null, slow ? 25 : this.state === 'torch' ? 38 : 52);
      }
    }
    this.x = Math.max(2, Math.min(this.x, this.W - this.base - 2));
    this.el.style.transform = `translate(${this.x}px,${-(this.floor + this.lift)}px)`;
    this.flip.style.transform = `scale(${this.dir * this.s},${this.s})`;
    const bw = this.bub.offsetWidth || 120;
    this.bub.style.left = Math.max(4, Math.min(this.W - bw - 4, this.x + this.base / 2 - bw / 2)) + 'px';
    this.bub.style.bottom = (this.floor + this.lift + this.h * this.s + 6) + 'px';
  }
  hand(H) {
    const u = this.base * this.s / 100, d = this.Lg - 24, cx = this.x + this.base / 2;
    return [cx + this.dir * 52 * u, H - this.floor - this.lift - (140 - (53 - d)) * u];
  }
  destroy() { clearTimeout(this.bt); this.el.remove(); this.bub.remove(); }
}

/* ---------- стилі картки ---------- */
const CARD_CSS = `
:host{display:block}
ha-card{position:relative;overflow:hidden;padding:0}
.scene{position:relative;height:300px;overflow:hidden;user-select:none;-webkit-user-select:none}
.sky{position:absolute;inset:0;background:linear-gradient(#7cc4ff,#cfeaff);transition:background 1.5s}
.night .sky{background:linear-gradient(#0a1430,#1d2c52)}
.sun{position:absolute;right:64px;top:14px;width:34px;height:34px;border-radius:50%;background:#ffd84d;box-shadow:0 0 24px #ffd84d;transition:all 1.5s}
.night .sun{background:transparent;box-shadow:-8px 6px 0 0 #ffe9a8}
.stars{position:absolute;inset:0 0 50% 0;opacity:0;transition:opacity 1.5s;background-image:radial-gradient(1.5px 1.5px at 12% 20%,#fff 50%,transparent),radial-gradient(1.5px 1.5px at 30% 8%,#fff 50%,transparent),radial-gradient(1px 1px at 70% 30%,#fff 50%,transparent),radial-gradient(1.5px 1.5px at 85% 12%,#fff 50%,transparent),radial-gradient(1px 1px at 55% 18%,#fff 50%,transparent),radial-gradient(1px 1px at 6% 40%,#fff 50%,transparent)}
.night .stars{opacity:1}
.ground{position:absolute;left:0;right:0;bottom:0;height:24px;background:#5f9e4a;transition:background 1.5s}
.night .ground{background:#25402a}
.roof{position:absolute;left:3%;right:3%;top:30px;height:64px;width:94%}
.tsign{position:absolute;left:50%;top:58px;width:30px;height:30px;margin-left:-15px;border-radius:50%;border:2px solid var(--tl,#5ff3ff);background:#14202e;color:var(--tl,#5ff3ff);font:700 16px/26px sans-serif;text-align:center;padding:0;cursor:pointer;box-shadow:0 0 10px var(--tl,#5ff3ff);animation:pulse 2.6s ease-in-out infinite;-webkit-tap-highlight-color:transparent}
@keyframes pulse{50%{box-shadow:0 0 18px var(--tl,#5ff3ff);opacity:1}0%,100%{opacity:.75}}
.house{position:absolute;left:6%;right:6%;top:92px;bottom:22px;background:#8a5a3c;border-radius:2px;padding:6px 6px 0}
.room{position:relative;width:100%;height:100%;overflow:hidden;background:repeating-linear-gradient(90deg,#f6ead3 0 14px,#f1e2c6 14px 28px)}
.night .room{background:repeating-linear-gradient(90deg,#d9c9ab 0 14px,#d2c09f 14px 28px)}
.floorb{position:absolute;left:0;right:0;bottom:0;height:14px;background:repeating-linear-gradient(90deg,#a0703f 0 38px,#93653a 38px 40px);z-index:1}
.win{position:absolute;left:38%;top:12%;width:22%;max-width:90px;height:34%;border:4px solid #fff;border-radius:3px;box-shadow:0 0 0 2px #8a5a3c;background:linear-gradient(#7cc4ff,#cfeaff);transition:background 1.5s}
.win::after{content:"";position:absolute;left:50%;top:0;bottom:0;width:3px;margin-left:-1.5px;background:#fff}
.night .win{background:linear-gradient(#0a1430,#1d2c52)}
.lamp{position:absolute;left:68%;top:0;width:28px;margin-left:-14px;z-index:2}
.lamp i{display:block;width:2px;height:18px;margin:0 auto;background:#555}
.lamp b{display:block;width:28px;height:13px;border-radius:14px 14px 0 0;background:#3d4a5c}
.lamp s{position:absolute;left:4px;top:28px;width:20px;height:20px;border-radius:50%;background:radial-gradient(#fff6c8,rgba(255,220,120,0));opacity:0;transition:opacity .6s}
.night .lamp s{opacity:1;box-shadow:0 0 60px 30px rgba(255,220,120,.35)}
.out .lamp s{opacity:0;box-shadow:none}
.panel{position:absolute;right:5%;top:10%;width:40px;height:54px;border-radius:4px;background:#cfd6df;border:3px solid #8e99a8;z-index:1;transition:box-shadow .2s,background .2s}
.panel .pd{margin:5px 4px 0;height:14px;background:#0c2a1f;color:#7dff9a;font:700 8px/14px monospace;text-align:center;border-radius:2px;overflow:hidden;white-space:nowrap}
.panel .pl{width:6px;height:6px;border-radius:50%;background:#49d16b;margin:6px auto 0}
.out .panel .pl{background:#ff5a5a}
.panel.zap{background:#ffe066;box-shadow:0 0 28px 6px #ffd84d;animation:flick .1s infinite}
@keyframes flick{50%{opacity:.4}}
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
.btn{font:inherit;font-size:14px;min-height:40px;padding:6px 14px;border-radius:10px;border:1px solid var(--divider-color,#ccc);background:var(--card-background-color,#fff);color:var(--primary-text-color,#222);cursor:pointer}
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

class TehnikLiveCard extends HTMLElement {
  static getConfigForm() {
    return {
      schema: [
        { name: 'power_entity', selector: { entity: { domain: 'sensor' } } },
        { name: 'battery_entity', selector: { entity: { domain: 'sensor' } } },
        { name: 'grid_entity', selector: { entity: {} } },
        { name: 'shock_kw', selector: { number: { min: 0.5, max: 200, step: 0.5, mode: 'box', unit_of_measurement: 'кВт' } } },
        { name: 'grid_invert', selector: { boolean: {} } },
      ],
      computeLabel: (s) => ({
        power_entity: 'Потужність навантаження', battery_entity: 'Заряд батареї (SOC, %)',
        grid_entity: 'Наявність мережі', shock_kw: 'Поріг «удару струмом»', grid_invert: 'Інвертувати стан мережі'
      }[s.name]),
      computeHelper: (s) => ({
        grid_entity: 'binary_sensor (увімкнено = мережа є) або сенсор напруги мережі, В',
        shock_kw: 'Коли навантаження перевищить це значення, Біпа «вдарить струмом»'
      }[s.name]),
    };
  }
  static getStubConfig(hass) {
    const st = (hass && hass.states) || {}, ids = Object.keys(st);
    const one = (re, units) => {
      const m = ids.filter((i) => re.test(i) && units.includes(String(st[i].attributes.unit_of_measurement || '').toLowerCase()));
      return m.length === 1 ? m[0] : undefined;
    };
    const c = { shock_kw: 5 };
    const p = one(/^sensor\..*load.*power/, ['w', 'kw']); if (p) c.power_entity = p;
    const b = one(/^sensor\..*battery.*(soc|state_of_charge|capacity)/, ['%']); if (b) c.battery_entity = b;
    return c;
  }

  setConfig(c) { this._cfg = { shock_kw: 5, ...c }; this._snap = null; }
  set hass(h) { this._hass = h; if (this._built) this._readHass(); }
  getCardSize() { return 7; }
  getGridOptions() { return { columns: 12, min_columns: 6, rows: 'auto' }; }

  connectedCallback() {
    if (!this._built) this._build();
    this._run = true; this._last = performance.now();
    this._place();
    if (this._hass) this._readHass();
    cancelAnimationFrame(this._raf); this._raf = requestAnimationFrame(this._loop);
  }
  disconnectedCallback() {
    this._run = false; cancelAnimationFrame(this._raf); this._clearTm();
    if (this._bip) { this._bip.destroy(); this._bip = null; }
    this._killRoam();
  }

  $(id) { return this.shadowRoot.getElementById(id); }

  _build() {
    this._built = true; this.S = loadS();
    this._lock = 0; this._cur = null; this._awake = 0; this._testOut = 0; this._testSleep = 0; this._shockCd = 0;
    this._da = 0; this._tms = []; this._taps = []; this._chat = 60;
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>${BUDDY_CSS}${CARD_CSS}</style>
<ha-card>
 <div class="scene" id="scene">
  <div class="sky"><div class="stars"></div><div class="sun"></div></div>
  <div class="ground"></div>
  <svg class="roof" viewBox="0 0 100 60" preserveAspectRatio="none"><rect x="74" y="4" width="8" height="30" fill="#7a3a28"/><polygon points="0,60 50,0 100,60" fill="#b8492f"/><polygon points="13,60 50,14 87,60" fill="#5c3424"/></svg>
  <button class="tsign" id="tsign" aria-label="ТЕХНіКА">Т</button>
  <div class="house"><div class="room" id="room">
   <div class="win"></div>
   <div class="lamp"><i></i><b></b><s></s></div>
   <div class="panel" id="panel"><div class="pd" id="pkw">—</div><div class="pl"></div></div>
   <div class="bed" id="bed"><div class="hb"></div><div class="ft"></div><div class="mt"></div><div class="pw"></div></div>
   <div class="blanket" id="blanket"></div>
   <div class="floorb"></div>
   <canvas id="dark"></canvas>
   <div class="away" id="away"><div>Біп гуляє по дашборду 🚶</div><button class="btn" id="home">Покликати додому</button></div>
  </div></div>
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
   <label class="sw">Спить уночі<input type="checkbox" id="sleepo"></label>
   <label class="sw">Гуляє по всьому дашборду<input type="checkbox" id="roam"></label>
  </div>
  <div class="grp"><div class="gt">Перевірка реакцій</div>
   <div class="row" id="tests"><button class="btn" data-x="shock">⚡ Удар</button><button class="btn" data-x="out">🔦 Відключення</button><button class="btn" data-x="dance">🔋 Танець</button><button class="btn" data-x="sleep">😴 Сон</button></div>
   <div class="hint">Для перевірки та зйомки відео. Сенсори не змінюються, тест триває 15 секунд.</div>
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
    $('talk').onchange = (e) => this._set({ talk: e.target.checked }, true);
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
      if (['idle', 'torch', 'tired'].includes(b.state) && this._lock < Date.now()) {
        const r = this.$('room').getBoundingClientRect();
        b.pause = 5; b.goTo(e.clientX - r.left - b.base / 2, null, 80);
      }
    });
  }

  _set(o, noShape) {
    this.S = { ...this.S, ...o }; saveS(this.S);
    if (!noShape && this._bip) { this._bip.shape(this.S); this._bip.setState(this._bip.state); this._fixBed(); }
    this._syncSheet();
  }
  _syncSheet() {
    const $ = (i) => this.$(i), S = this.S;
    $('leg').value = S.leg; $('legv').textContent = S.leg; $('size').value = S.size; $('sizev').textContent = S.size + '%';
    $('talk').checked = S.talk; $('sleepo').checked = S.sleep; $('roam').checked = S.roam;
    this.shadowRoot.querySelectorAll('[data-t]').forEach((b) => b.classList.toggle('on', b.dataset.t === S.tcol));
    this.$('scene').style.setProperty('--tl', T_COL[S.tcol] || T_COL.cyan);
  }

  /* де живе Біп: у будиночку чи на всьому дашборді */
  _place() {
    if (this._bip) { this._bip.destroy(); this._bip = null; }
    this._killRoam(); this._clearTm(); this._lock = 0; this._cur = null; this._inBed(false);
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
    const bed = this.$('bed'), bl = this.$('blanket'), b = this._bip; if (!bed || !b) return;
    bl.style.left = (bed.offsetLeft + bed.offsetWidth * 0.32) + 'px';
    bl.style.width = (bed.offsetWidth * 0.62) + 'px';
  }
  _inBed(on) {
    const b = this._bip; this._bed = on && this._home;
    if (b) b.lift = this._bed ? 14 : 0;
    const bl = this.$('blanket'); if (bl) bl.classList.toggle('on', !!this._bed);
  }
  _bedX() { const bed = this.$('bed'); return bed.offsetLeft + bed.offsetWidth * 0.42 - this._bip.base / 2; }
  _panelX() { const p = this.$('panel'); return p.offsetLeft + p.offsetWidth / 2 - this._bip.base / 2; }

  _tm(fn, ms) { this._tms.push(setTimeout(fn, ms)); }
  _clearTm() { (this._tms || []).forEach(clearTimeout); this._tms = []; }
  _say(t, ms) { if (this._bip && this.S.talk) this._bip.say(t, ms); }

  /* ---------- дані з HA ---------- */
  _gridOn() {
    const c = this._cfg, h = this._hass; if (!c.grid_entity || !h) return true;
    const st = h.states[c.grid_entity]; if (!st) return true;
    const v = String(st.state).toLowerCase(); if (v === 'unavailable' || v === 'unknown') return true;
    let on; const n = parseFloat(v);
    if (!isNaN(n)) { const u = String(st.attributes.unit_of_measurement || '').toLowerCase(); on = u === 'v' ? n > 100 : n > 0; }
    else on = !['off', 'false', 'disconnected', 'off-grid', 'offline', 'no', 'відключено', 'немає'].includes(v);
    return c.grid_invert ? !on : on;
  }
  _readHass() {
    const h = this._hass, c = this._cfg; if (!h || !c) return;
    const num = (e) => { const s = e && h.states[e]; if (!s) return null; const v = parseFloat(s.state); return isNaN(v) ? null : v; };
    let kw = num(c.power_entity);
    if (kw != null) { const u = String(h.states[c.power_entity].attributes.unit_of_measurement || '').toLowerCase(); if (u === 'w') kw /= 1000; else if (u === 'mw') kw *= 1000; kw = Math.abs(kw); }
    const soc = num(c.battery_entity), grid = this._gridOn();
    const sun = h.states[c.sun_entity || 'sun.sun'];
    const hr = new Date().getHours();
    const night = sun ? sun.state === 'below_horizon' : (hr >= 22 || hr < 7);
    const p = this._snap; this._snap = { kw, soc, grid, night };
    if (p && this._bip) {
      if (kw != null && p.kw != null && kw >= c.shock_kw && p.kw < c.shock_kw) this._trigger('shock');
      if (soc != null && p.soc != null && soc >= 100 && p.soc < 100) this._trigger('dance');
      if (p.grid && !grid) this._cur = null;
      if (!p.grid && grid) this._trigger('gridback');
    }
    this._status();
  }
  _status() {
    const s = this._snap || {}, c = this._cfg || {}, el = this.$('status'); if (!el) return;
    const parts = [];
    if (s.kw != null) parts.push(`⚡ ${s.kw.toFixed(1)} кВт`);
    if (s.soc != null) parts.push(`🔋 ${Math.round(s.soc)}%`);
    if (c.grid_entity) parts.push(s.grid === false ? '🔴 Мережі немає' : '🟢 Мережа є');
    const moods = { idle: 'гуляє вдома', torch: 'світить ліхтариком', sleep: 'спить', tired: 'втомився', event: 'зайнятий' };
    const mood = !this._home ? 'гуляє по дашборду' : (moods[this._cur] || 'вдома');
    el.innerHTML = (parts.length ? parts.map((p) => `<span>${p}</span>`).join('') : '<span>Обери сенсори в редакторі картки</span>') + `<span class="mood">Біп ${mood}</span>`;
    const pk = this.$('pkw'); if (pk) pk.textContent = s.kw != null ? s.kw.toFixed(1) + 'kW' : 'Т';
    const sc = this.$('scene'), out = s.grid === false || this._testOut > Date.now();
    sc.classList.toggle('night', !!s.night || this._testSleep > Date.now()); sc.classList.toggle('out', out);
  }

  /* ---------- поведінка ---------- */
  _mode() {
    const now = Date.now(), s = this._snap || {};
    if (s.grid === false || this._testOut > now) return 'torch';
    if (this._testSleep > now || (this.S.sleep && s.night && this._awake < now)) return 'sleep';
    if (s.soc != null && s.soc < 20) return 'tired';
    return 'idle';
  }
  _enter(m) {
    const b = this._bip, prev = this._cur; this._cur = m; b.stop(); this._inBed(false); this._goingBed = false;
    if (m === 'sleep') {
      if (this._home) {
        this._goingBed = true; b.setState('idle');
        b.goTo(this._bedX(), () => { this._goingBed = false; if (this._cur !== 'sleep') return; b.dir = 1; b.setState('sleep'); this._inBed(true); this._say(L.night, 2200); }, 55);
      } else b.setState('sleep');
    } else if (m === 'torch') { b.setState('torch'); b.pause = 0.5; if (prev) this._say(L.on); }
    else if (m === 'tired') { b.setState('tired'); this._say(L.tired); }
    else { b.setState('idle'); if (prev === 'sleep') this._say(L.morning); }
    this._status();
  }
  _event(ms) { this._lock = Date.now() + ms; this._cur = 'event'; this._inBed(false); this._goingBed = false; }
  _end() { this._lock = 0; this._cur = null; }
  _trigger(ev) {
    const b = this._bip; if (!b) return; const now = Date.now();
    if (ev === 'shock') {
      if (this._shockCd > now) return; this._shockCd = now + 60000; this._event(9000); b.stop(); b.setState('idle');
      const act = () => {
        b.setState('shock'); this._say(L.shock, 2000); const p = this.$('panel'); if (this._home) p.classList.add('zap');
        this._tm(() => { p.classList.remove('zap'); b.setState('dizzy'); this._say(L.dizzy, 2600); }, 2000);
        this._tm(() => this._end(), 4800);
      };
      this._home ? b.goTo(this._panelX(), act, 100) : act();
    } else if (ev === 'dance' || ev === 'gridback') {
      this._event(8000); b.stop(); b.setState('idle');
      const act = () => { b.setState('dance'); this._say(ev === 'dance' ? L.dance : L.off, 2600); this._tm(() => this._end(), ev === 'dance' ? 4500 : 2600); };
      this._home ? b.goTo(b.W / 2 - b.base / 2, act, 85) : act();
    }
  }
  _test(x) {
    const now = Date.now();
    if (x === 'shock') { this._shockCd = 0; this._trigger('shock'); }
    if (x === 'dance') this._trigger('dance');
    if (x === 'out') { this._testOut = this._testOut > now ? 0 : now + 15000; this._testSleep = 0; this._end(); }
    if (x === 'sleep') { this._testSleep = now + 15000; this._testOut = 0; this._awake = 0; this._end(); }
    this._status();
  }
  _tap() {
    const b = this._bip; if (!b) return;
    if (b.state === 'sleep') { this._awake = Date.now() + 60000; this._testSleep = 0; this._end(); b.say(L.wake); return; }
    b.say(PHR[Math.floor(Math.random() * PHR.length)]); b.hop(); this._egg(7);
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
    const b = this._bip; if (!b || !this.S.talk || b.state !== 'idle' || b.target !== null) return;
    this._chat -= dt; if (this._chat > 0) return; this._chat = 45 + Math.random() * 60;
    const s = this._snap || {}, opts = [...PHR];
    if (s.soc != null) opts.push(`Батарея ${Math.round(s.soc)}%. ${s.soc > 60 ? 'Живемо! 😎' : 'Економимо 🤏'}`);
    if (s.kw != null) opts.push(`Зараз будинок їсть ${s.kw.toFixed(1)} кВт`);
    b.say(opts[Math.floor(Math.random() * opts.length)]);
  }

  _drawDark() {
    const cv = this.$('dark'), room = this.$('room'); if (!cv || !room) return;
    const want = this._home && this._bip && this._bip.state === 'torch' ? 1 : 0;
    this._da += (want - this._da) * 0.06;
    const w = room.clientWidth, h = room.clientHeight, dpr = window.devicePixelRatio || 1;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    const x = cv.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, w, h);
    if (this._da < 0.01) return;
    const b = this._bip;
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

  _loop = (t) => {
    if (!this._run) return;
    const dt = Math.min(0.05, (t - this._last) / 1000); this._last = t;
    const b = this._bip;
    if (b) {
      const now = Date.now();
      if (this._lock < now) { const m = this._mode(); if (m !== this._cur) this._enter(m); }
      const wander = this._lock < now && !this._goingBed && ['idle', 'torch', 'tired'].includes(b.state);
      b.update(dt, wander);
      if (this._home) this._drawDark();
      this._chatter(dt);
      if ((this._testOut && this._testOut < now) || (this._testSleep && this._testSleep < now)) { this._testOut = 0; this._testSleep = 0; this._status(); }
    }
    this._raf = requestAnimationFrame(this._loop);
  };
}

if (!customElements.get(TAG)) customElements.define(TAG, TehnikLiveCard);
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === TAG)) {
  window.customCards.push({
    type: TAG, name: 'Tehnik-live · Біп',
    description: 'Анімований робот Біп у своєму будиночку: реагує на Deye, батарею та відключення світла. Від каналу ТЕХНіКА.',
    preview: true, documentationURL: 'https://github.com/hrudkaav/Tehnik-live'
  });
}
console.info(`%c TEHNIK-LIVE %c Біп v${VERSION} `, 'background:#5ff3ff;color:#0f1a26;font-weight:700', 'background:#0f1a26;color:#5ff3ff');
})();
