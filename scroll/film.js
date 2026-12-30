/* Planet Secure scroll film (concept) */
(() => {
  const PS = window.PS;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const sm = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const M = '../media/';

  /* ---------- timeline ---------- */
  const SCENES = [
    ['hero', -1, .075, 'Welcome'],
    ['intro', .065, .16, 'Our approach'],
    ['surveillance', .15, .255, 'Surveillance'],
    ['access', .245, .35, 'Access & gates'],
    ['lighting', .34, .445, 'Smart lighting'],
    ['shades', .435, .54, 'Shades'],
    ['josh', .53, .635, 'Josh.ai & AV'],
    ['wifi', .625, .72, 'WiFi & fiber'],
    ['ev', .71, .80, 'EV chargers'],
    ['outdoor', .79, .88, 'Outdoor living'],
    ['proof', .87, .95, 'Our projects'],
    ['finale', .94, 1.2, 'Free consultation']
  ].map(([id, a, b, label]) => ({ id, a, b, label, el: $(`[data-scene="${id}"]`) }));
  const F = .02;
  const film = $('#film');
  const sceneMid = (s) => s.id === 'hero' ? 0 : s.id === 'finale' ? 0.985 : s.a + (s.b - s.a) * 0.5;

  /* ---------- hero video ---------- */
  const vid = $('#heroVid');
  vid.src = matchMedia('(max-width: 760px)').matches ? vid.dataset.m : vid.dataset.d;
  const tryPlay = () => { const p = vid.play(); if (p && p.catch) p.catch(() => {}); };
  tryPlay();
  document.addEventListener('touchstart', tryPlay, { once: true, passive: true });

  /* ---------- rail ---------- */
  const rail = $('#rail');
  SCENES.forEach((s) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', s.label);
    b.innerHTML = `<span>${s.label}</span>`;
    b.addEventListener('click', () => goTo(s.id));
    rail.appendChild(b);
    s.dot = b;
  });

  function goTo(id) {
    const s = SCENES.find((x) => x.id === id);
    if (!s) return;
    const max = film.offsetHeight - innerHeight;
    const y = film.offsetTop + sceneMid(s) * max;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }

  /* ---------- marquee ---------- */
  const names = Object.values(PS.clients).flat();
  const track = $('.mq-track');
  track.innerHTML = [...names, ...names].map((n) => `<span>${n}</span>`).join('');

  /* ---------- scene widgets ---------- */
  const el = {
    bp: $$('.bp path'), pins: $$('.pins g'),
    track: $('.track'), alert: $('.phone-alert'), camTime: $('#camTime'),
    ring: $('.r-fg'), gateState: $('#gateState'), gateIcon: $('#gateIcon'),
    lightBg: $('#lightBg'), dimVal: $('#dimVal'), dimFill: $('#dimFill'), dimKnob: $('#dimKnob'),
    fabric: $('#fabric'), you: $('#voiceYou'), josh: $('#voiceJosh'), eq: $('#eq'), joshTint: $('#joshTint'),
    speed: $('#speedVal'), dev: $('#devVal'), bat: $('#batFill'), batVal: $('#batVal')
  };

  const widgets = {
    intro(lp) {
      const d = sm(.08, .6, lp);
      el.bp.forEach((p, i) => p.style.strokeDashoffset = 1 - clamp(d * 1.25 - i * .06));
      el.pins.forEach((g, i) => g.style.opacity = lp > .45 + i * .05 ? 1 : 0);
    },
    surveillance(lp) {
      const t = sm(.15, .8, lp);
      el.track.style.setProperty('--tx', `${12 + t * 50}%`);
      el.track.style.setProperty('--ty', `${44 - t * 6}%`);
      el.track.style.setProperty('--to', lp > .15 ? 1 : 0);
      const a = sm(.42, .55, lp);
      el.alert.style.setProperty('--ao', a);
      el.alert.style.setProperty('--ay', `${(1 - a) * 40}px`);
      const s = 15 + Math.floor(lp * 40);
      el.camTime.textContent = `DRIVEWAY · 07:42:${String(s).padStart(2, '0')} PM`;
    },
    access(lp) {
      const t = sm(.2, .65, lp);
      el.ring.style.setProperty('--ring', 1 - t);
      const open = t >= .99, opening = t > .02 && !open;
      el.gateState.textContent = open ? 'Open' : opening ? 'Opening…' : 'Locked';
      el.gateState.classList.toggle('open', open);
      el.gateIcon.textContent = open ? '🔓' : '🔒';
    },
    lighting(lp) {
      const v = sm(.12, .7, lp);
      el.lightBg.style.setProperty('--lb', (.2 + v * .85).toFixed(3));
      el.lightBg.style.setProperty('--ls', (.5 + v * .6).toFixed(3));
      const pct = Math.round(v * 80);
      el.dimVal.textContent = pct + '%';
      el.dimFill.style.width = pct + '%';
      el.dimKnob.style.left = pct + '%';
    },
    shades(lp) { el.fabric.style.setProperty('--sh', `${sm(.18, .75, lp) * 64}%`); },
    josh(lp) {
      el.you.classList.toggle('show', lp > .18);
      el.josh.classList.toggle('show', lp > .38);
      el.eq.classList.toggle('show', lp > .5);
      el.joshTint.style.opacity = (.75 + sm(.38, .6, lp) * .25).toFixed(3);
    },
    wifi(lp) {
      const t = sm(.12, .7, lp);
      el.speed.textContent = Math.round(t * 940);
      el.dev.textContent = Math.round(t * 38);
    },
    ev(lp) {
      const v = Math.round(18 + sm(.15, .8, lp) * 82);
      el.bat.style.width = `calc(${v}% - 8px)`;
      el.batVal.textContent = v + '%';
    }
  };

  /* ---------- render loop ---------- */
  const nav = $('#nav'), bar = $('#progBar');
  let target = 0, p = 0, last = performance.now(), vidOn = true;
  const readTarget = () => {
    const max = film.offsetHeight - innerHeight;
    target = clamp((scrollY - film.offsetTop) / max);
    nav.classList.toggle('solid', scrollY > 40);
  };
  addEventListener('scroll', readTarget, { passive: true });
  addEventListener('resize', readTarget);
  readTarget(); p = target;

  function frame(now) {
    const dt = Math.min(.1, (now - last) / 1000); last = now;
    p += (target - p) * (1 - Math.exp(-dt * 9));
    if (Math.abs(target - p) < 1e-5) p = target;
    bar.style.width = (p * 100).toFixed(2) + '%';
    let active = null, best = -1;
    for (const s of SCENES) {
      const al = Math.min(sm(s.a, s.a + F, p), 1 - sm(s.b - F, s.b, p));
      const a = s.id === 'hero' ? 1 - sm(s.b - F, s.b, p) : s.id === 'finale' ? sm(s.a, s.a + F, p) : al;
      s.el.style.opacity = a.toFixed(3);
      s.el.classList.toggle('on', a > .001);
      if (a > best) { best = a; active = s; }
      if (a > .001) {
        const lp = clamp((p - Math.max(0, s.a)) / (Math.min(1, s.b) - Math.max(0, s.a)));
        const kb = s.el.querySelector('.kb');
        if (kb) kb.style.transform = `scale(${(1.14 - lp * .14).toFixed(4)})`;
        if (widgets[s.id]) widgets[s.id](lp);
      }
    }
    SCENES.forEach((s) => s.dot.classList.toggle('on', s === active));
    const heroVis = SCENES[0].el.classList.contains('on');
    if (heroVis !== vidOn) { vidOn = heroVis; heroVis ? tryPlay() : vid.pause(); }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* ---------- menus ---------- */
  $$('.dd-panel[data-group]').forEach((panel) => {
    const g = panel.dataset.group;
    panel.innerHTML = PS.services.filter((s) => s.groups.includes(g))
      .map((s) => `<button data-service="${s.id}"><i class="dot"></i>${s.name}</button>`).join('');
  });
  const dds = $$('.dd');
  dds.forEach((dd) => {
    const btn = $('.dd-btn', dd);
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = !dd.classList.contains('open');
      dds.forEach((d) => { d.classList.remove('open'); $('.dd-btn', d).setAttribute('aria-expanded', 'false'); });
      dd.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open));
    });
    if (matchMedia('(hover: hover)').matches) {
      dd.addEventListener('mouseenter', () => { dds.forEach((d) => d.classList.remove('open')); dd.classList.add('open'); });
      dd.addEventListener('mouseleave', () => dd.classList.remove('open'));
    }
  });
  document.addEventListener('click', () => dds.forEach((d) => d.classList.remove('open')));

  // mobile menu
  const mm = $('#mobileMenu'), burger = $('.burger');
  $('.mm-inner', mm).innerHTML = `
    <h4>Take the tour</h4>${SCENES.filter((s) => s.id !== 'hero').map((s) => `<button data-go="${s.id}">${s.label}</button>`).join('')}
    <h4>Residential</h4>${PS.services.filter((s) => s.groups.includes('home')).map((s) => `<button data-service="${s.id}">${s.name}</button>`).join('')}
    <h4>Commercial</h4>${PS.services.filter((s) => s.groups.includes('business')).map((s) => `<button data-service="${s.id}">${s.name}</button>`).join('')}
    <h4>Learn more</h4><button data-drawer="about">About us</button><button data-drawer="projects">Projects</button><button data-drawer="limeguard">LimeGuard</button><button data-drawer="showroom">Showroom &amp; contact</button>
    <a href="tel:${PS.tel}">Call ${PS.phone}</a>
    <button class="btn" data-drawer="consult">Free Consultation</button>`;
  const setMenu = (open) => { mm.classList.toggle('open', open); mm.setAttribute('aria-hidden', String(!open)); burger.setAttribute('aria-expanded', String(open)); document.body.style.overflow = open ? 'hidden' : ''; };
  burger.addEventListener('click', () => setMenu(!mm.classList.contains('open')));

  /* ---------- drawer ---------- */
  const drawer = $('#drawer'), body = $('#drBody');
  const list = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
  const consultForm = (pre = '') => `
    <form class="form" data-form>
      <div class="row"><label>First name<input required name="first" autocomplete="given-name"></label><label>Last name<input required name="last" autocomplete="family-name"></label></div>
      <div class="row"><label>Email<input required type="email" name="email" autocomplete="email"></label><label>Mobile phone<input type="tel" name="phone" autocomplete="tel"></label></div>
      <label>I'm interested in<select name="interest"><option>Not sure yet, help me plan</option>${PS.services.map((s) => `<option ${s.id === pre ? 'selected' : ''}>${s.name}</option>`).join('')}<option>LimeGuard jobsite security</option></select></label>
      <label>Home or business?<select name="type"><option>Home</option><option>Business</option><option>Community / HOA</option></select></label>
      <label>Message<textarea rows="3" name="msg" placeholder="Tell us about your property"></textarea></label>
      <button class="btn" type="submit">Request my free consultation</button>
    </form>`;
  const views = {
    service(id) {
      const s = PS.services.find((x) => x.id === id);
      return `<div class="dr-hero" style="background-image:url(${M}${s.img}.webp)"><h3>${s.name}</h3></div>
        <div class="dr-pad"><p class="dr-tag">${s.tag}</p><p>${s.blurb}</p>
        ${s.lists.map(([h, items]) => `<h4>${h}</h4>${list(items)}`).join('')}
        <p style="margin-top:18px"><b>Available for:</b> ${s.groups.map((g) => g === 'home' ? 'Homes' : 'Businesses').join(' &amp; ')}</p>
        <div class="dr-actions"><button class="btn" data-drawer="consult" data-pre="${s.id}">Free Consultation</button><button class="btn ghost" data-go="${s.chapter}">See it in the tour</button></div></div>`;
    },
    about() {
      const a = PS.about;
      return `<div class="dr-hero" style="background-image:url(${M}crew.webp)"><h3>Family owned &amp; operated since ’09</h3></div>
        <div class="dr-pad"><p class="dr-tag">About Planet Secure</p><h4 style="font-size:1.3rem;margin-top:0">${a.title}</h4><p>${a.text}</p>
        ${a.mission.map(([h, t]) => `<h4>${h}</h4><p>${t}</p>`).join('')}
        <h4>Our process</h4>${a.process.map(([h, items], i) => `<p><b>Step 0${i + 1} · ${h}</b></p>${list(items)}`).join('')}
        <div class="dr-actions"><button class="btn" data-drawer="consult">Schedule a consultation</button><button class="btn ghost" data-drawer="showroom">Visit the showroom</button></div></div>`;
    },
    projects() {
      return `<div class="dr-hero" style="background-image:url(${M}house.webp)"><h3>Recent projects across the Emerald Coast</h3></div>
        <div class="dr-pad clients">${Object.entries(PS.clients).map(([h, n]) => `<h4>${h}</h4><div class="chips">${n.map((x) => `<span>${x}</span>`).join('')}</div>`).join('')}
        <div class="dr-actions"><a class="btn" href="https://sowal.com/beachcam" target="_blank" rel="noopener">Watch our live beach cams</a></div></div>`;
    },
    limeguard() {
      const l = PS.limeguard;
      return `<div class="dr-hero" style="background-image:url(${M}gate.webp)"><h3>LimeGuard by Planet Secure</h3></div>
        <div class="dr-pad"><p class="dr-tag">Jobsite security</p><p><b>${l.headline}</b></p>${list(l.points)}
        <h4>How it works</h4>${l.steps.map(([h, t], i) => `<p><b>${i + 1}. ${h}</b> ${t}</p>`).join('')}
        <h4>Coverage</h4>${list(l.coverage.map(([d, t]) => `<b>${d}</b> · ${t}`))}
        <h4>Why LimeGuard</h4>${l.why.map(([h, t]) => `<p><b>${h}.</b> ${t}</p>`).join('')}
        <div class="dr-actions"><button class="btn" data-drawer="consult" data-pre="">Request a free site walk</button><a class="btn ghost" href="../site/limeguard.html">Open LimeGuard page</a></div></div>`;
    },
    showroom() {
      return `<div class="dr-hero" style="background-image:url(${M}tv.webp)"><h3>See it. Hear it. Experience it.</h3></div>
        <div class="dr-pad"><p class="dr-tag">Visit our showroom</p><p>${PS.about.showroom}</p>
        <h4>Planet Secure showroom</h4><p>${PS.address.join('<br>')}<br>${PS.hours}<br><a href="tel:${PS.tel}"><b>${PS.phone}</b></a> · <a href="mailto:${PS.email}">${PS.email}</a></p>
        <iframe class="map" loading="lazy" title="Map to the Planet Secure showroom" src="https://maps.google.com/maps?q=5008%20US%20HWY%2098%20W%20Santa%20Rosa%20Beach%20FL%2032459&z=14&output=embed"></iframe>
        <h4>Send us a message</h4>${consultForm()}</div>`;
    },
    consult(pre) {
      return `<div class="dr-hero" style="background-image:url(${M}consult.webp)"><h3>Book a free consultation</h3></div>
        <div class="dr-pad"><p>We'll walk your property, talk through your goals and map out a plan. Prefer to talk? Call <a href="tel:${PS.tel}"><b>${PS.phone}</b></a>.</p>${consultForm(pre)}</div>`;
    }
  };
  function openDrawer(view, arg) {
    body.innerHTML = views[view](arg);
    drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false');
    $('.dr-panel', drawer).scrollTop = 0;
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
  drawer.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) closeDrawer(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeDrawer(); setMenu(false); } });
  drawer.addEventListener('submit', (e) => {
    const f = e.target.closest('[data-form]'); if (!f) return;
    e.preventDefault();
    f.outerHTML = `<div class="ok">Thank you! Your request was sent. A Planet Secure team member will reach out shortly.<br><small style="font-weight:500">(Demo form: on the live site this goes straight to ${PS.email}.)</small></div>`;
  });

  // global click delegation
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-service],[data-drawer],[data-go]');
    if (!t) return;
    if (t.tagName === 'A' && t.getAttribute('href') && !t.dataset.go) return;
    e.preventDefault();
    setMenu(false);
    if (t.dataset.service) return openDrawer('service', t.dataset.service);
    if (t.dataset.drawer) return openDrawer(t.dataset.drawer, t.dataset.pre || '');
    if (t.dataset.go) { closeDrawer(); goTo(t.dataset.go); }
  });
})();
