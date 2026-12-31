// 해마다 1월 1~3일과 설날 연휴에 켜지는 한복과 절. 날짜는 보는 사람의 휴대폰 시계를 따름
(() => {
  const now = new Date();
  const SEOL = ['2027-2-6', '2027-2-7', '2027-2-8'];           // 설날 연휴. 음력이라 해마다 더 적음
  const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].join('-');
  if (!(now.getMonth() === 0 && now.getDate() <= 3) && !SEOL.includes(today)) return;
  const $ = q => document.querySelector(q);
  const line = 'stroke="#fff" stroke-width="9" stroke-linejoin="round" paint-order="stroke"';
  // 옷 색: 저고리, 소매, 깃 · 고름, 치마 · 바지, 손
  const LOOK = {
    bear: ['#ffd45c', null, '#d8344a', '#2f5fc4', '#4f6bed'],
    frog: ['#f6f1e4', '#f6f1e4', '#2d3a5c', '#9fc3d8', '#17a589'],
    rabbit: ['#fff0b8', '#fff0b8', '#c8325f', '#e0476f', '#f0709b'],
    cat: ['#3f9d7c', '#3f9d7c', '#8d2436', '#c93a45', '#f58a2c'],
    penguin: ['#b52a3c', '#b52a3c', '#7d1828', '#b52a3c', '#7450c8'],
  };
  const SAEK = ['#e5475b', '#ffd45c', '#3f9d7c', '#fff', '#4f86d9'];                   // 색동
  const sleeve = 'M-52 92 Q-108 100 -124 146 Q-122 190 -72 190 Q-34 190 -6 176 V146 Q-34 150 -50 138 Z';
  let n = 0;
  const arm = (k, c, id) => c ? `<path d="${sleeve}" fill="${c}" ${line}/>`
    : `<clipPath id="${id}"><path d="${sleeve}"/></clipPath><path d="${sleeve}" fill="#fff" ${line}/><g clip-path="url(#${id})">${SAEK.map((s, i) => `<rect x="${-128 + i * 21}" y="80" width="22" height="120" fill="${s}"/>`).join('')}<rect x="-23" y="80" width="30" height="120" fill="#e5475b"/></g>`;
  const body = k => {
    const [top, sl, git, low, hand] = LOOK[k], id = 'ny' + n++;
    const a = arm(k, sl, id) + '<path d="M-20 147 L-5 144 V178 L-20 183 Z" fill="#fff"/>';
    const robe = k === 'penguin';
    return `<path d="M-60 140 Q-100 190 -114 258 Q0 278 114 258 Q100 190 60 140 Z" fill="${low}" ${line}/>`
      + (robe ? '' : `<path d="M-52 190 Q-66 224 -70 262 M-18 194 Q-22 230 -23 268 M18 194 Q22 230 23 268 M52 190 Q66 224 70 262" fill="none" stroke="#0002" stroke-width="5" stroke-linecap="round"/>`)
      + `<path d="M-62 88 Q0 70 62 88 L70 164 Q0 178 -70 164 Z" fill="${top}"/>`
      + `<path d="M34 82 L-2 122 M-36 82 L18 140" fill="none" stroke="${git}" stroke-width="19" stroke-linecap="round"/><path d="M30 80 L0 113 M-31 80 L10 124" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`
      + (robe ? `<rect x="-72" y="196" width="144" height="17" rx="5" fill="#2b2233"/><rect x="-22" y="194" width="44" height="21" rx="5" fill="#ffc933"/>` : '')
      + a + `<g transform="scale(-1 1)">${arm(k, sl, id + 'r')}<path d="M-20 147 L-5 144 V178 L-20 183 Z" fill="#fff"/></g>`
      + `<ellipse cy="162" rx="15" ry="13" fill="${hand}"/>`
      + (robe ? `<rect x="-23" y="112" width="46" height="34" rx="4" fill="#28407c"/><path d="M-13 134 Q-6 120 0 130 Q6 118 13 134" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`
        : `<path d="M20 136 Q34 168 26 238 L42 234 Q48 170 30 134 Z M16 138 Q18 176 4 222 L18 226 Q34 178 26 138 Z" fill="${git}"/><path d="M14 132 Q32 122 48 134 Q34 146 14 142 Z" fill="${git}"/>`);
  };
  const HAT = {
    // 호건
    bear: `<path d="M-72 -58 Q-70 -134 0 -136 Q70 -134 72 -58 Q0 -88 -72 -58 Z" fill="#253a78" ${line}/><path d="M-52 -116 L-46 -146 L-24 -130 Z M52 -116 L46 -146 L24 -130 Z" fill="#ffc933" ${line}/><path d="M-66 -64 Q0 -94 66 -64" fill="none" stroke="#e5475b" stroke-width="9" stroke-linecap="round"/><path d="M-40 -108 Q-26 -120 -12 -110 M40 -108 Q26 -120 12 -110" fill="none" stroke="#ffc933" stroke-width="6" stroke-linecap="round"/><circle cx="-25" cy="-99" r="7" fill="#fff"/><circle cx="25" cy="-99" r="7" fill="#fff"/><circle cx="-24" cy="-98" r="3.5" fill="#2b2233"/><circle cx="24" cy="-98" r="3.5" fill="#2b2233"/><path d="M-6 -96 H6 L0 -89 Z" fill="#e5475b"/>`,
    // 갓
    frog: `<path d="M-88 -98 Q-116 -20 -58 78 M88 -98 Q116 -20 58 78" fill="none" stroke="#2b2233" stroke-width="5" stroke-dasharray="1 11" stroke-linecap="round"/><ellipse cy="-108" rx="128" ry="15" fill="#2b2233" ${line}/><path d="M-39 -110 L-33 -176 Q0 -182 33 -176 L39 -110 Q0 -100 -39 -110 Z" fill="#2b2233" ${line}/><path d="M-24 -172 L-28 -106 M-8 -176 L-9 -103 M8 -176 L9 -103 M24 -172 L28 -106" stroke="#5a4f6b" stroke-width="2.5"/><path d="M-39 -112 Q0 -102 39 -112" fill="none" stroke="#5a4f6b" stroke-width="5"/>`,
    // 배씨댕기
    rabbit: `<path d="M-74 -56 Q0 -104 74 -56" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round"/><path d="M-74 -56 Q0 -104 74 -56" fill="none" stroke="#c8325f" stroke-width="10" stroke-linecap="round"/><g transform="translate(0 -80)"><circle r="21" fill="#ffc933" ${line}/>${[0, 72, 144, 216, 288].map(r => `<circle cy="-11" r="8" fill="#e5475b" transform="rotate(${r})"/>`).join('')}<circle r="6.5" fill="#3f9d7c"/></g>`,
    // 아얌
    cat: `<path d="M-74 -52 Q-72 -106 0 -110 Q72 -106 74 -52 Q0 -80 -74 -52 Z" fill="#8d2436" ${line}/><path d="M-76 -54 Q0 -84 76 -54" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round"/><path d="M-76 -54 Q0 -84 76 -54" fill="none" stroke="#4a3a35" stroke-width="13" stroke-linecap="round"/><circle cy="-108" r="9" fill="#ffc933" stroke="#fff" stroke-width="4"/><path d="M0 -100 V-62" stroke="#e5475b" stroke-width="6"/><path d="M-8 -66 H8 L11 -40 H-11 Z" fill="#e5475b"/>`,
    // 사모
    penguin: `<ellipse cx="-112" cy="-84" rx="42" ry="14" fill="#2b2233" ${line} transform="rotate(-8 -112 -84)"/><ellipse cx="112" cy="-84" rx="42" ry="14" fill="#2b2233" ${line} transform="rotate(8 112 -84)"/><path d="M-46 -96 Q-46 -152 0 -152 Q46 -152 46 -96 Z" fill="#3a3046" ${line}/><path d="M-82 -50 Q-84 -114 0 -114 Q84 -114 82 -50 Q0 -78 -82 -50 Z" fill="#2b2233" ${line}/>`,
  };
  // 숙였을 때 위에서 본 모자
  const TOP = {
    bear: `<circle r="70" fill="#253a78" ${line}/><circle r="62" fill="none" stroke="#e5475b" stroke-width="9"/><path d="M-50 -26 L-72 -58 L-26 -50 Z M50 -26 L72 -58 L26 -50 Z" fill="#ffc933" ${line}/><path d="M0 -56 V56 M-56 0 H56" stroke="#ffc933" stroke-width="5"/><circle r="12" fill="#ffc933"/>`,
    frog: `<circle r="122" fill="#2b2233" ${line}/><circle r="100" fill="none" stroke="#5a4f6b" stroke-width="2.5"/><circle r="78" fill="none" stroke="#5a4f6b" stroke-width="2.5"/><circle r="42" fill="#3a3046" stroke="#5a4f6b" stroke-width="5"/><path d="M-26 -10 H26 M-26 10 H26" stroke="#5a4f6b" stroke-width="3"/>`,
    rabbit: `<path d="M0 -66 V34" stroke="#d9507f" stroke-width="6" stroke-linecap="round"/><path d="M-94 -6 Q0 74 94 -6" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round"/><path d="M-94 -6 Q0 74 94 -6" fill="none" stroke="#c8325f" stroke-width="10" stroke-linecap="round"/><g transform="translate(0 36)"><circle r="21" fill="#ffc933" ${line}/>${[0, 72, 144, 216, 288].map(r => `<circle cy="-11" r="8" fill="#e5475b" transform="rotate(${r})"/>`).join('')}<circle r="6.5" fill="#3f9d7c"/></g>`,
    cat: `<ellipse rx="76" ry="64" fill="#8d2436" ${line}/><ellipse rx="70" ry="58" fill="none" stroke="#4a3a35" stroke-width="14"/><circle r="26" fill="#f58a2c"/><circle cy="-40" r="8" fill="#ffc933"/><path d="M0 34 V66" stroke="#e5475b" stroke-width="7"/><path d="M-9 64 H9 L12 88 H-12 Z" fill="#e5475b"/>`,
    penguin: `<ellipse cx="-112" cy="-14" rx="42" ry="12" fill="#2b2233" ${line}/><ellipse cx="112" cy="-14" rx="42" ry="12" fill="#2b2233" ${line}/><circle r="76" fill="#2b2233" ${line}/><ellipse cy="-26" rx="48" ry="34" fill="#4a3f5c"/>`,
  };
  const SAY = {
    bear: '새해 복 많이 받으시곰!',
    frog: '올해 첫 기록. 새해 복 많이 받으세요!',
    rabbit: '새해 복 많이… 뭐였더라? 아, 받으세요!',
    cat: '세배했으니까 세뱃돈 줘',
    penguin: '새해 복, 합격입니다. 많이 받으세요',
  };
  const el = html => { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = html; return g; };
  const back = k => `<path d="M-90 196 Q-108 66 -58 26 Q0 0 58 26 Q108 66 90 196 Z" fill="${LOOK[k][0]}" ${line}/><path d="M0 14 V80" stroke="#0002" stroke-width="5"/><path d="M-50 84 Q0 44 50 84" fill="none" stroke="${LOOK[k][2]}" stroke-width="17" stroke-linecap="round"/><path d="M-47 95 Q0 57 47 95" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`;
  // 얼굴은 머리 모양 안에서 턱 쪽으로 돌아 내려가고, 모자는 위에서 본 것으로 바뀜
  const nod = (head, k) => {
    const [edge, ...rest] = head.children, shapes = edge.children.length, id = 'nyh' + n++;
    const face = el(''), box = el(''), cut = document.createElementNS('http://www.w3.org/2000/svg', 'clipPath');
    cut.id = id; [...edge.children].forEach(e => cut.append(e.cloneNode()));
    rest.slice(shapes).forEach(e => face.append(e));
    face.setAttribute('class', 'face-in'); box.setAttribute('clip-path', `url(#${id})`); box.append(face);
    const front = el(HAT[k]), top = el(TOP[k]); front.setAttribute('class', 'hat-in'); top.setAttribute('class', 'hat-top');
    head.append(cut, box, front, top);
  };
  const put = (head, k, whole) => {
    if (!head) return;
    const at = head.localName === 'svg' && head.querySelector('.j') || head;
    if (!whole) at.append(el(HAT[k]));
    if (whole) { nod(head, k); const bk = el(back(k)); bk.setAttribute('class', 'back-in'); const b = el(body(k)); b.setAttribute('class', 'hanbok'); const low = el(''); low.setAttribute('transform', 'translate(0 16)'); low.append(b); head.before(low, bk); }
    const s = head.ownerSVGElement || head; s.style.overflow = 'visible';
  };
  const all = ['frog', 'rabbit', 'bear', 'cat', 'penguin'], kind = document.body.dataset.fun;
  document.body.classList.add('ny');
  document.head.insertAdjacentHTML('beforeend', `<style>
.ny .stage .d,.ny .stage :is(.hanbok,.face-in,.hat-in,.hat-top,.back-in){animation:5s infinite cubic-bezier(.45,0,.4,1)}
.ny .stage .d{transform-origin:0 0;animation-name:bow}.ny .stage .hanbok{transform-origin:0 262px;animation-name:bend}.ny .stage .face-in{animation-name:face}.ny .stage .hat-in{animation-name:hat}.ny .stage .hat-top,.ny .stage .back-in{opacity:0}.ny .stage .hat-top{animation-name:top}.ny .stage .back-in{animation-name:back}
@keyframes bow{0%,22%,86%,100%{transform:none}44%,64%{transform:translateY(152px) scale(.92,.82)}}
@keyframes bend{0%,22%,86%,100%{transform:none}44%,64%{transform:scale(1.05,.9)}}
@keyframes face{0%,22%,86%,100%{transform:none}42%,66%{transform:translateY(150px)}}
@keyframes hat{0%,22%,86%,100%{transform:none;opacity:1}33%,75%{transform:translateY(44px);opacity:1}37%,71%{transform:translateY(62px);opacity:0}}
@keyframes top{0%,30%,78%,100%{transform:translateY(-46px) scale(1,.45);opacity:0}36%,72%{transform:translateY(-22px) scale(1,.7);opacity:1}44%,64%{transform:none;opacity:1}}
@keyframes back{0%,29%,79%,100%{transform:translateY(70px) scale(.9,.6);opacity:0}34%,74%{transform:translateY(46px) scale(.95,.75);opacity:1}44%,64%{transform:none;opacity:1}}
.ny .fam{background:linear-gradient(#ffd9a0,#ffe9a8 55%)}.ny .fam .hint{font-size:21px;font-weight:800;opacity:1;color:#b3263a;margin-top:6px}
@media(prefers-reduced-motion:reduce){.ny .stage :is(.d,.hanbok,.face-in,.hat-in,.hat-top,.back-in){animation:none}}</style>`);
  const stage = $('.stage svg');
  if (stage) {
    stage.setAttribute('viewBox', '0 0 800 408');
    stage.prepend(el('<circle cx="400" cy="150" r="190" fill="#ff8a5c" opacity=".55"/><circle cx="400" cy="150" r="150" fill="#ff7350" opacity=".6"/>'));
    document.querySelectorAll('.stage .f').forEach(f => { put(f.querySelector('.d'), f.dataset.k, true); f.dataset.xmas = SAY[f.dataset.k]; });
    if ($('.hint')) $('.hint').textContent = '새해 복 많이 받으세요';
  }
  all.forEach(k => put(document.getElementById('f-' + k), k));
  document.querySelectorAll('.gang svg').forEach((s, i) => put(s, all[i]));
  put($('.big .face'), kind); put($('.soon .d'), kind); put($('.mind .j'), 'bear'); put($('.pet .j'), 'frog');
})();
