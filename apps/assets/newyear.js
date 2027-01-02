// 해마다 1월 1~3일과 설날 연휴에 켜지는 한복과 세배. 무릎을 꿇고 앉아 두 손을 바닥에 짚는 큰절. 날짜는 보는 사람의 휴대폰 시계를 따름
(() => {
  const now = new Date();
  const SEOL = ['2027-2-6', '2027-2-7', '2027-2-8'];           // 설날 연휴. 음력이라 해마다 더 적음
  const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].join('-');
  if (!(now.getMonth() === 0 && now.getDate() <= 3) && !SEOL.includes(today)) return;
  const $ = q => document.querySelector(q);
  const line = 'stroke="#fff" stroke-width="9" stroke-linejoin="round" paint-order="stroke"';
  // 옷 색: 저고리, 소매(없으면 색동), 깃 · 고름, 치마 · 바지, 손, 방석
  const LOOK = {
    bear: ['#ffd45c', null, '#d8344a', '#2f5fc4', '#4f6bed', '#d8344a'],
    frog: ['#f6f1e4', '#f6f1e4', '#2d3a5c', '#9fc3d8', '#17a589', '#4f86d9'],
    rabbit: ['#fff0b8', null, '#c8325f', '#e0476f', '#f0709b', '#3f9d7c'],
    cat: ['#3f9d7c', '#3f9d7c', '#8d2436', '#c93a45', '#f58a2c', '#e9a92f'],
    penguin: ['#cfe3f5', '#cfe3f5', '#28407c', '#f6f1e4', '#7450c8', '#8d6bd1'],
  };
  const SKIRT = ['rabbit', 'cat'];
  const SAEK = ['#e5475b', '#ffd45c', '#3f9d7c', '#fff', '#4f86d9'];                   // 색동
  let n = 0;
  // 오른팔 모양 하나를 그려 왼팔은 뒤집음. 색동은 소매 끝으로 갈수록 줄을 둠
  const arms = (k, path, cuff, hand, bars) => {
    const c = LOOK[k][1], one = () => {
      const id = 'ny' + n++;
      return (c ? `<path d="${path}" fill="${c}" ${line}/>` : `<clipPath id="${id}"><path d="${path}"/></clipPath><path d="${path}" fill="#fff" ${line}/><g clip-path="url(#${id})">${bars}</g>`)
        + `<path d="${cuff}" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>` + hand.replace('HAND', LOOK[k][4]);
    };
    return one() + `<g transform="scale(-1 1)">${one()}</g>`;
  };
  const rows = SAEK.concat(SAEK).map((s, i) => `<rect x="30" y="${84 + i * 12}" width="100" height="12.5" fill="${s}"/>`).join('');
  const cols = SAEK.concat(SAEK).map((s, i) => `<rect x="${140 - i * 12}" y="90" width="12.5" height="130" fill="${s}"/>`).join('');
  // 무릎 위에 얹은 손, 바닥에 짚은 손
  const rest = k => arms(k, 'M44 84 Q92 88 106 134 Q108 166 78 172 L54 166 Q66 146 50 122 Z', 'M58 167 L82 173', '<ellipse cx="62" cy="178" rx="17" ry="11" fill="HAND"/>', rows);
  const down = k => arms(k, 'M84 104 Q144 128 138 182 Q128 212 62 210 L58 184 Q90 182 92 160 Z', 'M60 187 L62 207', '<path d="M58 186 Q20 184 8 198 Q8 210 30 211 L60 208 Z" fill="HAND"/><path d="M20 199 H34" stroke="#0003" stroke-width="3" stroke-linecap="round"/>', cols);
  const lap = k => {
    const low = LOOK[k][3];
    return `<ellipse cy="200" rx="158" ry="20" fill="${LOOK[k][5]}" ${line}/><path d="M-146 203 Q0 232 146 203" fill="none" stroke="#fff8" stroke-width="4" stroke-dasharray="9 8"/>`
      + (SKIRT.includes(k) ? `<path d="M-58 130 Q-146 140 -148 186 Q-140 208 0 208 Q140 208 148 186 Q146 140 58 130 Z" fill="${low}" ${line}/><path d="M-62 150 Q-104 168 -112 200 M-28 156 Q-44 178 -46 206 M28 156 Q44 178 46 206 M62 150 Q104 168 112 200" fill="none" stroke="#0002" stroke-width="5" stroke-linecap="round"/>`
        : `<path d="M-54 140 Q-136 146 -136 184 Q-130 208 -66 207 Q-8 206 0 184 Q8 206 66 207 Q130 208 136 184 Q136 146 54 140 Z" fill="${low}" ${line}/><path d="M0 184 V160" stroke="#0002" stroke-width="5" stroke-linecap="round"/>`);
  };
  const top = k => {
    const [jeogori, , git] = LOOK[k];
    return `<path d="M-60 78 Q0 62 60 78 L74 156 Q0 172 -74 156 Z" fill="${jeogori}" ${line}/>`
      + `<path d="M34 74 L-2 114 M-36 74 L18 132" fill="none" stroke="${git}" stroke-width="18" stroke-linecap="round"/><path d="M30 72 L0 105 M-31 72 L10 116" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`
      + `<path d="M18 128 Q32 156 26 198 L41 196 Q46 158 28 126 Z M14 130 Q16 160 4 188 L18 192 Q32 166 24 130 Z" fill="${git}"/><path d="M12 124 Q30 114 46 126 Q32 138 12 134 Z" fill="${git}"/>`;
  };
  // 엎드렸을 때 머리 뒤로 보이는 등
  const back = k => `<path d="M-98 196 Q-132 26 -60 -10 Q0 -30 60 -10 Q132 26 98 196 Z" fill="${LOOK[k][0]}" ${line}/><path d="M0 -20 V60" stroke="#0002" stroke-width="5"/>`;
  const HAT = {
    // 호건
    bear: `<path d="M-72 -58 Q-70 -134 0 -136 Q70 -134 72 -58 Q0 -88 -72 -58 Z" fill="#253a78" ${line}/><path d="M-52 -116 L-46 -146 L-24 -130 Z M52 -116 L46 -146 L24 -130 Z" fill="#ffc933" ${line}/><path d="M-66 -64 Q0 -94 66 -64" fill="none" stroke="#e5475b" stroke-width="9" stroke-linecap="round"/><path d="M-40 -108 Q-26 -120 -12 -110 M40 -108 Q26 -120 12 -110" fill="none" stroke="#ffc933" stroke-width="6" stroke-linecap="round"/><circle cx="-25" cy="-99" r="7" fill="#fff"/><circle cx="25" cy="-99" r="7" fill="#fff"/><circle cx="-24" cy="-98" r="3.5" fill="#2b2233"/><circle cx="24" cy="-98" r="3.5" fill="#2b2233"/><path d="M-6 -96 H6 L0 -89 Z" fill="#e5475b"/>`,
    // 갓: 끈, 챙, 높은 부분을 나눠 기울 때 따로 움직임
    frog: `<path class="gat-tie" d="M-88 -98 Q-116 -20 -58 78 M88 -98 Q116 -20 58 78" fill="none" stroke="#2b2233" stroke-width="5" stroke-dasharray="1 11" stroke-linecap="round"/><ellipse class="gat-brim" cy="-108" rx="128" ry="15" fill="#2b2233" ${line}/><g class="gat-top"><path d="M-39 -110 L-33 -176 Q0 -182 33 -176 L39 -110 Q0 -100 -39 -110 Z" fill="#2b2233" ${line}/><path d="M-24 -172 L-28 -106 M-8 -176 L-9 -103 M8 -176 L9 -103 M24 -172 L28 -106" stroke="#5a4f6b" stroke-width="2.5"/><path d="M-39 -112 Q0 -102 39 -112" fill="none" stroke="#5a4f6b" stroke-width="5"/><ellipse class="gat-lid" cy="-176" rx="33" ry="12" fill="#5a4f6b"/></g>`,
    // 배씨댕기
    rabbit: `<path d="M-74 -56 Q0 -104 74 -56" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round"/><path d="M-74 -56 Q0 -104 74 -56" fill="none" stroke="#c8325f" stroke-width="10" stroke-linecap="round"/><g transform="translate(0 -80)"><circle r="21" fill="#ffc933" ${line}/>${[0, 72, 144, 216, 288].map(r => `<circle cy="-11" r="8" fill="#e5475b" transform="rotate(${r})"/>`).join('')}<circle r="6.5" fill="#3f9d7c"/></g>`,
    // 아얌
    cat: `<path d="M-74 -52 Q-72 -106 0 -110 Q72 -106 74 -52 Q0 -80 -74 -52 Z" fill="#8d2436" ${line}/><path d="M-76 -54 Q0 -84 76 -54" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round"/><path d="M-76 -54 Q0 -84 76 -54" fill="none" stroke="#4a3a35" stroke-width="13" stroke-linecap="round"/><circle cy="-108" r="9" fill="#ffc933" stroke="#fff" stroke-width="4"/><path d="M0 -100 V-62" stroke="#e5475b" stroke-width="6"/><path d="M-8 -66 H8 L11 -40 H-11 Z" fill="#e5475b"/>`,
    // 복건
    penguin: `<path d="M-92 -24 Q-116 30 -104 84 L-78 78 Q-88 30 -76 -18 Z M92 -24 Q116 30 104 84 L78 78 Q88 30 76 -18 Z" fill="#28335f" ${line}/><path d="M-96 -12 Q-104 -116 0 -126 Q104 -116 96 -12 Q84 -54 40 -66 Q0 -76 -40 -66 Q-84 -54 -96 -12 Z" fill="#28335f" ${line}/><path d="M-90 -28 Q-76 -60 -38 -71 Q0 -81 38 -71 Q76 -60 90 -28" fill="none" stroke="#ffc933" stroke-width="5" stroke-linecap="round"/><circle cy="-92" r="7" fill="#e5475b" stroke="#ffc933" stroke-width="4"/>`,
  };
  const SAY = {
    bear: '새해 복 많이 받으시곰!',
    frog: '올해 첫 기록. 새해 복 많이 받으세요!',
    rabbit: '새해 복 많이… 뭐였더라? 아, 받으세요!',
    cat: '세배했으니까 세뱃돈 줘',
    penguin: '새해 복, 합격입니다. 많이 받으세요',
  };
  const el = html => { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = html; return g; };
  // 얼굴은 머리 모양 안에서 턱 쪽으로 돌아 내려가고, 모자는 앞으로 기욺
  const nod = (head, k) => {
    const [edge, ...rest] = head.children, shapes = edge.children.length, id = 'nyh' + n++;
    const face = el(''), box = el(''), cut = document.createElementNS('http://www.w3.org/2000/svg', 'clipPath');
    cut.id = id; [...edge.children].forEach(e => cut.append(e.cloneNode()));
    rest.slice(shapes).forEach(e => face.append(e));
    face.setAttribute('class', 'face-in'); box.setAttribute('clip-path', `url(#${id})`); box.append(face);
    const hat = el(HAT[k]); hat.setAttribute('class', 'hat-in');
    head.append(cut, box, hat);
  };
  const put = (head, k, whole) => {
    if (!head) return;
    const at = head.localName === 'svg' && head.querySelector('.j') || head;
    if (!whole) at.append(el(HAT[k]));
    if (whole) {
      nod(head, k);
      const part = (html, name) => { const g = el(html); g.setAttribute('class', name); return g; };
      head.before(part(lap(k), 'lap'), part(back(k), 'back-in'), part(top(k), 'top-in'), part(rest(k), 'arm-rest'));
      head.after(part(down(k), 'arm-down'));
    }
    const s = head.ownerSVGElement || head; s.style.overflow = 'visible';
  };
  const all = ['frog', 'rabbit', 'bear', 'cat', 'penguin'], kind = document.body.dataset.fun;
  document.body.classList.add('ny');
  document.head.insertAdjacentHTML('beforeend', `<style>
.ny .stage :is(.d,.back-in,.top-in,.face-in,.hat-in,.gat-tie,.gat-brim,.gat-top,.gat-lid,.arm-rest,.arm-down){animation:6s var(--w,0s) infinite cubic-bezier(.45,0,.35,1)}
.ny .stage .d{transform-origin:0 0;animation-name:head}.ny .stage .back-in{transform-origin:0 196px;animation-name:back}.ny .stage .top-in{transform-origin:0 160px;animation-name:torso}.ny .stage .face-in{animation-name:face}.ny .stage .hat-in{animation-name:hat}.gat-lid{opacity:0}.ny .stage .gat-tie{animation-name:tie}.ny .stage .gat-brim{transform-origin:0 -108px;animation-name:brim}.ny .stage .gat-top{transform-origin:0 -108px;animation-name:gattop}.ny .stage .gat-lid{animation-name:lid}.ny .stage .arm-rest{animation-name:rest}.ny .stage .arm-down{opacity:0;animation-name:down}
@keyframes head{0%,16%,84%,100%{transform:none}24%{transform:translateY(8px)}42%,62%{transform:translateY(104px) scale(.95,.86)}}
@keyframes back{0%,18%,82%,100%{transform:scale(.55,.5)}42%,62%{transform:none}}
@keyframes torso{0%,18%,82%,100%{transform:none}42%,62%{transform:translateY(14px) scale(1,.8)}}
@keyframes face{0%,20%,80%,100%{transform:none}41%,63%{transform:translateY(172px)}}
@keyframes hat{0%,20%,80%,100%{transform:none}42%,62%{transform:translateY(34px) scale(1,.94)}}
@keyframes tie{0%,20%,80%,100%{opacity:1}30%,72%{opacity:0}}
@keyframes brim{0%,20%,80%,100%{transform:none}42%,62%{transform:translateY(8px) scale(1,2.3)}}
@keyframes gattop{0%,20%,80%,100%{transform:none}42%,62%{transform:translateY(6px) scale(1,.8)}}
@keyframes lid{0%,22%,78%,100%{opacity:0}34%,70%{opacity:1}}
@keyframes rest{0%,20%,80%,100%{transform:none;opacity:1}29%,73%{transform:translateY(16px);opacity:1}30%,72%{transform:translateY(20px);opacity:0}}
@keyframes down{0%,28%,74%,100%{transform:translateY(-20px);opacity:0}29%,73%{transform:translateY(-16px);opacity:1}38%,65%{transform:none;opacity:1}}
.ny .fam{background:linear-gradient(#ffe3b8,#ffefc9 60%)}.ny .fam .hint{font-size:21px;font-weight:800;opacity:1;color:#b3263a;margin-top:6px}
@media(prefers-reduced-motion:reduce){.ny .stage :is(.d,.back-in,.top-in,.face-in,.hat-in,.gat-tie,.gat-brim,.gat-top,.gat-lid,.arm-rest,.arm-down){animation:none}.ny .stage .back-in{transform:scale(.55,.5)}}</style>`);
  const stage = $('.stage svg');
  if (stage) {
    stage.setAttribute('viewBox', '0 0 800 364');
    // 매화 병풍과 돗자리
    const fan = [0, 1, 2, 3, 4, 5].map(i => `<g transform="translate(${76 + i * 108} 0) skewY(${i % 2 ? 3 : -3})"><rect y="${i % 2 ? 0 : 6}" width="108" height="262" fill="#8a3b34"/><rect x="8" y="${i % 2 ? 8 : 14}" width="92" height="246" fill="#fffaf0"/><path d="M${i % 2 ? 100 : 8} 120 Q54 96 ${i % 2 ? 30 : 78} 40 M54 86 Q${i % 2 ? 74 : 34} 66 ${i % 2 ? 76 : 30} 44" fill="none" stroke="#7a5a48" stroke-width="5" stroke-linecap="round"/>${[[30, 40], [78, 44], [54, 84], [40, 64], [70, 66]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#f2849e"/><circle cx="${x}" cy="${y}" r="2.5" fill="#ffd45c"/>`).join('')}</g>`).join('');
    stage.prepend(el(`${fan}<path d="M52 244 H748 L800 356 H0 Z" fill="#edcf8c"/><path d="M62 254 H738 L778 344 H22 Z" fill="none" stroke="#c8434f" stroke-width="5"/><path d="M110 276 H690 M90 300 H710 M66 324 H734" stroke="#dcb96d" stroke-width="3"/>`));
    document.querySelectorAll('.stage .f').forEach((f, i) => { f.style.setProperty('--w', [.16, .22, .08, .12, 0][i] + 's'); put(f.querySelector('.d'), f.dataset.k, true); f.dataset.xmas = SAY[f.dataset.k]; });
    if ($('.hint')) $('.hint').textContent = '새해 복 많이 받으세요';
  }
  all.forEach(k => put(document.getElementById('f-' + k), k));
  document.querySelectorAll('.gang svg').forEach((s, i) => put(s, all[i]));
  put($('.big .face'), kind); put($('.soon .d'), kind); put($('.mind .j'), 'bear'); put($('.pet .j'), 'frog');
})();
