/* Cursor */
    const cursor = document.getElementById('cursor');
    const ring   = document.getElementById('cursorRing');
    let mx = 0, my = 0, rx = 0, ry = 0;
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
    function animateCursor() {
      rx += (mx - rx) * .12; ry += (my - ry) * .12;
      cursor.style.left = mx + 'px'; cursor.style.top = my + 'px';
      ring.style.left   = rx + 'px'; ring.style.top  = ry + 'px';
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    /* Navbar scroll */
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    });

    /* Mobile menu */
    function toggleMenu() {
      document.getElementById('navLinks').classList.toggle('open');
    }
    document.querySelectorAll('#navLinks a').forEach(a => {
      a.addEventListener('click', () => document.getElementById('navLinks').classList.remove('open'));
    });

    /* Scroll reveal */
    const revealEls = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), i * 80);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    revealEls.forEach(el => io.observe(el));

    /* Counter animation */
    const counters = document.querySelectorAll('.stat-num[data-target]');
    const counterIO = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = +el.dataset.target;
        const suffix = target === 98 ? '%' : target === 24 ? '/7' : '+';
        let current = 0;
        const step = Math.ceil(target / 50);
        const interval = setInterval(() => {
          current = Math.min(current + step, target);
          el.textContent = current + (current === target ? suffix : '');
          if (current >= target) clearInterval(interval);
        }, 30);
        counterIO.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach(c => counterIO.observe(c));

    /* Support panel bar fills on load */
    setTimeout(() => {
      document.querySelectorAll('.sp-bar-fill').forEach(b => {
        const w = b.style.width;
        b.style.width = '0';
        requestAnimationFrame(() => requestAnimationFrame(() => { b.style.width = w; }));
      });
    }, 900);

    /* ─── DIAGNOSTIC MODAL ─────────────────────────────────────────── */
    const diagOverlay = document.getElementById('diagOverlay');
    const diagClose   = document.getElementById('diagClose');
    const diagSubmit  = document.getElementById('diagSubmit');
    const diagForm    = document.getElementById('diagForm');
    const diagSuccess = document.getElementById('diagSuccess');
    const btnDiag     = document.getElementById('btnDiagnostico');

    function openDiag(e) {
      if (e) e.preventDefault();
      diagForm.style.display = '';
      diagSuccess.style.display = 'none';
      // reset
      ['diagNombre','diagCorreo','diagTel','diagCaptcha'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
      diagOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
      setTimeout(() => { document.getElementById('diagNombre').focus(); }, 350);
    }
    function closeDiag() {
      diagOverlay.classList.remove('open');
      document.body.style.overflow = '';
    }

    if (btnDiag) btnDiag.addEventListener('click', openDiag);
    diagClose.addEventListener('click', closeDiag);
    diagOverlay.addEventListener('click', e => { if (e.target === diagOverlay) closeDiag(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDiag(); });

    diagSubmit.addEventListener('click', () => {
      const nombre  = document.getElementById('diagNombre').value.trim();
      const correo  = document.getElementById('diagCorreo').value.trim();
      const tel     = document.getElementById('diagTel').value.trim();
      const captcha = document.getElementById('diagCaptcha').value.trim();

      if (!nombre || !correo || !tel) {
        alert('Por favor completa todos los campos obligatorios.');
        return;
      }
      if (!/^[^@]+@[^@]+\.[^@]+$/.test(correo)) {
        alert('Ingresa un correo válido.');
        return;
      }
      if (captcha !== '13') {
        alert('La respuesta al cálculo es incorrecta. Pista: 3 + 10 = ?');
        return;
      }
      // All good — show success
      diagForm.style.display = 'none';
      diagSuccess.style.display = 'block';
      setTimeout(closeDiag, 4000);
    });

    /* Metric bars animation */
    const bars = document.querySelectorAll('.metric-bar[data-width]');
    const barIO = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.width = e.target.dataset.width;
          barIO.unobserve(e.target);
        }
      });
    }, { threshold: 0.3 });
    bars.forEach(b => barIO.observe(b));