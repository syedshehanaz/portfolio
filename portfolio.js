// Wait until DOM is parsed (defer is used in HTML)
(function () {
  // NAV INTERSECTION OBSERVER (active link highlight)
  const links = Array.from(document.querySelectorAll('.nav a'));
  const sections = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  if (sections.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const id = '#' + entry.target.id;
        const link = links.find(a => a.getAttribute('href') === id);
        if (entry.isIntersecting) {
          links.forEach(l => l.classList.remove('active'));
          link?.classList.add('active');
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px', threshold: 0.01 });
    sections.forEach(s => io.observe(s));
  }

  // SKILL BARS - animate when in view
  const skillsWrap = document.getElementById('skillbar');
  if (skillsWrap) {
    const fill = () => {
      skillsWrap.querySelectorAll('i[data-value]').forEach(i => {
        const v = parseInt(i.dataset.value, 10) || 0;
        i.style.width = v + '%';
      });
    };
    const skillIO = new IntersectionObserver((entries) => {
      if (entries[0] && entries[0].isIntersecting) {
        fill();
        skillIO.disconnect();
      }
    }, { threshold: 0.2 });
    skillIO.observe(skillsWrap);
  }

  // PORTFOLIO FILTER
  const grid = document.getElementById('portfoliogrid');
  const filters = document.getElementById('filters');
  if (filters && grid) {
    filters.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-filter]');
      if (!btn) return;
      filters.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      grid.querySelectorAll('.tile').forEach(t => {
        t.style.display = (f === 'all' || t.dataset.cat === f) ? '' : 'none';
      });
    });
  }

  // LIGHTBOX (dialog)
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbTitle = document.getElementById('lbTitle');
  const lbClose = document.getElementById('lbClose');
  if (grid && lb) {
    grid.addEventListener('click', (e) => {
      const tile = e.target.closest('.tile');
      if (!tile) return;
      const img = tile.querySelector('img');
      lbImg.src = img.src;
      lbImg.alt = img.alt || '';
      lbTitle.textContent = tile.querySelector('.cap').textContent || 'Preview';
      if (typeof lb.showModal === 'function') lb.showModal(); else lb.style.display = 'block';
    });
    lbClose?.addEventListener('click', () => {
      if (typeof lb.close === 'function') lb.close(); else lb.style.display = 'none';
    });
  }

  // COUNTERS animate on view
  const counters = document.querySelectorAll('.count');
  const statEl = document.getElementById('stats');
  if (statEl && counters.length) {
    const animate = (el, end) => {
      const start = 0;
      const dur = 1200;
      const t0 = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        const ease = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(start + (end - start) * ease);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const statIO = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          counters.forEach(c => {
            // allow values like "150" or "150+" — extract number
            const raw = c.dataset.target || c.getAttribute('data-target') || '';
            const num = parseInt(raw.replace(/\D/g, ''), 10) || 0;
            animate(c, num);
          });
          statIO.disconnect();
        }
      });
    }, { threshold: 0.3 });
    statIO.observe(statEl);
  }

  // CONTACT FORM - front-end validation only (demo)
  const form = document.getElementById('contactForm');
  const formMsg = document.getElementById('formMsg');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = (fd.get('name') || '').toString().trim();
      const email = (fd.get('email') || '').toString().trim();
      const message = (fd.get('message') || '').toString().trim();
      if (!name || !email || !message) {
        formMsg.textContent = 'Please fill all fields.';
        return;
      }
      if (!/.+@.+\..+/.test(email)) {
        formMsg.textContent = 'Please enter a valid email.';
        return;
      }
      form.reset();
      formMsg.textContent = 'Thanks — demo response received. Connect a backend to actually send messages.';
    });
  }

  // YEAR in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

})();
