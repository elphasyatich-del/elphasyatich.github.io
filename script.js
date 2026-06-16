const themeToggle = document.getElementById('theme-toggle');
const navToggle = document.getElementById('nav-toggle');
const body = document.body;
const savedTheme = localStorage.getItem('portfolio-theme');
const revealElements = document.querySelectorAll('.reveal');

const applyTheme = (theme) => {
  body.dataset.theme = theme;
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  themeToggle.setAttribute(
    'aria-label',
    theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
  );
  localStorage.setItem('portfolio-theme', theme);
};

const initReveal = () => {
  if (!('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('active'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, observerRef) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observerRef.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  revealElements.forEach((el) => observer.observe(el));
};

const animateCounters = () => {
  document.querySelectorAll('[data-target]').forEach((counter) => {
    const target = Number(counter.dataset.target);
    const suffix = counter.dataset.suffix || '';
    const step = Math.max(1, Math.round(target / 60));
    let current = 0;

    const updateCounter = () => {
      current += step;
      if (current >= target) {
        counter.textContent = `${target}${suffix}`;
        return;
      }
      counter.textContent = `${current}${suffix}`;
      requestAnimationFrame(updateCounter);
    };

    updateCounter();
  });
};

if (savedTheme) {
  applyTheme(savedTheme);
} else {
  applyTheme('dark');
}

themeToggle.addEventListener('click', () => {
  const nextTheme = body.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);
});

navToggle.addEventListener('click', () => {
  body.classList.toggle('nav-open');
});

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    body.classList.remove('nav-open');
  });
});

window.addEventListener('load', () => {
  initReveal();
  animateCounters();
});
