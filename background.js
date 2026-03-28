(() => {
  const bg = document.getElementById('bg');

  // ── 1. Nuvens derivando (bem lentas) ────────────────────
  const cloud = (w, h) =>
    `<svg viewBox="0 0 ${w} ${h}" fill="white" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="${w*.5}"  cy="${h*.82}" rx="${w*.42}" ry="${h*.22}"/>
      <ellipse cx="${w*.3}"  cy="${h*.62}" rx="${w*.22}" ry="${h*.28}"/>
      <ellipse cx="${w*.58}" cy="${h*.52}" rx="${w*.27}" ry="${h*.32}"/>
      <ellipse cx="${w*.76}" cy="${h*.66}" rx="${w*.18}" ry="${h*.22}"/>
    </svg>`;

  for (let i = 0; i < 4; i++) {
    const el  = document.createElement('div');
    el.className = 'cloud';
    const w   = Math.random() * 120 + 90;
    const h   = w * 0.5;
    const dur = Math.random() * 30 + 55; // 55–85s — bem devagar
    el.style.cssText = `top:${Math.random()*50+2}%; --co:${(Math.random()*.06+.04).toFixed(2)}; animation-duration:${dur}s; animation-delay:${-(Math.random()*dur)}s;`;
    el.innerHTML = cloud(w, h);
    bg.appendChild(el);
  }

  // ── 2. Ícones escolares subindo (apenas os relevantes) ──
  // lápis, livro, estrela, coração, chapéu de formatura, nota musical
  const ICONS = [
    { d:`<path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z"/><path d="M20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>` },
    { d:`<path d="M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5z"/>` },
    { d:`<path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>` },
    { d:`<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>` },
    { d:`<path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/>` },
    { d:`<path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z"/>` },
  ];

  const COLORS = ['#51c8fb','#2c6bfa','#5827d6','#a8d8ff','#ffffff'];

  for (let i = 0; i < 16; i++) { // menos itens: 16 em vez de 30
    const el  = document.createElement('div');
    el.className = 'school-item';
    const ic  = ICONS[i % ICONS.length];
    const sz  = Math.random() * 22 + 12;
    const dur = Math.random() * 18 + 32; // 32–50s — bem devagar
    const r0  = Math.round(Math.random() * 20 - 10);
    const r1  = Math.round(Math.random() * 20 - 10);
    el.style.cssText = `width:${sz}px;height:${sz}px;left:${Math.random()*94+3}%;color:${COLORS[i%COLORS.length]};--o:${(Math.random()*.13+.05).toFixed(2)};--r0:${r0}deg;--r1:${r1}deg;animation-duration:${dur}s;animation-delay:${-(Math.random()*dur)}s;`;
    el.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">${ic.d}</svg>`;
    bg.appendChild(el);
  }

  // ── 3. Estrelinhas cintilando (reduzidas) ───────────────
  for (let i = 0; i < 35; i++) {
    const el  = document.createElement('div');
    el.className = 'star';
    const sz  = Math.random() * 2 + 0.6;
    el.style.cssText = `width:${sz}px;height:${sz}px;left:${Math.random()*100}%;top:${Math.random()*100}%;animation-duration:${Math.random()*3+2}s;animation-delay:${-(Math.random()*3)}s;`;
    bg.appendChild(el);
  }
})();
