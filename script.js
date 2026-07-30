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

// Close mobile menu with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && sheet.classList.contains('open')) {
    sheet.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }
});

// ---------- Scroll reveal ----------
const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('in'));
}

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
    // Clipboard API unavailable — fall back to opening the mail client
    window.location.href = 'mailto:' + email;
    showFeedback('Opening your email app…');
  }
});

// ---------- Back to top button ----------
const backToTopBtn = document.getElementById('backToTopBtn');

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
