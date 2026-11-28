/* ============================================================
   Archival & Quill Studio — interactions
   ============================================================ */
(function () {
  'use strict';

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  /* ---------- 1. Header state ---------- */
  const header = $('#header');
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('is-stuck', window.scrollY > 12);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 2. Mobile navigation ---------- */
  const burger = $('#burger');
  const nav = $('#nav');

  const closeNav = () => {
    if (!nav || !burger) return;
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
    document.body.style.overflow = '';
  };

  if (burger && nav) {
    burger.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.style.overflow = open ? 'hidden' : '';
    });

    $$('.nav a').forEach((link) => link.addEventListener('click', closeNav));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeNav();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 900) closeNav();
    });
  }

  /* ---------- 3. Scroll reveal ---------- */
  const revealEls = $$('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- 4. FAQ accordion ---------- */
  const faqItems = $$('.faq__item');

  faqItems.forEach((item) => {
    const btn = $('.faq__q', item);
    if (!btn) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      faqItems.forEach((other) => {
        other.classList.remove('is-open');
        const otherBtn = $('.faq__q', other);
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------- 5. Gallery lightbox ---------- */
  const lightbox = $('#lightbox');
  const lightboxImg = $('#lightboxImg');
  const lightboxClose = $('#lightboxClose');
  let lastFocused = null;

  const openLightbox = (src, alt) => {
    if (!lightbox || !lightboxImg) return;
    lastFocused = document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = alt || 'Enlarged product photograph';
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    if (lightboxClose) lightboxClose.focus();
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  };

  $$('.gallery__item').forEach((item) => {
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');

    const img = $('img', item);
    const label = img ? img.alt : '';

    item.addEventListener('click', () => openLightbox(item.dataset.full, label));
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(item.dataset.full, label);
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && lightbox.classList.contains('is-open')) {
      closeLightbox();
    }
  });

  /* ---------- 6. Preselect product from "Order" links ---------- */
  const productSelect = $('#product');

  $$('[data-product]').forEach((link) => {
    link.addEventListener('click', () => {
      if (!productSelect) return;
      const wanted = link.dataset.product.replace(/&amp;/g, '&').trim().toLowerCase();
      const options = Array.from(productSelect.options);
      const match = options.find(
        (opt) => opt.value.toLowerCase() === wanted || opt.textContent.trim().toLowerCase() === wanted
      );
      if (match) productSelect.value = match.value || match.textContent;
    });
  });

  /* ---------- 7. Order form ---------- */
  const form = $('#orderForm');
  const status = $('#formStatus');

  const setStatus = (message, isError) => {
    if (!status) return;
    status.textContent = message;
    status.classList.add('is-visible');
    status.classList.toggle('is-error', Boolean(isError));
  };

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = $('#name').value.trim();
      const email = $('#email').value.trim();
      const phone = $('#phone').value.trim();
      const product = $('#product').value;
      const quantity = $('#quantity').value.trim();
      const deadline = $('#deadline').value;
      const message = $('#message').value.trim();

      if (!name || !email || !product || !message) {
        setStatus('Please complete your name, email, product and design details so we can quote accurately.', true);
        const firstEmpty = [['#name', name], ['#email', email], ['#product', product], ['#message', message]]
          .find(([, val]) => !val);
        if (firstEmpty) $(firstEmpty[0]).focus();
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        setStatus('That email address does not look quite right — please check it.', true);
        $('#email').focus();
        return;
      }

      const lines = [
        'New quote request — Archival & Quill Studio',
        '',
        'Name: ' + name,
        'Email: ' + email,
        'Phone: ' + (phone || '—'),
        'Product: ' + product,
        'Quantity: ' + (quantity || '—'),
        'Needed by: ' + (deadline || '—'),
        '',
        'Design details:',
        message,
      ];

      const subject = 'Quote request: ' + product + (quantity ? ' (' + quantity + ' pcs)' : '');
      const mailto = 'mailto:hello@archivalandquill.studio?subject=' +
        encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));

      window.location.href = mailto;

      setStatus(
        'Thank you, ' + name.split(' ')[0] + '. Your email app is opening with the request ready to send. If nothing happens, message us directly at hello@archivalandquill.studio.',
        false
      );

      form.reset();
    });
  }

  /* ---------- 8. Footer year ---------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
