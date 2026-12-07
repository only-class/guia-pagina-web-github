(() => {
  const body = document.body;
  const progress = document.querySelector('.progress');
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const mascot = document.querySelector('.mascot');
  const motionToggle = document.querySelector('.motion-toggle');

  document.querySelector('#year').textContent = new Date().getFullYear();

  // Mobile navigation
  menuToggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  }));

  // Scroll progress and reveal-on-scroll
  const revealItems = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));

  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // Gentle mascot parallax on pointer devices
  if (window.matchMedia('(pointer:fine)').matches && mascot) {
    const hero = document.querySelector('.hero-art');
    hero.addEventListener('pointermove', event => {
      if (body.classList.contains('motion-paused')) return;
      const rect = hero.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      mascot.style.transform = `rotate(${-7 + x * 7}deg) translate(${x * 12}px, ${y * 12}px)`;
    });
    hero.addEventListener('pointerleave', () => mascot.style.transform = 'rotate(-7deg)');
  }

  // Pause all decorative motion for accessibility and comfort
  motionToggle?.addEventListener('click', () => {
    const paused = body.classList.toggle('motion-paused');
    motionToggle.setAttribute('aria-pressed', String(paused));
    motionToggle.textContent = paused ? '▶ REANUDAR MOVIMIENTO' : 'Ⅱ PAUSAR MOVIMIENTO';
  });

  // Small magnetic interaction for primary call-to-action buttons
  if (window.matchMedia('(pointer:fine)').matches) {
    document.querySelectorAll('.magnetic').forEach(button => {
      button.addEventListener('pointermove', event => {
        const r = button.getBoundingClientRect();
        const x = (event.clientX - r.left - r.width / 2) * .08;
        const y = (event.clientY - r.top - r.height / 2) * .12;
        button.style.transform = `translate(${x}px, ${y}px)`;
      });
      button.addEventListener('pointerleave', () => button.style.transform = '');
    });
  }

  // Accordion: keep one FAQ open at a time
  document.querySelectorAll('.faq details').forEach(detail => {
    detail.addEventListener('toggle', () => {
      if (detail.open) {
        document.querySelectorAll('.faq details').forEach(other => {
          if (other !== detail) other.open = false;
        });
      }
    });
  });
})();