// Sign-in password toggle (if present)
;(function () {
  const toggle = document.getElementById('password-toggle');
  const input = document.getElementById('password-input');
  const icon = document.querySelector('#password-toggle .eye-icon');
  if (toggle && input && icon) {
    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      const isPwd = input.type === 'password';
      input.type = isPwd ? 'text' : 'password';
      icon.src = isPwd ? 'assets/svg/eye.svg' : 'assets/svg/eye-slash.svg';
    });
  }
})();

/* Mobile hamburger toggle */
(function () {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const cta = document.querySelector('.header-cta');
  if (!toggle || !nav) return;

  const isVisible = (el) => getComputedStyle(el).display !== 'none';

  function openMenu() {
    nav.style.display = 'block';
    // Do NOT show the header CTA separately on mobile — clone it into the nav
    if (cta) {
      const navList = nav.querySelector('ul');
      if (navList && !nav.querySelector('.nav-cta')) {
        // clone the CTA link into a nav list item
        const li = document.createElement('li');
        li.className = 'nav-cta';
        // cloneNode(true) keeps the anchor and its classes
        const cloned = cta.cloneNode(true);
        // remove original container styles that may conflict
        cloned.classList.remove('header-cta');
        li.appendChild(cloned);
        navList.appendChild(li);
      }
    }
    toggle.setAttribute('aria-expanded', 'true');
    toggle.classList.add('open');
    document.documentElement.style.overflow = 'hidden';
  }

  function closeMenu() {
    nav.style.display = 'none';
    // remove cloned CTA from nav if present
    const cloned = nav.querySelector('.nav-cta');
    if (cloned) cloned.remove();
    toggle.setAttribute('aria-expanded', 'false');
    toggle.classList.remove('open');
    document.documentElement.style.overflow = '';
  }

  // Initialize aria state
  toggle.setAttribute('aria-expanded', isVisible(nav) ? 'true' : 'false');

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isVisible(nav)) closeMenu();
    else openMenu();
  });

  // Close on escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  // Click outside to close (only when mobile hamburger is available)
  document.addEventListener('click', (e) => {
    // If the hamburger toggle is not visible (desktop), do nothing
    const toggleVisible = toggle && getComputedStyle(toggle).display !== 'none';
    if (!toggleVisible) return;

    if (!nav.contains(e.target) && !toggle.contains(e.target)) {
      if (isVisible(nav)) closeMenu();
    }
  });
})();

// Signup password toggles
;(function () {
  const pairs = [
    { btnId: 'signup-password-toggle', inputId: 'signup-password' },
    { btnId: 'signup-confirm-toggle', inputId: 'signup-confirm' }
  ];

  pairs.forEach(({ btnId, inputId }) => {
    const btn = document.getElementById(btnId);
    const inp = document.getElementById(inputId);
    const eye = btn ? btn.querySelector('.eye-icon') : null;
    if (btn && inp && eye) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const show = inp.type === 'password';
        inp.type = show ? 'text' : 'password';
        eye.src = show ? 'assets/svg/eye.svg' : 'assets/svg/eye-slash.svg';
      });
    }
  });
})();
