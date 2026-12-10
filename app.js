/* Penalta – veřejný prototyp. Pracovní ceny ze starého webu; aktuální musí majitelka potvrdit. */
(() => {
  'use strict';
  const menuData = {
    beer: {title:'PIVO', note:'Čepované i lahvové', items:[
      ['Radegast 10°','0,5 l','46 Kč'],['Radegast 12°','0,5 l','54 Kč'],['Kozel 11°','0,5 l','46 Kč'],['Radegast Ratar 11°','0,5 l','54 Kč'],['Birell Pomelo Grep','0,5 l','47 Kč'],['Plzeň 12° – lahev','0,5 l','54 Kč']
    ]},
    mix: {title:'MÍCHANÉ NÁPOJE', note:'Něco na přípitek', items:[
      ['Aperol Spritz','0,12 l','105 Kč'],['Gin Tonic s ledem a citronem','0,04 l gin','125 Kč'],['Gin Tonic Pink s ledem a jahodami','0,04 l gin','125 Kč'],['Jägermeister','0,04 l','76 Kč'],['Becherovka','0,04 l','63 Kč']
    ]},
    soft: {title:'NEALKOHOLICKÉ', note:'Když chceš osvěžení', items:[
      ['Coca-Cola','0,33 l','49 Kč'],['Tonic','0,25 l','49 Kč'],['Kofola Original','0,25 l','47 Kč'],['Džus dle nabídky','0,2 l','49 Kč'],['Voda – perlivá / neperlivá','0,33 l','43 Kč'],['Red Bull','0,25 l','61 Kč']
    ]},
    coffee: {title:'KÁVA A TEPLÉ', note:'Na zahřátí i na rozjezd', items:[
      ['Espresso','7 g','49 Kč'],['Espresso lungo','7 g','53 Kč'],['Cappuccino','7 g','67 Kč'],['Latte macchiato','7 g','67 Kč'],['Čaj dle výběru','–','47 Kč'],['Svařené víno','0,2 l','69 Kč']
    ]},
    snacks: {title:'NĚCO NA ZUB', note:'Něco malého k pivu', items:[
      ['Arašídy','100 g','43 Kč'],['Arašídové křupky','60 g','39 Kč'],['Chipsy','100 g','43 Kč'],['Havlíkovy tyčinky','100 g','39 Kč'],['Pekařské tyčinky','100 g','43 Kč'],['Mandle','40 g','47 Kč'],['Pradědovy tyčinky','150 g','53 Kč']
    ]}
  };
  const tabButtons = Array.from(document.querySelectorAll('[data-category]'));
  const menuRender = document.getElementById('menu-render');
  const safe = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[ch]));
  function showCategory(key) {
    const data = menuData[key];
    if (!data || !menuRender) return;
    tabButtons.forEach(btn => {
      const active = btn.dataset.category === key;
      btn.setAttribute('aria-selected', String(active));
      btn.tabIndex = active ? 0 : -1;
    });
    menuRender.innerHTML = `<div class="menu-category-head"><div><span class="menu-category-kicker">VÝBĚR Z NABÍDKY</span><h3>${safe(data.title)}</h3></div><span>${safe(data.note)}</span></div><div class="menu-rows">${data.items.map(([name,size,price]) => `<div class="menu-row"><span class="item-name">${safe(name)}</span><span class="item-size">${safe(size)}</span><b class="item-price">${safe(price)}</b></div>`).join('')}</div>`;
    menuRender.classList.remove('tab-enter');
    void menuRender.offsetWidth;
    menuRender.classList.add('tab-enter');
  }
  tabButtons.forEach((btn,index) => {
    btn.addEventListener('click', () => showCategory(btn.dataset.category));
    btn.addEventListener('keydown', event => {
      if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabButtons.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + tabButtons.length) % tabButtons.length;
      tabButtons[next].focus();
      showCategory(tabButtons[next].dataset.category);
    });
  });
  showCategory('beer');

  const header = document.querySelector('.site-header');
  const toggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  let menuOpen = false;
  function setMenu(open) {
    menuOpen = open;
    toggle?.setAttribute('aria-expanded', String(open));
    toggle?.setAttribute('aria-label', open ? 'Zavřít menu' : 'Otevřít menu');
    header?.classList.toggle('menu-open', open);
    if (mobileNav) mobileNav.inert = !open;
    document.body.classList.toggle('no-scroll', open);
  }
  toggle?.addEventListener('click', () => setMenu(!menuOpen));
  mobileNav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => {if (e.key === 'Escape' && menuOpen) {setMenu(false);toggle?.focus();}});
  window.addEventListener('resize', () => {if (innerWidth > 920 && menuOpen) setMenu(false)}, {passive:true});

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const elements = document.querySelectorAll('.section-head, .sport-box, .schedule-card, .menu-layout, .about-copy, .food-card, .gallery-cell, .contact-info-row');
    elements.forEach(el => el.classList.add('reveal'));
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');observer.unobserve(entry.target);
    }), {threshold:.07,rootMargin:'0px 0px -35px 0px'});
    elements.forEach(el => observer.observe(el));
  }
  const navLinks = document.querySelectorAll('.desktop-nav a');
  if ('IntersectionObserver' in window) {
    const sections = document.querySelectorAll('section[id]');
    const spy = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id));
    }),{rootMargin:'-35% 0px -55% 0px'});
    sections.forEach(section => spy.observe(section));
  }
})();


/* Rozšířená galerie + plynulé rolování + bezmezerový běžící pás */
(() => {
  'use strict';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Plynulý přechod mezi sekcemi v desktopové i mobilní navigaci.
  document.addEventListener('click', event => {
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor) return;
    const hash = anchor.getAttribute('href');
    if (!hash || hash === '#') return;
    const target = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!target) return;
    event.preventDefault();
    // Mobilní nabídka vrátí stránce možnost scrollovat.
    const mobileToggle = document.getElementById('menu-toggle');
    if (mobileToggle?.getAttribute('aria-expanded') === 'true') mobileToggle.click();
    history.pushState(null, '', hash);
    requestAnimationFrame(() => target.scrollIntoView({behavior:prefersReducedMotion.matches?'instant':'smooth',block:'start'}));
  });

  // Oba běžící bloky mají totožnou šířku a první je široký alespoň jako viewport.
  const ticker = document.querySelector('.ticker');
  const track = ticker?.querySelector('.ticker-track');
  if (ticker && track) {
    const first = track.querySelector('.ticker-group');
    const second = first?.nextElementSibling;
    if (first && second) {
      const base = first.innerHTML;
      const widenTicker = () => {
        first.innerHTML = base;
        let count = 0;
        while (first.getBoundingClientRect().width < window.innerWidth + 90 && count < 14) {
          first.insertAdjacentHTML('beforeend', base);
          count++;
        }
        second.innerHTML = first.innerHTML;
      };
      widenTicker();
      let resizeTimer;
      window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(widenTicker, 170);
      }, {passive:true});
    }
  }

  const modal = document.getElementById('gallery-lightbox');
  const links = Array.from(document.querySelectorAll('.gallery-expanded .gallery-open'));
  const img = document.getElementById('lightbox-image');
  const title = document.getElementById('lightbox-title');
  let active = 0;
  let opener = null;
  const update = index => {
    active = (index + links.length) % links.length;
    const link = links[active];
    const photo = link.querySelector('img');
    img.src = link.getAttribute('href');
    img.alt = photo?.alt || 'Fotografie z Penalty';
    title.textContent = link.closest('figure')?.querySelector('figcaption')?.textContent || '';
  };
  if (modal && links.length && typeof modal.showModal === 'function') {
    links.forEach((link,index) => link.addEventListener('click', event => {
      event.preventDefault();
      opener = link;
      update(index);
      modal.showModal();
    }));
    modal.querySelector('.lightbox-close')?.addEventListener('click',()=>modal.close());
    modal.querySelector('.lightbox-prev')?.addEventListener('click',()=>update(active-1));
    modal.querySelector('.lightbox-next')?.addEventListener('click',()=>update(active+1));
    modal.addEventListener('click',event=>{if(event.target===modal)modal.close();});
    modal.addEventListener('close',()=>{img.removeAttribute('src');opener?.focus({preventScroll:true});});
    document.addEventListener('keydown',event=>{
      if (!modal.open) return;
      if (event.key==='ArrowLeft') {event.preventDefault();update(active-1);}
      if (event.key==='ArrowRight') {event.preventDefault();update(active+1);}
    });
    // Swipe pro mobilní galerii.
    let startX = null;
    modal.addEventListener('touchstart',event=>{startX=event.changedTouches[0]?.screenX??null},{passive:true});
    modal.addEventListener('touchend',event=>{
      if(startX===null)return;
      const diff=(event.changedTouches[0]?.screenX??startX)-startX;
      if(Math.abs(diff)>55)update(active+(diff<0?1:-1));
      startX=null;
    },{passive:true});
  }
})();
