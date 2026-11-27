// Menu mobile
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');

// Recalcule le mode du menu quand la fenêtre change de taille ou quand les polices sont chargées
if (window.fitNav) {
  let frame;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(window.fitNav);
  });
  if (document.fonts) document.fonts.ready.then(window.fitNav);
}

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('open', !open);
  });
}

// Apparition douce des sections au défilement
const items = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -10% 0px' });
  items.forEach((el) => io.observe(el));
} else {
  items.forEach((el) => el.classList.add('in'));
}

// Bouton « Copier » (IBAN sur la page Soutenir)
document.querySelectorAll('.copy[data-copy]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      const label = btn.textContent;
      btn.textContent = btn.dataset.done;
      setTimeout(() => { btn.textContent = label; }, 2000);
    } catch (e) { /* presse-papiers indisponible : l'IBAN reste sélectionnable */ }
  });
});

// Page Amis : le bouton « Choisir » d'une formule la sélectionne dans le formulaire
const planSelect = document.getElementById('plan');
document.querySelectorAll('[data-plan]').forEach((link) => {
  link.addEventListener('click', () => { if (planSelect) planSelect.value = link.dataset.plan; });
});
