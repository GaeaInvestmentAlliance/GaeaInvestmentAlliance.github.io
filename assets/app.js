(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = $('.header');
  const progress = $('.progress');
  const topButton = $('.back-top');
  const menuButton = $('.menu-toggle');
  const navigation = $('.nav');
  let scrollQueued = false;
  function paintScroll() {
    const y = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.transform = `scaleX(${total > 0 ? Math.min(y / total, 1) : 0})`;
    header?.classList.toggle('scrolled', y > 32);
    topButton?.classList.toggle('visible', y > 650);
    scrollQueued = false;
  }
  window.addEventListener('scroll', () => {
    if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(paintScroll); }
  }, { passive: true });
  paintScroll();
  topButton?.addEventListener('click', () => window.scrollTo({top:0, behavior: reducedMotion ? 'instant' : 'smooth'}));
  function closeMenu() {
    navigation?.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Menü öffnen');
  }
  menuButton?.addEventListener('click', () => {
    const open = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
  });
  $$('.nav a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && navigation?.classList.contains('open')) { closeMenu(); menuButton.focus(); }
  });
  document.addEventListener('click', e => { if (!header?.contains(e.target)) closeMenu(); });
  window.matchMedia('(min-width:901px)').addEventListener('change', event => { if(event.matches) closeMenu(); });

  // Progressive enhancement: content remains readable without JavaScript.
  if ('IntersectionObserver' in window && !reducedMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if(entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } });
    }, { threshold: 0.04 });
    $$('.reveal').forEach(el => observer.observe(el));
    document.body.classList.add('js-ready');
  }

  function normalize(s) { return s.toLocaleLowerCase('de').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss'); }
  function setupFilters({itemSelector, inputSelector, buttonSelector, attribute, countSelector, emptySelector, noun}) {
    const input = $(inputSelector);
    if(!input) return;
    const items = $$(itemSelector);
    const buttons = $$(buttonSelector);
    let selected = 'all';
    const apply = () => {
      const terms = normalize(input.value.trim()).split(/\s+/).filter(Boolean);
      let count = 0;
      items.forEach(item => {
        const haystack = normalize(item.dataset.search || item.textContent);
        const visible = (selected === 'all' || item.dataset.category === selected) && terms.every(term => haystack.includes(term));
        item.hidden = !visible;
        if(visible) { count++; item.classList.add('is-visible'); }
      });
      $(countSelector).textContent = `${count} ${count === 1 ? noun[0] : noun[1]}`;
      $(emptySelector).hidden = count > 0;
      document.dispatchEvent(new Event('gaea:filter'));
    };
    input.addEventListener('input', apply);
    buttons.forEach(button => button.addEventListener('click', () => {
      selected = button.getAttribute(attribute);
      buttons.forEach(b => { const active = b === button; b.classList.toggle('active', active); b.setAttribute('aria-pressed', String(active)); });
      apply();
    }));
  }
  setupFilters({itemSelector:'.article-card[data-search]',inputSelector:'#article-search',buttonSelector:'[data-filter]',attribute:'data-filter',countSelector:'#article-count',emptySelector:'#article-empty',noun:['Artikel','Artikel']});
  setupFilters({itemSelector:'.faq-item',inputSelector:'#faq-search',buttonSelector:'[data-faq-filter]',attribute:'data-faq-filter',countSelector:'#faq-count',emptySelector:'#faq-empty',noun:['Frage','Fragen']});

  const expand = $('#expand-faq');
  function syncExpand() {
    if(!expand) return;
    const visible = $$('.faq-item').filter(el => !el.hidden);
    const allOpen = visible.length > 0 && visible.every(el => el.open);
    expand.textContent = allOpen ? 'Alle Antworten schließen' : 'Alle Antworten öffnen';
    expand.setAttribute('aria-expanded', String(allOpen));
    expand.disabled = visible.length === 0;
  }
  expand?.addEventListener('click', () => {
    const visible = $$('.faq-item').filter(el => !el.hidden);
    const open = !visible.every(el => el.open);
    visible.forEach(el => { el.open = open; });
    syncExpand();
  });
  $$('.faq-item').forEach(item => item.addEventListener('toggle', syncExpand));
  document.addEventListener('gaea:filter', syncExpand);

  const tocLinks = $$('.toc a[href^="#"]');
  if(tocLinks.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if(entry.isIntersecting) tocLinks.forEach(a => a.classList.toggle('current', a.hash === '#' + entry.target.id));
      });
    }, {rootMargin:'-15% 0px -60% 0px', threshold:0});
    $$('.reading-body section[id]').forEach(section => observer.observe(section));
  }

  const config = window.GAEA_CONTACT || {};
  function safeUrl(value) {
    try { const url = new URL(value); return ['https:','http:'].includes(url.protocol) ? url.href : ''; } catch { return ''; }
  }
  const website = safeUrl(config.website);
  $$('[data-contact="website"]').forEach(link => { if(website) { link.href = website; link.textContent = new URL(website).hostname + ' ↗'; } });
  if(typeof config.email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.email)) {
    const slot = $('[data-contact-slot="email"]');
    if(slot) { const a = document.createElement('a'); a.href = 'mailto:' + config.email; a.textContent = config.email; slot.replaceChildren(a); }
  }
  $$('[data-social]').forEach(item => {
    const url = safeUrl(config[item.dataset.social]);
    if(!url) return;
    const a = document.createElement('a');
    a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
    a.setAttribute('aria-label', `Gaea Investment Alliance auf ${$('span', item).textContent}`);
    while(item.firstChild) a.append(item.firstChild);
    const note = $('small', a); if(note) note.textContent = 'Profil öffnen ↗';
    item.append(a);
  });
})();
