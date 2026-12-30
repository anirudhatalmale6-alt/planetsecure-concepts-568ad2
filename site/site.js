/* Planet Secure modern site (concept) - shared header/footer + page behaviour */
(() => {
  const PS = window.PS;
  const M = '../media/';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const page = document.body.dataset.page || '';
  const svc = (id) => PS.services.find((s) => s.id === id);
  const link = (s, g) => `service.html?id=${s.id}${g ? `&for=${g}` : ''}`;

  /* ---------- header ---------- */
  const megaCol = (g) => PS.services.filter((s) => s.groups.includes(g)).map((s) => `<a href="${link(s, g)}"><i></i>${s.name}</a>`).join('');
  const header = `
  <header class="hdr" id="hdr">
    <a class="logo" href="index.html" aria-label="Planet Secure home"><img src="${M}logo.png" alt="Planet Secure"></a>
    <nav class="hnav" aria-label="Main">
      <div class="has"><button aria-expanded="false">Solutions</button>
        <div class="mega">
          <div><h5>For your home</h5>${megaCol('home')}</div>
          <div><h5>For your business</h5>${megaCol('business')}<a href="services.html" style="margin-top:8px;color:var(--green2)">All solutions →</a></div>
          <div class="promo" style="background-image:url(${M}tv.webp)"><b>Visit the showroom</b><span>Talk to Josh.ai, hear Sonos, feel Dolby surround.</span><a href="contact.html">Plan a visit →</a></div>
        </div>
      </div>
      <a href="about.html" class="${page === 'about' ? 'cur' : ''}">About</a>
      <a href="projects.html" class="${page === 'projects' ? 'cur' : ''}">Projects</a>
      <a href="limeguard.html" class="${page === 'limeguard' ? 'cur' : ''}">LimeGuard</a>
      <div class="has"><button aria-expanded="false">More</button>
        <div class="mega small">
          <div><h5>Learn more</h5><a href="about.html#process"><i></i>Our process</a><a href="about.html#team"><i></i>Team</a><a href="contact.html"><i></i>Showroom &amp; contact</a><a href="${PS.social.review}" target="_blank" rel="noopener"><i></i>Leave a review</a><a href="../scroll/index.html"><i></i>Scroll experience</a></div>
        </div>
      </div>
    </nav>
    <div class="hright">
      <a class="hphone" href="tel:${PS.tel}">${PS.phone}</a>
      <a class="btn" href="contact.html#form">Free Consultation</a>
      <button class="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span></button>
    </div>
  </header>
  <div class="mmenu" id="mmenu">
    <details><summary>For your home</summary>${megaCol('home')}</details>
    <details><summary>For your business</summary>${megaCol('business')}</details>
    <a href="services.html">All solutions</a>
    <a href="about.html">About</a>
    <a href="projects.html">Projects</a>
    <a href="limeguard.html">LimeGuard</a>
    <a href="contact.html">Showroom &amp; contact</a>
    <a href="tel:${PS.tel}">Call ${PS.phone}</a>
    <a class="btn" href="contact.html#form">Free Consultation</a>
  </div>`;
  document.body.insertAdjacentHTML('afterbegin', header);

  const hasEls = $$('.has');
  hasEls.forEach((h) => {
    const b = $('button', h);
    b.addEventListener('click', (e) => { e.stopPropagation(); const o = !h.classList.contains('open'); hasEls.forEach((x) => x.classList.remove('open')); h.classList.toggle('open', o); b.setAttribute('aria-expanded', String(o)); });
    if (matchMedia('(hover: hover)').matches) {
      h.addEventListener('mouseenter', () => { hasEls.forEach((x) => x.classList.remove('open')); h.classList.add('open'); });
      h.addEventListener('mouseleave', () => h.classList.remove('open'));
    }
  });
  document.addEventListener('click', () => hasEls.forEach((x) => x.classList.remove('open')));
  const burger = $('.burger'), mm = $('#mmenu');
  burger.addEventListener('click', () => { const o = !mm.classList.contains('open'); mm.classList.toggle('open', o); burger.classList.toggle('x', o); burger.setAttribute('aria-expanded', String(o)); document.body.style.overflow = o ? 'hidden' : ''; });

  /* ---------- footer ---------- */
  document.body.insertAdjacentHTML('beforeend', `
  <footer class="ftr">
    <div class="wrap">
      <div class="cta"><h2>Ready to design your system?</h2><div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn" href="contact.html#form">Free Consultation</a><a class="btn glass" href="tel:${PS.tel}">Call ${PS.phone}</a></div></div>
      <div class="cols">
        <div><span class="logo-chip"><img src="${M}logo.png" alt="Planet Secure"></span><p>Custom smart home and business technology across Florida's Emerald Coast.</p><div class="checks"><span>Family owned since 2009</span><span>Custom-designed</span><span>One local team</span></div></div>
        <div><h5>Showroom</h5><p>${PS.address.join('<br>')}</p><a href="tel:${PS.tel}">${PS.phone}</a><a href="mailto:${PS.email}">${PS.email}</a></div>
        <div><h5>Hours</h5><p>${PS.hours}</p><h5 style="margin-top:20px">Follow</h5><a href="${PS.social.instagram}" target="_blank" rel="noopener">Instagram</a><a href="${PS.social.facebook}" target="_blank" rel="noopener">Facebook</a><a href="${PS.social.linkedin}" target="_blank" rel="noopener">LinkedIn</a></div>
        <div><h5>Explore</h5><a href="services.html">Solutions</a><a href="about.html">About us</a><a href="projects.html">Projects</a><a href="limeguard.html">LimeGuard</a><a href="contact.html">Contact</a><a href="${PS.social.review}" target="_blank" rel="noopener">Leave a review</a></div>
      </div>
      <div class="bottom"><span>© 2009–2027 Planet Secure. All rights reserved.</span><span>Concept design preview</span></div>
    </div>
  </footer>
  <div class="concept">Concept preview</div>`);

  /* ---------- reveal + counters ---------- */
  const io = new IntersectionObserver((ents) => ents.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    const c = e.target.querySelector('[data-count]') || (e.target.dataset.count ? e.target : null);
    $$('[data-count]', e.target).forEach(count);
    io.unobserve(e.target);
  }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  function count(el) {
    if (el.dataset.done) return; el.dataset.done = 1;
    const end = +el.dataset.count, t0 = performance.now(), dur = 1400;
    const step = (t) => { const k = Math.min(1, (t - t0) / dur); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + (el.dataset.suffix || ''); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  const watch = () => $$('.rv:not(.in)').forEach((el) => io.observe(el));

  /* ---------- forms ---------- */
  document.addEventListener('submit', (e) => {
    const f = e.target.closest('form[data-demo]'); if (!f) return;
    e.preventDefault();
    f.outerHTML = `<div class="ok">Thank you! Your request was sent. A Planet Secure team member will reach out shortly.<br><small style="font-weight:500">(Demo form: on the live site this goes straight to ${PS.email}.)</small></div>`;
  });
  const formHTML = (pre = '') => `
    <form class="form" data-demo>
      <div class="row"><label>First name<input required autocomplete="given-name"></label><label>Last name<input required autocomplete="family-name"></label></div>
      <div class="row"><label>Email<input type="email" required autocomplete="email"></label><label>Mobile phone (optional)<input type="tel" autocomplete="tel"></label></div>
      <div class="row"><label>I'm interested in<select><option>Not sure yet, help me plan</option>${PS.services.map((s) => `<option ${s.id === pre ? 'selected' : ''}>${s.name}</option>`).join('')}<option ${pre === 'limeguard' ? 'selected' : ''}>LimeGuard jobsite security</option></select></label>
      <label>Property type<select><option>Home</option><option>Vacation home</option><option>Business</option><option>Community / HOA</option><option>Jobsite</option></select></label></div>
      <label>Message<textarea rows="4" placeholder="Tell us about your property and goals"></textarea></label>
      <p class="fine">Optional: I agree to receive service and marketing texts from Planet Secure. Message and data rates may apply. Reply STOP to opt out.</p>
      <button class="btn" type="submit">Request my free consultation</button>
    </form>`;
  $$('[data-form]').forEach((el) => { el.innerHTML = formHTML(el.dataset.form); });

  /* ---------- marquee ---------- */
  $$('[data-marquee]').forEach((el) => {
    const names = el.dataset.marquee === 'b' ? [...PS.clients['Communities & resorts'], ...PS.clients.Public, ...PS.clients['Restaurants & businesses'].slice(10)] : PS.clients['Restaurants & businesses'];
    el.innerHTML = [...names, ...names].map((n) => `<span>${n}</span>`).join('');
  });

  /* ---------- home ---------- */
  if (page === 'home') {
    const v = $('#heroVid');
    v.src = matchMedia('(max-width: 760px)').matches ? v.dataset.m : v.dataset.d;
    const pl = () => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
    pl(); document.addEventListener('touchstart', pl, { once: true, passive: true });

    // smart home demo
    const img = $('#demoImg'), shade = $('#demoShade'), badge = $('#demoBadge');
    const state = { lights: true, shades: false, music: false, gate: false };
    const scenesDef = {
      morning: { lights: true, shades: false, music: true, gate: false, label: 'Good morning ☀️' },
      evening: { lights: true, shades: true, music: true, gate: false, label: 'Evening glow 🌙' },
      movie: { lights: false, shades: true, music: false, gate: false, label: 'Movie time 🎬' },
      away: { lights: false, shades: true, music: false, gate: false, label: 'Away · armed 🔒' }
    };
    const render = () => {
      img.style.filter = state.lights ? 'brightness(1.05) saturate(1.1)' : 'brightness(.35) saturate(.7)';
      shade.style.height = state.shades ? '58%' : '0';
      $$('.tg').forEach((t) => $('.sw', t).classList.toggle('on', !!state[t.dataset.k]));
    };
    $$('.scenes button').forEach((b) => b.addEventListener('click', () => {
      const s = scenesDef[b.dataset.s]; Object.assign(state, s);
      $$('.scenes button').forEach((x) => x.classList.toggle('on', x === b));
      badge.textContent = s.label; render();
    }));
    $$('.tg').forEach((t) => t.addEventListener('click', () => {
      state[t.dataset.k] = !state[t.dataset.k];
      $$('.scenes button').forEach((x) => x.classList.remove('on'));
      badge.textContent = 'Custom scene ✨'; render();
    }));
    render();
  }

  /* ---------- services list ---------- */
  if (page === 'services') {
    const grid = $('#cards'); let f = new URLSearchParams(location.search).get('for') || 'all', q = '';
    const draw = () => {
      const list = PS.services.filter((s) => (f === 'all' || s.groups.includes(f)) && (s.name + s.blurb).toLowerCase().includes(q));
      grid.innerHTML = list.map((s) => `<a class="scard rv" href="${link(s, f === 'all' ? '' : f)}"><div class="im"><img src="${M}${s.img}.webp" alt="" loading="lazy"></div><div class="bd"><div class="tags">${s.groups.map((g) => `<span>${g === 'home' ? 'Home' : 'Business'}</span>`).join('')}</div><h3>${s.name}</h3><p>${s.blurb}</p><span class="more">Learn more →</span></div></a>`).join('') || '<p>No solutions match your search.</p>';
      watch();
    };
    $$('.filters button').forEach((b) => { b.classList.toggle('on', b.dataset.f === f); b.addEventListener('click', () => { f = b.dataset.f; $$('.filters button').forEach((x) => x.classList.toggle('on', x === b)); draw(); }); });
    $('.search').addEventListener('input', (e) => { q = e.target.value.toLowerCase().trim(); draw(); });
    draw();
  }

  /* ---------- service detail ---------- */
  if (page === 'service') {
    const qs = new URLSearchParams(location.search);
    const s = svc(qs.get('id')) || PS.services[0];
    const g = qs.get('for') && s.groups.includes(qs.get('for')) ? qs.get('for') : s.groups[0];
    document.title = `${s.name} | Planet Secure (Concept)`;
    $('#ph').style.backgroundImage = `url(${M}${s.img}.webp)`;
    $('#phTitle').textContent = s.name;
    $('#phTag').textContent = s.tag;
    $('#phCrumb').textContent = s.name;
    $('#phFor').innerHTML = s.groups.length > 1 ? `<div class="switch">${s.groups.map((x) => `<a href="${link(s, x)}" class="${x === g ? 'on' : ''}">${x === 'home' ? 'For homes' : 'For businesses'}</a>`).join('')}</div>` : '';
    $('#dBlurb').textContent = s.blurb;
    $('#dFig').innerHTML = `<img src="${M}${s.img}.webp" alt="${s.name}">`;
    $('#dLists').innerHTML = s.lists.map(([h, items]) => `<div class="box rv"><h4>${h}</h4><ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul></div>`).join('');
    $('#dForm').dataset.form = s.id; $('#dForm').innerHTML = formHTML(s.id);
    $('#related').innerHTML = PS.services.filter((x) => x.id !== s.id && x.groups.includes(g)).slice(0, 3).map((x) => `<a class="scard rv" href="${link(x, g)}"><div class="im"><img src="${M}${x.img}.webp" alt="" loading="lazy"></div><div class="bd"><h3>${x.name}</h3><p>${x.tag}</p><span class="more">Learn more →</span></div></a>`).join('');
  }

  /* ---------- projects ---------- */
  if (page === 'projects') {
    $('#clientGroups').innerHTML = Object.entries(PS.clients).map(([h, n]) => `<div class="box rv" style="background:#fff;border:1px solid var(--line);border-radius:22px;padding:26px;margin-bottom:16px"><h3 style="font-size:1.3rem;margin-bottom:14px">${h} <small style="color:#8195b6;font-size:.9rem">· ${n.length}</small></h3><div class="tags">${n.map((x) => `<span style="font-size:.9rem;padding:8px 12px">${x}</span>`).join('')}</div></div>`).join('');
  }

  watch();
  addEventListener('scroll', () => { $('#hdr').style.top = scrollY > 30 ? '8px' : '12px'; }, { passive: true });
})();
