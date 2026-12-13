/**
 * TSIMON.ME — TELEMETRY & INTERACTION SCRIPTS
 * Author: Thomas Mathieu Simon
 * Version: 2.0.0
 * Zero-dependency client-side telemetry and interaction utilities.
 */

document.addEventListener('DOMContentLoaded', () => {
  initUtcClock();
  initCopyButtons();
  initScrollSpy();
});

/**
 * 1. LIVE TIMEZONE TELEMETRY (La Paz, Bolivia // UTC-4)
 */
function initUtcClock() {
  const clockElement = document.getElementById('utc-clock');
  if (!clockElement) return;

  function updateClock() {
    try {
      const now = new Date();
      // Format time in America/La_Paz (UTC-4)
      const options = {
        timeZone: 'America/La_Paz',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      };
      const formatter = new Intl.DateTimeFormat([], options);
      clockElement.textContent = `${formatter.format(now)} UTC-4`;
    } catch (e) {
      // Fallback
      clockElement.textContent = 'LA PAZ [UTC-4]';
    }
  }

  updateClock();
  setInterval(updateClock, 1000);
}

/**
 * 2. ONE-CLICK CLIPBOARD COPY WITH ACCESSIBLE TOAST NOTIFICATION
 */
function initCopyButtons() {
  const copyButtons = document.querySelectorAll('[data-copy]');
  const toast = document.getElementById('toast');
  let toastTimer = null;

  copyButtons.forEach(btn => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      const textToCopy = btn.getAttribute('data-copy');
      if (!textToCopy) return;

      try {
        await navigator.clipboard.writeText(textToCopy);
        showToast(`Copied to clipboard: ${textToCopy}`);
      } catch (err) {
        // Fallback prompt if clipboard API blocked
        showToast(`Selected: ${textToCopy}`);
      }
    });
  });

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  }
}

/**
 * 3. ACCESSIBLE SCROLL SPY FOR NAVIGATION ANCHORS
 */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.top-nav-link');

  if (!sections.length || !navLinks.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
          } else {
            link.classList.remove('active');
            link.removeAttribute('aria-current');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));
}
