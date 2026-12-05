// Kenan İtik · Proje Kitapları — sayfa davranışları (metinler HTML'de durur, burada dil yok)
{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Üst şerit: fotoğrafın üstünde saydam, aşağı inince koyu
  const top = $('#top');
  const onScroll = () => top.classList.toggle('solid', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Telefon menüsü
  const menuBtn = $('.menu-btn');
  const setMenu = (open) => {
    document.body.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  menuBtn.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $$('.nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  // Menüde bulunulan bölüm
  const links = $$('.nav a[href^="#"]:not(.btn)');
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a) => a.toggleAttribute('aria-current', a.getAttribute('href') === '#' + en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('.nav a[href^="#"]').forEach((a) => { const el = document.getElementById(a.getAttribute('href').slice(1)); if (el) spy.observe(el); });

  // Galeri: kaydırılabilir sayfalar, oklar, küçük resimler, klavye
  const track = $('#track');
  if (track) {
    const slides = $$('.slide', track);
    const thumbs = $$('#thumbs button');
    const cur = $('#cur'), capText = $('#capText'), bar = $('#bar');
    const prev = $('#prev'), next = $('#next');
    const pad = (n) => String(n).padStart(2, '0');
    let index = 0;

    const go = (i) => {
      i = Math.max(0, Math.min(slides.length - 1, i));
      index = i;
      track.scrollTo({ left: slides[i].offsetLeft - track.offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    };
    const update = () => {
      const i = Math.round(track.scrollLeft / track.clientWidth);
      index = Math.max(0, Math.min(slides.length - 1, i));
      cur.textContent = pad(index + 1);
      capText.textContent = slides[index].dataset.cap;
      bar.style.setProperty('--p', ((index + 1) / slides.length * 100) + '%');
      prev.disabled = index === 0;
      next.disabled = index === slides.length - 1;
      thumbs.forEach((t, k) => t.toggleAttribute('aria-current', k === index));
      const t = thumbs[index];
      if (t) t.parentElement.scrollTo({ left: t.offsetLeft - t.parentElement.clientWidth / 2 + t.clientWidth / 2, behavior: 'smooth' });
    };
    let raf;
    track.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }, { passive: true });
    prev.addEventListener('click', () => go(index - 1));
    next.addEventListener('click', () => go(index + 1));
    thumbs.forEach((t, k) => t.addEventListener('click', () => go(k)));
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
    });
    addEventListener('resize', () => go(index));
    update();
  }

  // Büyük görüntü
  const box = $('#lightbox');
  if (box && typeof box.showModal === 'function') {
    const img = $('img', box);
    $$('[data-full]').forEach((btn) => btn.addEventListener('click', () => {
      img.src = btn.dataset.full;
      img.alt = ($('img', btn) || {}).alt || '';
      box.showModal();
      $('.pan', box).scrollLeft = 0;
    }));
    box.addEventListener('click', (e) => { if (e.target === box || e.target.closest('[data-close]')) box.close(); });
  }

  // Bölümler görünür olunca yumuşakça belirir
  const rv = $$('.rv');
  if ('IntersectionObserver' in window) {
    const seen = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); seen.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rv.forEach((el, i) => { el.style.transitionDelay = (i % 3) * 80 + 'ms'; seen.observe(el); });
  } else {
    rv.forEach((el) => el.classList.add('in'));
  }
  window.__siteReady = true;
}
