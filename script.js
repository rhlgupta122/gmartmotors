const root = document.documentElement;
root.classList.add('js');

const mobileToggle = document.querySelector('[data-mobile-toggle]');
const mobileNav = document.querySelector('[data-mobile-nav]');
const header = document.querySelector('.site-header');

const closeMobileNav = () => {
  if (mobileNav) mobileNav.hidden = true;
  mobileToggle?.setAttribute('aria-expanded', 'false');
  mobileToggle?.querySelector('.sr-only')?.replaceChildren('Open navigation menu');
};

mobileToggle?.addEventListener('click', () => {
  const expanded = mobileToggle.getAttribute('aria-expanded') === 'true';
  mobileToggle.setAttribute('aria-expanded', String(!expanded));
  mobileToggle.querySelector('.sr-only')?.replaceChildren(expanded ? 'Open navigation menu' : 'Close navigation menu');
  if (mobileNav) mobileNav.hidden = expanded;
});

mobileNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMobileNav);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobileToggle?.getAttribute('aria-expanded') === 'true') {
    closeMobileNav();
    mobileToggle.focus();
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth >= 1020) closeMobileNav();
});

window.addEventListener('scroll', () => {
  if (!header) return;
  header.classList.toggle('is-scrolled', window.scrollY > 10);
}, { passive: true });

const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add('is-visible'));
}
