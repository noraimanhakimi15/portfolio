(() => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
      nav.classList.toggle('open', !isOpen);
    });
  }

  const filters = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('[data-category]')];
  const status = document.querySelector('#filter-status');
  if (filters.length && cards.length) {
    filters.forEach((button) => button.addEventListener('click', () => {
      const selected = button.dataset.filter;
      filters.forEach((filter) => filter.setAttribute('aria-pressed', String(filter === button)));
      let visible = 0;
      cards.forEach((card) => {
        const show = selected === 'all' || card.dataset.category === selected;
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (status) status.textContent = `Showing ${visible} ${visible === 1 ? 'project' : 'projects'}.`;
    }));
  }

  document.querySelectorAll('[data-carousel]').forEach((carousel) => {
    const slides = [...carousel.querySelectorAll('.carousel-slide')];
    const previous = carousel.querySelector('[data-prev]');
    const next = carousel.querySelector('[data-next]');
    const play = carousel.querySelector('[data-play]');
    const status = carousel.querySelector('.carousel-status');
    if (!slides.length || !previous || !next || !play || !status) return;

    let current = 0;
    let timer;
    let playing = slides.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const update = () => {
      slides.forEach((slide, index) => {
        slide.hidden = index !== current;
        slide.setAttribute('aria-hidden', String(index !== current));
      });
      status.textContent = `${current + 1} / ${slides.length}`;
    };
    if (slides.length < 2) {
      previous.disabled = true;
      next.disabled = true;
      play.disabled = true;
    }
    const stop = () => {
      window.clearInterval(timer);
      timer = undefined;
    };
    const start = () => {
      stop();
      if (playing && slides.length > 1 && !document.hidden) {
        timer = window.setInterval(() => {
          current = (current + 1) % slides.length;
          update();
        }, 5500);
      }
      play.textContent = playing ? 'Pause' : 'Play';
      play.setAttribute('aria-pressed', String(playing));
    };
    const show = (step) => {
      current = (current + step + slides.length) % slides.length;
      update();
    };

    previous.addEventListener('click', () => show(-1));
    next.addEventListener('click', () => show(1));
    play.addEventListener('click', () => {
      playing = !playing;
      start();
    });
    document.addEventListener('visibilitychange', start);
    update();
    start();
  });

  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    const message = contactForm.querySelector('#guest-message');
    const count = contactForm.querySelector('#message-count');
    if (message && count) {
      const updateCount = () => { count.textContent = `${message.value.length} / 1000`; };
      message.addEventListener('input', updateCount);
      updateCount();
    }
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;
      const data = new FormData(contactForm);
      const subject = `${data.get('subject')} — ${data.get('name')}`;
      const body = `Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`;
      window.location.href = `mailto:noraimanhakimi15@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }
})();
