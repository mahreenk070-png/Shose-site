 /* Sticky nav shadow */
  window.addEventListener('scroll', () => {
    document.getElementById('mainNav').classList.toggle('scrolled', window.scrollY > 8);
  });

  /* Mobile menu */
  function toggleMob() {
    document.getElementById('mobMenu').classList.toggle('open');
  }

  /* Scroll reveal */
  const rvObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.rv').forEach(el => rvObs.observe(el));

  /* Wishlist */
  document.querySelectorAll('.p-wish').forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      const ic = this.querySelector('i');
      ic.classList.toggle('bi-heart');
      ic.classList.toggle('bi-heart-fill');
      this.style.color = ic.classList.contains('bi-heart-fill') ? 'var(--accent)' : '';
    });
  });

  //********** shop ************
  /* Sticky shadow */
  window.addEventListener('scroll', () => {
    document.getElementById('mainNav').classList.toggle('scrolled', window.scrollY > 8);
  });

  /* Mobile menu */
  function toggleMob() { document.getElementById('mobMenu').classList.toggle('open'); }

  /* Filter tabs */
  function setTab(el) {
    document.querySelectorAll('.ftab').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
  }

  /* Cart drawer */
  function openCart() {
    document.getElementById('cDrawer').classList.add('open');
    document.getElementById('cOverlay').classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeCart() {
    document.getElementById('cDrawer').classList.remove('open');
    document.getElementById('cOverlay').classList.remove('open');
    document.body.style.overflow = '';
  }



  /* Wishlist */
  document.querySelectorAll('.p-wish').forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      const ic = this.querySelector('i');
      ic.classList.toggle('bi-heart');
      ic.classList.toggle('bi-heart-fill');
      this.style.color = ic.classList.contains('bi-heart-fill') ? 'var(--accent)' : '';
    });
  });

  /* Add to cart feedback */
  document.querySelectorAll('.p-actions a:first-child').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const orig = this.textContent;
      this.textContent = '✓ Added';
      setTimeout(() => { this.textContent = orig; }, 1400);
    });
  });

  

  