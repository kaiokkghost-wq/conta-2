{
const S = window.SITE, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const src = n => `img/${n}.webp`;
const LABEL = { all: 'All', social: 'Social media', brand: 'Branding', web: 'Websites', thumbs: 'Thumbnails', ads: 'Advertising' };
const COVER = { social: 'Post', ads: 'Post', brand: 'Post', web: 'Web', thumbs: 'Thumb', all: 'Post' };

/* introduction plays once per visit */
try { if (sessionStorage.getItem('southlit-intro')) document.documentElement.classList.add('seen'); sessionStorage.setItem('southlit-intro', '1'); } catch (e) {}

/* services */
$('#service-list').innerHTML = S.services.map((s, i) => `<details name="service" data-i="${i}"${i ? '' : ' open'}><summary>${s.name}<span>${s.from}</span></summary><div class="bd"><div><p>${s.text}</p></div><ul>${s.gives.map(g => `<li>${g}</li>`).join('')}</ul><img loading="lazy" src="${src(s.img)}" alt="Example of ${s.name.toLowerCase()}"></div></details>`).join('');
$('#service-stage').innerHTML = S.services.map((s, i) => `<img src="${src(s.img)}" alt="" loading="lazy" class="${i ? '' : 'on'}">`).join('');
const stage = i => $$('#service-stage img').forEach((m, j) => m.classList.toggle('on', j === i));
$$('#service-list details').forEach(d => {
  d.addEventListener('toggle', () => { if (d.open) { $$('#service-list details').forEach(o => { if (o !== d) o.open = false; }); stage(+d.dataset.i); } });
  d.querySelector('summary').addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') stage(+d.dataset.i); });
});
$('#service-list').addEventListener('pointerleave', () => { const o = $('#service-list details[open]'); if (o) stage(+o.dataset.i); });

/* work */
let filter = 'all';
const count = f => f === 'all' ? S.work.length : S.work.filter(w => w.tags.includes(f)).length;
$('#filters').innerHTML = Object.keys(LABEL).map(f => `<button type="button" data-f="${f}" aria-pressed="${f === 'all'}">${LABEL[f]}<sup>${count(f)}</sup></button>`).join('');
const drawGrid = () => {
  const list = S.work.filter(w => filter === 'all' || w.tags.includes(filter));
  const wide = filter === 'all' ? [1, 2, 5] : [1];
  $('#grid').innerHTML = list.map((w, i) => {
    const big = wide.includes(i), shot = filter === 'all' ? (big ? 'Web' : 'Post') : COVER[filter];
    return `<a class="tile${big ? ' w' : ''}" href="#work-${w.id}"><div class="im"><picture>${big ? `<source media="(max-width:940px)" srcset="${src(w.k + 'Post')}">` : ''}<img loading="lazy" src="${src(w.k + shot)}" alt="${w.name}, ${LABEL[filter === 'all' ? w.tags[0] : filter].toLowerCase()} concept"></picture></div><div class="cap"><h3>${w.name}</h3><span>${w.kind}, concept</span></div></a>`;
  }).join('');
  $('#filter-status').textContent = `${list.length} projects shown`;
};
drawGrid();
const swap = fn => document.startViewTransition && !calm.matches ? document.startViewTransition(fn) : (fn(), null);
$('#filters').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  filter = b.dataset.f; $$('#filters button').forEach(x => x.setAttribute('aria-pressed', x === b)); drawGrid();
  if (!calm.matches) $$('#grid .tile').forEach((t, i) => t.animate([{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: i * 50, easing: 'cubic-bezier(.2,.7,.1,1)', fill: 'backwards' }));
});

/* pricing */
$('#packs').innerHTML = S.packages.map(p => `<div class="pack${p.pick ? ' pick' : ''}"><h3>${p.name}</h3><p class="p">${p.price}</p><p>${p.unit}</p><p class="l">${p.lead}</p><ul>${p.items.map(i => `<li>${i}</li>`).join('')}</ul><a class="btn" href="#contact" data-pack="${p.id}">Choose ${p.name}</a></div>`).join('');
$('#f-pack').innerHTML = S.packages.map(p => `<option value="${p.id}">${p.name}, ${p.price} ${p.unit}</option>`).join('') + '<option value="other">Something else, or not sure yet</option>';
$('#f-pack').value = 'other';
document.addEventListener('click', e => { const a = e.target.closest('[data-pack]'); if (a) { $('#f-pack').value = a.dataset.pack; showForm(); setTimeout(() => $('#f-name').focus({ preventScroll: true }), 500); } });

/* payment: each button opens Stripe's or PayPal's own page. No card details ever touch this site */
const PAY = (S.pay || []).filter(p => /^https:\/\/(buy\.stripe\.com|(www\.)?paypal\.me|www\.paypal\.com\/(ncp\/payment|paypalme|invoice))\/[\w\/?=&.-]+$/.test(p.link));
const PAYBY = [...new Set(PAY.map(p => p.link.includes('stripe') ? 'Stripe' : 'PayPal'))].join(' or ');
if (PAY.length) {
  $('#pay-list').innerHTML = PAY.map(p => `<li><div><h3>${p.name}</h3><p>${p.note}</p></div><b>${p.price}</b><a class="btn" href="${p.link}" target="_blank" rel="noopener" aria-label="Pay ${p.price} for ${p.name}">Pay ${p.price}</a></li>`).join('');
  $('#pay-by').textContent = PAYBY;
  $('#pay').hidden = false;
  const q = S.faq.find(f => f[0] === 'How do payments work?');
  if (q) q[1] = 'We agree on the work first, then you pay online through ' + PAYBY + '. Kickstart is paid up front. Monthly is paid at the start of each month until you cancel. Launch is half to start and half before handover. We never see or store your card details.';
}

/* questions */
$('#faq').innerHTML = S.faq.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}<i></i></summary><p>${a}</p></details>`).join('');

/* project pages */
const lum = h => { const n = parseInt(h.slice(1), 16); return (n >> 16) * .299 + (n >> 8 & 255) * .587 + (n & 255) * .114; };
const key = w => src('kit_' + { Cafe: 'cafe', Restaurant: 'restaurant', Barber: 'barber', Cleaning: 'cleaning', Clothing: 'clothing', Services: 'services' }[w.k]);
const project = w => {
  const n = S.work[(S.work.indexOf(w) + 1) % S.work.length], im = (s, c, alt) => `<img class="${c}" loading="lazy" src="${src(w.k + s)}" alt="${w.name} ${alt}">`;
  return `<div class="pj"><div class="open"><img src="${key(w)}" alt="${w.name} key image"><div><h1 tabindex="-1">${w.name}</h1><p>${w.kind}. ${w.tags.map(t => LABEL[t].toLowerCase()).join(' and ').replace(/^./, c => c.toUpperCase())}. Studio concept, not client work.</p></div></div>
  <div class="txt"><section><h2>The brief we set</h2><p>${w.brief}</p></section><section><h2>The idea</h2><p>${w.idea}</p></section><section><h2>The system</h2><p>${w.system}</p></section></div>
  <div class="pal">${w.c.map(c => `<div style="background:${c};color:${lum(c) > 140 ? '#16181A' : '#F3F3F0'}">${c}</div>`).join('')}</div>
  <div class="shots">${im('Web', 'a', 'website design')}<div class="trio">${im('Post', '', 'Instagram post')}${im('Story', 's', 'Instagram story')}<img loading="lazy" src="${key(w)}" alt="${w.name} key picture"></div>${im('Thumb', 'a', 'video thumbnail')}</div>
  <div class="next"><a class="n" href="#work-${n.id}"><small>Next project</small>${n.name}</a><div class="row"><a class="btn" href="#contact">Start a project</a><a class="link" href="#work">All work</a></div></div></div>`;
};

/* routing: #work-<name> opens a project, anything else is a place on the home page */
let view = 'home';
const home = $('#view-home'), pv = $('#view-project');
const route = first => {
  const h = location.hash.slice(1), w = S.work.find(x => 'work-' + x.id === h);
  closeMenu();
  const jump = () => { const t = h && document.getElementById(h); if (t && !w) { t.scrollIntoView({ behavior: 'instant' }); } else scrollTo({ top: 0, behavior: 'instant' }); };
  if (w) {
    const go = () => { pv.innerHTML = project(w); pv.hidden = false; home.hidden = true; scrollTo({ top: 0, behavior: 'instant' }); document.title = `${w.name}: Southlit studio`; view = w.id; };
    if (first) go(); else { swap(go); }
    if (!first) setTimeout(() => $('#view-project h1')?.focus({ preventScroll: true }), 300);
  } else if (view !== 'home') {
    swap(() => { pv.hidden = true; home.hidden = false; document.title = 'Southlit | Design studio for small business in Australia'; view = 'home'; jump(); });
  } else if (first && h) requestAnimationFrame(jump);
  bar();
};
addEventListener('hashchange', () => route(false));

/* header */
const head = $('header'), burger = $('#menu-button');
const closeMenu = () => { head.classList.remove('menu'); burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; };
burger.addEventListener('click', () => { const o = head.classList.toggle('menu'); burger.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; });
$('#menu').addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && head.classList.contains('menu')) { closeMenu(); burger.focus(); } });
matchMedia('(min-width:941px)').addEventListener('change', closeMenu);
let last = 0;
const bar = () => { const y = scrollY; head.classList.toggle('solid', y > 60 || view !== 'home'); head.classList.toggle('away', y > last + 4 && y > 500 && !head.contains(document.activeElement)); if (y < last - 4 || y < 500) head.classList.remove('away'); last = y; };
addEventListener('scroll', bar, { passive: true });
const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$('#menu a').forEach(a => a.getAttribute('href') === '#' + e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); }), { rootMargin: '-45% 0px -50%' });
$$('#view-home section[id]').forEach(s => spy.observe(s));

/* contact form */
const ENDPOINT = S.formService === 'formsubmit' ? 'https://formsubmit.co/ajax/' + S.email : '';
$('#direct').textContent = S.email; $('#direct').href = 'mailto:' + S.email;
$('#f-send').textContent = ENDPOINT ? 'Send message' : 'Prepare my message';
const RULES = {
  'f-name': v => v.trim().length < 2 && 'Enter your name.',
  'f-biz': v => v.trim().length < 2 && 'Enter your business name.',
  'f-mail': v => !v.trim() ? 'Enter your email address.' : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) && 'Check the email address. It should look like name@business.com.au.',
  'f-tel': v => v.trim() && !/^(\+?61|0)[2-478]\d{8}$|^1[38]00\d{6}$|^13\d{4}$/.test(v.replace(/[\s()-]/g, '')) && 'Check the number, or leave it blank. For example 0412 345 678.',
  'f-msg': v => v.trim().length < 15 && 'Add a sentence or two about what you need.'
};
const check = id => { const f = $('#' + id), m = RULES[id](f.value) || ''; $('#e-' + id.slice(2)).textContent = m; m ? f.setAttribute('aria-invalid', 'true') : f.removeAttribute('aria-invalid'); return !m; };
Object.keys(RULES).forEach(id => { $('#' + id).addEventListener('blur', () => { if ($('#' + id).value) check(id); }); $('#' + id).addEventListener('input', () => { if ($('#' + id).hasAttribute('aria-invalid')) check(id); }); });
const form = $('#form'), ready = $('#ready');
const showForm = () => { form.hidden = false; ready.hidden = true; };
const showReady = (t, p, body) => { $('#ready-title').textContent = t; $('#ready-text').textContent = p; $('#ready-body').textContent = body; $('#ready-body').hidden = !body; $('#ready-actions').hidden = !body; form.hidden = true; ready.hidden = false; ready.focus(); };
form.addEventListener('submit', async e => {
  e.preventDefault();
  const bad = Object.keys(RULES).filter(id => !check(id));
  if (bad.length) { $('#' + bad[0]).focus(); return; }
  if ($('#f-site').value) return;
  const d = Object.fromEntries(new FormData(form)), pack = $('#f-pack').selectedOptions[0].textContent;
  const body = `Name: ${d.name}\nBusiness: ${d.business}\nEmail: ${d.email}\n${d.phone ? `Phone: ${d.phone}\n` : ''}Interested in: ${pack}\n\n${d.message}`;
  const subject = `New project: ${d.business}`;
  $('#ready-mail').href = `mailto:${S.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  if (ENDPOINT) {
    const b = $('#f-send'); b.disabled = true; b.textContent = 'Sending…';
    try {
      const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ name: d.name, business: d.business, email: d.email, phone: d.phone || 'Not given', interested_in: pack, message: d.message, _subject: subject, _template: 'table' }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || String(j.success) !== 'true') throw 0; form.reset(); $('#f-pack').value = 'other';
      showReady('Message sent', 'Thanks. We’ll reply to the email address you gave.', '');
    } catch (x) { showReady('That didn’t send', `Nothing has reached us yet. Send it from your email app, or copy it and write to ${S.email}.`, body); }
    b.disabled = false; b.textContent = 'Send message';
  } else showReady('Your message is ready to send', `It hasn’t been sent yet. Open it in your email app, or copy it and send it to ${S.email}.`, body);
});
$('#ready-copy').addEventListener('click', async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText($('#ready-body').textContent); b.textContent = 'Copied'; } catch (x) { const r = document.createRange(); r.selectNodeContents($('#ready-body')); getSelection().removeAllRanges(); getSelection().addRange(r); b.textContent = 'Selected, now copy'; } setTimeout(() => b.textContent = 'Copy message', 2200); });
$('#ready-back').addEventListener('click', () => { showForm(); $('#f-msg').focus(); });
$('#year').textContent = Math.max(2027, new Date().getFullYear());

/* keep typed text if the page updates while someone is writing */
const hot = window.claude?.hot, ids = ['f-name', 'f-biz', 'f-mail', 'f-tel', 'f-pack', 'f-msg'];
hot?.snapshot?.(() => Object.fromEntries(ids.map(i => [i, $('#' + i).value])));
hot?.ready?.(d => ids.forEach(i => { if (d?.[i]) $('#' + i).value = d[i]; }));
route(true);

/* anonymous visit count: once per browser per day. Open the site with ?me=1 to leave your own browser out. */
try {
  const day = new Date().toLocaleDateString('en-CA', { timeZone: 'Australia/Brisbane' });
  if (new URLSearchParams(location.search).get('me') === '1') localStorage.setItem('southlit-me', '1');
  if (location.hostname.endsWith('github.io') && !localStorage.getItem('southlit-me') && localStorage.getItem('southlit-day') !== day) {
    localStorage.setItem('southlit-day', day);
    ['visits', 'day-' + day].forEach(k => fetch('https://abacus.jasoncameron.dev/hit/southlit-kaio/' + k).catch(() => {}));
  }
} catch (e) {}
}
