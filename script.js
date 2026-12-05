// Easter eggs do portfólio original, preservados e acessíveis por teclado.
document.addEventListener('keydown', function (event) {
  if (event.ctrlKey && event.key.toLowerCase() === 'm') {
    event.preventDefault();
    document.body.classList.toggle('light-mode');
    console.log('Você encontrou o tema alternativo. Curioso!!');
  }
});

const headerNome = document.querySelector('.name-easter-egg');
if (headerNome) {
  headerNome.addEventListener('click', function () {
    const alternateName = headerNome.textContent.trim() === 'Guilherme Canina';
    headerNome.textContent = alternateName ? 'Гуилхерме' : 'Guilherme Canina';
    headerNome.setAttribute('aria-pressed', String(alternateName));
    headerNome.setAttribute('aria-label', alternateName ? 'Restaurar o nome original' : 'Revelar easter egg do nome');
  });
}

const lainGif = document.createElement('img');
lainGif.id = 'lain-gif';
lainGif.alt = '';
lainGif.setAttribute('aria-hidden', 'true');
lainGif.hidden = true;
lainGif.decoding = 'async';
document.body.appendChild(lainGif);

const lainToggle = document.getElementById('lain-toggle');
if (lainToggle) {
  lainToggle.addEventListener('click', function () {
    const showLain = lainGif.hidden;
    // Carrega o GIF original só quando o easter egg é acionado.
    if (showLain && !lainGif.hasAttribute('src')) lainGif.src = 'img/lain.gif';
    lainGif.hidden = !showLain;
    lainToggle.setAttribute('aria-expanded', String(showLain));
  });
}

// Navegação interna suave. O comportamento nativo permanece se não houver destino válido.
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener('click', function (event) {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      target.addEventListener('blur', function removeTabindex() {
        target.removeAttribute('tabindex');
        target.removeEventListener('blur', removeTabindex);
      }, { once: true });
    }
  });
});

// Barra de progresso de rolagem no topo da página
const progressBar = document.getElementById('scroll-progress');
if (progressBar) {
  let progressTicking = false;
  const updateProgress = function () {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
    progressBar.style.transform = 'scaleX(' + progress + ')';
    progressTicking = false;
  };

  window.addEventListener('scroll', function () {
    if (!progressTicking) {
      window.requestAnimationFrame(updateProgress);
      progressTicking = true;
    }
  }, { passive: true });

  window.addEventListener('resize', function () {
    if (!progressTicking) {
      window.requestAnimationFrame(updateProgress);
      progressTicking = true;
    }
  }, { passive: true });

  updateProgress();
}

// Revelação suave das seções ao rolar (desativada com movimento reduzido)
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '0px 0px -40px 0px',
    threshold: 0.05
  });

  document.querySelectorAll('section:not(.intro-section)').forEach(function (section) {
    section.classList.add('reveal-on-scroll');
    section.querySelectorAll('.case-study-card, .project-card, .experience-card, .about-block, .contact-card')
      .forEach(function (item, index) {
        item.classList.add('reveal-item');
        item.style.setProperty('--i', index);
        // Terminada a entrada, a classe sai e o cartão volta às próprias transições de hover.
        item.addEventListener('transitionend', function onRevealEnd(event) {
          if (event.target === item && event.propertyName === 'opacity') {
            item.classList.remove('reveal-item');
            item.removeEventListener('transitionend', onRevealEnd);
          }
        });
      });
    revealObserver.observe(section);
  });
}

// Indicador ativo da barra de navegação durante a rolagem
if ('IntersectionObserver' in window) {
  const navLinks = document.querySelectorAll('nav a[href^="#"]');
  const navMap = new Map();
  navLinks.forEach(function (link) {
    const id = link.getAttribute('href').slice(1);
    if (id) navMap.set(id, link);
  });

  const setActive = function (link) {
    navLinks.forEach(function (item) { item.classList.remove('active'); });
    if (link) link.classList.add('active');
  };

  // A última seção é curta e pode nunca cruzar a faixa observada: no fim da página, vale o último link.
  const isAtBottom = function () {
    return window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  };

  const navObserver = new IntersectionObserver(function (entries) {
    if (isAtBottom()) return;
    entries.forEach(function (entry) {
      if (entry.isIntersecting) setActive(navMap.get(entry.target.id));
    });
  }, {
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  });

  document.querySelectorAll('section[id]').forEach(function (section) {
    navObserver.observe(section);
  });

  window.addEventListener('scroll', function () {
    if (isAtBottom() && navLinks.length) setActive(navLinks[navLinks.length - 1]);
  }, { passive: true });
}

const year = document.getElementById('current-year');
if (year) year.textContent = new Date().getFullYear();

console.log('O que você está fazendo aqui?');
