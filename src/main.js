(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const track = (event, data = {}) => window.gtag && window.gtag('event', event, data);

  // Toasts
  window.toast = (message, type = 'success') => {
    const t = document.createElement('div');
    t.className = `toast ${type}`;
    if (type === 'error') t.setAttribute('role', 'alert');
    const text = document.createElement('span');
    text.textContent = message;
    const x = document.createElement('button');
    x.type = 'button'; x.textContent = '×'; x.setAttribute('aria-label', 'Dismiss');
    x.onclick = () => t.remove();
    t.append(text, x);
    $('.toasts').append(t);
    setTimeout(() => t.remove(), 9000);
  };

  // Mobile menu and sub menus
  const burger = $('.burger'), menu = $('#menu');
  burger.addEventListener('click', () => burger.setAttribute('aria-expanded', menu.classList.toggle('open')));
  $$('.sub-toggle').forEach((b) => b.addEventListener('click', () => b.setAttribute('aria-expanded', b.parentElement.classList.toggle('open'))));
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false');
    $$('#menu li.open').forEach((li) => li.classList.remove('open'));
  });

  // Page navigation loader and click tracking
  const bar = $('.progress');
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a) return;
    if (a.protocol === 'tel:') return track('phone_click');
    if (a.protocol === 'mailto:') return track('email_click');
    if (a.href.includes('whatsapp')) track('whatsapp_click');
    const samePage = a.pathname === location.pathname && a.hash;
    if (a.origin === location.origin && !samePage && a.target !== '_blank' && !a.href.endsWith('.pdf') && !e.defaultPrevented && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey) bar.classList.add('on');
  });
  addEventListener('pageshow', () => bar.classList.remove('on'));

  // Sliders
  $$('[data-slider]').forEach((box) => {
    const list = $('.slider', box), prev = $('[data-prev]', box), next = $('[data-next]', box);
    const step = () => list.firstElementChild.getBoundingClientRect().width + 16;
    const sync = () => {
      prev.disabled = list.scrollLeft < 4;
      next.disabled = list.scrollLeft + list.clientWidth > list.scrollWidth - 4;
    };
    prev.onclick = () => list.scrollBy({ left: -step() });
    next.onclick = () => list.scrollBy({ left: step() });
    list.style.scrollBehavior = 'smooth';
    list.addEventListener('scroll', sync, { passive: true });
    addEventListener('resize', sync);
    sync();
  });

  // Map loads only on request (privacy and speed)
  const map = $('[data-map]');
  if (map) $('button', map).addEventListener('click', (e) => {
    e.target.setAttribute('aria-busy', 'true'); e.target.disabled = true;
    const f = document.createElement('iframe');
    f.title = 'Map of Denham Court';
    f.src = map.dataset.map;
    f.style.display = 'none';
    f.onload = () => { e.target.remove(); f.style.display = ''; };
    map.append(f);
  });

  // Blog filters and pagination
  const blog = $('[data-blog]');
  if (blog) {
    const list = $('.posts', blog), items = $$('li', list), PER = 6;
    let pageNo = 1;
    const val = (k) => $(`[data-b=${k}]`, blog).value;
    const render = () => {
      const q = val('q').trim().toLowerCase(), sort = val('sort');
      const ordered = [...items];
      if (sort) ordered.sort((a, b) => $('h3', a).textContent.localeCompare($('h3', b).textContent) * (sort === 'az' ? 1 : -1));
      list.append(...ordered);
      const hits = ordered.filter((li) => (!val('cat') || li.dataset.cat === val('cat')) && (!val('service') || li.dataset.service === val('service')) && li.textContent.toLowerCase().includes(q));
      const total = Math.max(1, Math.ceil(hits.length / PER));
      pageNo = Math.min(Math.max(pageNo, 1), total);
      items.forEach((li) => { li.hidden = true; });
      hits.slice((pageNo - 1) * PER, pageNo * PER).forEach((li) => { li.hidden = false; });
      $('.empty', blog).hidden = hits.length > 0;
      $('.pager span', blog).textContent = `Page ${pageNo} of ${total} (${hits.length} articles)`;
      $('[data-page="-1"]', blog).disabled = pageNo === 1;
      $('[data-page="1"]', blog).disabled = pageNo === total;
    };
    $$('[data-b]', blog).forEach((c) => c.addEventListener('input', () => { pageNo = 1; render(); }));
    $$('[data-page]', blog).forEach((b) => b.addEventListener('click', () => { pageNo += +b.dataset.page; render(); }));
    render();
  }

  // Enquiry form
  const form = $('form.enquiry[action]');
  if (form) {
    const preset = new URLSearchParams(location.search).get('subject');
    if (preset && [...form.subject.options].some((o) => o.value === preset)) form.subject.value = preset;
    const rules = {
      name: (v) => v.trim().length >= 2 || 'Enter your full name.',
      phone: (v) => /^\+?[\d\s()-]{8,20}$/.test(v.trim()) && v.replace(/\D/g, '').length >= 8 || 'Enter a valid phone number, e.g. 0400 000 000.',
      email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Enter a valid email address, e.g. name@example.com.',
      subject: (v) => v !== '' || 'Choose a loan type for the subject.',
      consent: (v, el) => el.checked || 'Tick the consent box so we can contact you.',
    };
    form.addEventListener('input', (e) => e.target.removeAttribute('aria-invalid'));
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const errors = [];
      for (const [name, rule] of Object.entries(rules)) {
        const el = form.elements[name], result = rule(el.value, el);
        el.toggleAttribute('aria-invalid', result !== true);
        if (result !== true) { el.setAttribute('aria-invalid', 'true'); errors.push([el, result]); }
      }
      if (errors.length) {
        errors.forEach(([, message]) => toast(message, 'error'));
        errors[0][0].focus();
        return;
      }
      const button = $('button[type=submit]', form);
      button.disabled = true; button.setAttribute('aria-busy', 'true'); button.textContent = 'Sending…';
      try {
        const res = await fetch(form.action, { method: 'POST', body: new URLSearchParams(new FormData(form)), headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(20000) });
        const data = await res.json();
        if (!res.ok || !data.ok) throw new Error(data.error);
        toast('Thank you. Your enquiry has been sent and we will be in touch.');
        track('generate_lead', { loan_type: form.subject.value });
        form.reset();
      } catch (err) {
        toast(`${err.message && !/JSON|fetch|abort|timed/i.test(err.message) ? err.message : 'Your enquiry could not be sent.'} Please call +61 402 034 287 or email jay@hardee.com.au.`, 'error');
      } finally {
        button.disabled = false; button.removeAttribute('aria-busy'); button.textContent = 'Consult today';
      }
    });
  }

  $$('[data-year]').forEach((e) => { e.textContent = new Date().getFullYear(); });
})();
