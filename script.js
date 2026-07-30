// ---------- GSAP setup ----------
gsap.registerPlugin(ScrollTrigger);

// Respect users who've asked for reduced motion
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion) {
  // Just make everything visible immediately, skip animation
  gsap.set('.hero-anim, .reveal, .reveal-stagger', { opacity: 1, visibility: 'visible' });
} else {

  // ---------- Hero entrance ----------
  gsap.set('.hero-anim', { visibility: 'visible' });

  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .from('.eyebrow', { opacity: 0, y: 16, duration: 0.5 })
    .from('.hero h1', { opacity: 0, y: 24, duration: 0.7 }, '-=0.3')
    .from('.hero-sub', { opacity: 0, y: 20, duration: 0.6 }, '-=0.4')
    .from('.hero-actions', { opacity: 0, y: 16, duration: 0.5 }, '-=0.3')
    .from('.hero-order-2', { opacity: 0, x: 30, duration: 0.7 }, '-=0.5');

  // ---------- Fade-up sections as they scroll into view ----------
  gsap.utils.toArray('.reveal').forEach((el) => {
    gsap.set(el, { visibility: 'visible' });
    gsap.from(el, {
      opacity: 0,
      y: 24,
      duration: 0.6,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    });
  });

  // ---------- Staggered groups (skill cards, journey items) ----------
  const staggerGroups = {};
  document.querySelectorAll('.reveal-stagger').forEach((el) => {
    const parentSelector = el.closest('.skills-grid') ? 'skills' : 'journey';
    if (!staggerGroups[parentSelector]) staggerGroups[parentSelector] = [];
    staggerGroups[parentSelector].push(el);
  });

  Object.values(staggerGroups).forEach((group) => {
    gsap.set(group, { visibility: 'visible' });
    gsap.from(group, {
      opacity: 0,
      y: 24,
      duration: 0.6,
      ease: 'power2.out',
      stagger: 0.15,
      scrollTrigger: {
        trigger: group[0],
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    });
  });
}

// ---------- Mobile nav toggle ----------
const hamburger = document.getElementById('hamburger');
const sheet = document.getElementById('mobileSheet');

hamburger.addEventListener('click', () => {
  const isOpen = sheet.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', String(isOpen));
});

sheet.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    sheet.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && sheet.classList.contains('open')) {
    sheet.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }
});

// ---------- Copy email button ----------
const copyEmailBtn = document.getElementById('copyEmailBtn');
const copyFeedback = document.getElementById('copyFeedback');
let feedbackTimer = null;

function showFeedback(message) {
  copyFeedback.textContent = message;
  copyFeedback.classList.add('show');
  clearTimeout(feedbackTimer);
  feedbackTimer = setTimeout(() => {
    copyFeedback.classList.remove('show');
  }, 2500);
}

copyEmailBtn.addEventListener('click', async () => {
  const email = copyEmailBtn.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    showFeedback('Email copied to clipboard — ' + email);
  } catch (err) {
    window.location.href = 'mailto:' + email;
    showFeedback('Opening your email app…');
  }
});

// ---------- Back to top button ----------
const backToTopBtn = document.getElementById('backToTopBtn');

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
