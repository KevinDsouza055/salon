/* LUMINA SALON — Global script
   Handles: nav, mobile menu, smooth scroll, cursor, reveal anims, toast, gallery lightbox, FAQ, filters
*/
(() => {
  // ---------- Lenis smooth scroll ----------
  let lenis;
  if (window.Lenis) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true, easing: (t)=>Math.min(1,1.001-Math.pow(2,-10*t)) });
    function raf(time){ lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    if (window.gsap && window.ScrollTrigger) {
      lenis.on('scroll', ScrollTrigger.update);
    }
  }

  // ---------- Navbar behavior ----------
  const nav = document.querySelector('.nav');
  let lastY = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (!nav) return;
    nav.classList.toggle('scrolled', y > 40);
    if (y > lastY && y > 200) nav.classList.add('hidden');
    else nav.classList.remove('hidden');
    lastY = y;
  }, { passive: true });

  // Mark active link
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path) a.classList.add('active');
  });

  // ---------- Mobile menu ----------
  const burger = document.querySelector('.burger');
  const menu = document.querySelector('.mobile-menu');
  burger?.addEventListener('click', () => {
    burger.classList.toggle('open');
    menu?.classList.toggle('open');
    document.body.style.overflow = menu?.classList.contains('open') ? 'hidden' : '';
  });
  menu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    burger.classList.remove('open'); menu.classList.remove('open'); document.body.style.overflow = '';
  }));

  // ---------- Custom cursor ----------
  if (window.matchMedia('(pointer:fine)').matches) {
    const c = document.createElement('div'); c.className = 'cursor';
    const d = document.createElement('div'); d.className = 'cursor-dot';
    document.body.append(c, d);
    let x=0,y=0,cx=0,cy=0;
    window.addEventListener('mousemove', e => { x=e.clientX; y=e.clientY; d.style.transform=`translate(${x-2.5}px,${y-2.5}px)`; });
    function tick(){ cx += (x-cx)*.18; cy += (y-cy)*.18; c.style.transform=`translate(${cx-17}px,${cy-17}px)`; requestAnimationFrame(tick); }
    tick();
    document.addEventListener('mouseover', e => {
      if (e.target.closest('a, button, .exp, .gal-grid figure, .svc-card, .faq-item')) c.classList.add('is-hover');
    });
    document.addEventListener('mouseout', e => {
      if (e.target.closest('a, button, .exp, .gal-grid figure, .svc-card, .faq-item')) c.classList.remove('is-hover');
    });
  }

  // ---------- Reveal on scroll ----------
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // ---------- GSAP hero text reveal ----------
  if (window.gsap) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray('.hero h1 .line span').forEach((el, i) => {
      gsap.to(el, { y: '0%', duration: 1.2, delay: 0.2 + i*0.1, ease: 'power3.out' });
    });
    gsap.from('.hero-meta > *', { y: 30, opacity: 0, stagger: .1, delay: .9, duration: .9, ease: 'power3.out' });
    
    // Entrance animation for nav - clearProps ensures CSS classes can take over scroll behavior
    gsap.from('.nav', { 
      y: -40, 
      opacity: 0, 
      duration: 1, 
      delay: .2, 
      ease: 'power3.out',
      onComplete: () => gsap.set('.nav', { clearProps: "all" })
    });

    // Hero parallax
    gsap.to('.hero-bg', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    // Horizontal gallery scroll
    document.querySelectorAll('.h-scroll').forEach(sec => {
      const row = sec.querySelector('.row');
      if (!row) return;
      const total = row.scrollWidth - sec.clientWidth + 80;
      gsap.to(row, { x: -total, ease: 'none', scrollTrigger: { trigger: sec, start: 'top 70%', end: ()=>'+='+total, scrub: 1 } });
    });

    // Counter animation
    document.querySelectorAll('[data-count]').forEach(el => {
      const target = +el.dataset.count;
      ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true, onEnter: () => {
        const o = { v: 0 };
        gsap.to(o, { v: target, duration: 2, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(o.v) + (el.dataset.suffix||''); } });
      }});
    });
  }

  // ---------- FAQ accordion ----------
  document.querySelectorAll('.faq-item').forEach(item => {
    item.querySelector('.q')?.addEventListener('click', () => {
      const open = item.classList.contains('open');
      item.parentElement.querySelectorAll('.faq-item').forEach(s => s.classList.remove('open'));
      if (!open) item.classList.add('open');
    });
  });

  // ---------- Service filters ----------
  document.querySelectorAll('.filters').forEach(group => {
    group.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        group.querySelectorAll('button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const f = btn.dataset.filter;
        const list = document.querySelector(group.dataset.target || '.svc-list');
        list?.querySelectorAll('[data-cat]').forEach(row => {
          row.style.display = (f === 'all' || row.dataset.cat === f) ? '' : 'none';
        });
      });
    });
  });

  // ---------- Gallery lightbox ----------
  const lb = document.querySelector('.lightbox');
  if (lb) {
    const lbImg = lb.querySelector('img');
    document.querySelectorAll('[data-lightbox]').forEach(el => {
      el.addEventListener('click', () => {
        lbImg.src = el.dataset.lightbox || el.querySelector('img')?.src;
        lb.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });
    lb.addEventListener('click', e => {
      if (e.target === lb || e.target.classList.contains('x')) {
        lb.classList.remove('open'); document.body.style.overflow = '';
      }
    });
  }

  // ---------- Toast ----------
  window.toast = (msg) => {
    let wrap = document.querySelector('.toast-wrap');
    if (!wrap) { wrap = document.createElement('div'); wrap.className = 'toast-wrap'; document.body.append(wrap); }
    const t = document.createElement('div'); t.className = 'toast';
    t.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 13l4 4L19 7"/></svg> ${msg}`;
    wrap.append(t);
    requestAnimationFrame(() => t.classList.add('show'));
    setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 500); }, 3500);
  };

  // ---------- Newsletter / contact form (demo) ----------
  document.querySelectorAll('form[data-demo]').forEach(f => {
    f.addEventListener('submit', e => {
      e.preventDefault();
      window.toast('Thank you — we\'ll be in touch soon.');
      f.reset();
    });
  });

  // ---------- Magnetic float button ----------
  const fb = document.querySelector('.float-book');
  if (fb && window.matchMedia('(pointer:fine)').matches) {
    fb.addEventListener('mousemove', e => {
      const r = fb.getBoundingClientRect();
      const mx = e.clientX - r.left - r.width/2;
      const my = e.clientY - r.top - r.height/2;
      fb.style.transform = `translate(${mx*0.25}px, ${my*0.25}px) scale(1.05)`;
    });
    fb.addEventListener('mouseleave', () => { fb.style.transform = ''; });
  }
})();