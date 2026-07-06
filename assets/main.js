/* ============================================================
   TAMCO — Shared JavaScript
   ============================================================ */

/* ===== NAV SCROLL ===== */
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 30);
});

/* ===== MOBILE NAV ===== */
function openMobileNav() {
  document.getElementById('mobile-nav-panel').classList.add('open');
  document.getElementById('mobile-nav-overlay').classList.add('open');
  document.querySelector('.hamburger').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeMobileNav() {
  document.getElementById('mobile-nav-panel').classList.remove('open');
  document.getElementById('mobile-nav-overlay').classList.remove('open');
  document.querySelector('.hamburger').classList.remove('open');
  document.body.style.overflow = '';
}

/* ===== SEARCH ===== */
const searchIndex = [
  { title: 'Home', url: '../index.html', icon: '🏠' },
  { title: 'About TAMCO', url: '../about/index.html', icon: '🌿' },
  { title: 'Our Mission', url: '../about/mission.html', icon: '🎯' },
  { title: 'Our Vision', url: '../about/vision.html', icon: '🌍' },
  { title: 'Smart Agriculture Program', url: '../programs/agriculture.html', icon: '🌾' },
  { title: 'Mangrove Restoration Program', url: '../programs/mangrove.html', icon: '🌊' },
  { title: 'Agroforestry & Forest Conservation', url: '../programs/agroforestry.html', icon: '🌳' },
  { title: 'Livelihood Support Program', url: '../programs/livelihood.html', icon: '👥' },
  { title: 'Our Impact', url: '../impact/index.html', icon: '📊' },
  { title: 'News & Events', url: '../news/index.html', icon: '📰' },
  { title: 'Contact Us', url: '../contact/index.html', icon: '📞' },
  { title: 'Donate to TAMCO', url: '../contact/index.html', icon: '❤' },
  { title: 'Volunteer with TAMCO', url: '../contact/index.html', icon: '✋' },
];
function openSearch() {
  document.getElementById('search-overlay').classList.add('open');
  document.getElementById('search-input').focus();
}
function closeSearch() {
  document.getElementById('search-overlay').classList.remove('open');
  document.getElementById('search-results').innerHTML = '';
  document.getElementById('search-input').value = '';
}
document.addEventListener('DOMContentLoaded', () => {
  const inp = document.getElementById('search-input');
  if (inp) {
    inp.addEventListener('input', function () {
      const q = this.value.toLowerCase().trim();
      const res = document.getElementById('search-results');
      if (!q) { res.innerHTML = ''; return; }
      const matches = searchIndex.filter(i => i.title.toLowerCase().includes(q));
      res.innerHTML = matches.length
        ? matches.map(m => `<div class="search-result-item" onclick="location.href='${m.url}'">${m.icon} ${m.title}</div>`).join('')
        : '<div style="color:var(--text-light);font-size:.88rem;padding:8px 0;">No results found</div>';
    });
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSearch(); });

/* ===== REVEAL ON SCROLL ===== */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
});

/* ===== COUNTER ANIMATION ===== */
function animateCounter(el, target, formatter, suffix) {
  let start = null;
  const duration = 1800;
  const step = ts => {
    if (!start) start = ts;
    const prog = Math.min((ts - start) / duration, 1);
    const ease = 1 - Math.pow(1 - prog, 3);
    el.textContent = formatter(Math.round(ease * target)) + (suffix || '');
    if (prog < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ===== FORMAT CONTENT ===== */
function formatContent(text) {
  if (!text) return '';
  if (/<\/?[a-z][\s\S]*>/i.test(text)) return text;
  const blocks = text.split(/\n\s*\n/);
  return blocks.map(block => {
    const lines = block.split('\n').map(l => l.trim()).filter(Boolean);
    if (!lines.length) return '';
    const isBullets = lines.every(l => l.startsWith('•'));
    if (isBullets) {
      return `<ul style="margin:8px 0 16px 20px;line-height:1.8;">${lines.map(l=>`<li>${l.replace(/^•\s*/,'')}</li>`).join('')}</ul>`;
    }
    if (lines.length === 1 && /:$/.test(lines[0]) && lines[0].length < 70) {
      return `<p><strong>${lines[0]}</strong></p>`;
    }
    return `<p>${lines.join('<br>')}</p>`;
  }).join('');
}

/* ===== NEWSLETTER ===== */
function subscribeNewsletter() {
  const email = document.getElementById('newsletter-email').value.trim();
  if (!email || !email.includes('@')) return;
  document.getElementById('newsletter-success').style.display = 'block';
  document.getElementById('newsletter-email').value = '';
}

/* ===== CONTACT FORM ===== */
function submitContactForm() {
  const name = document.getElementById('contact-name')?.value.trim();
  const email = document.getElementById('contact-email')?.value.trim();
  const msg = document.getElementById('contact-message')?.value.trim();
  if (!name || !email || !msg) { alert('Please fill in all fields.'); return; }
  const s = document.getElementById('form-success');
  if (s) { s.style.display = 'block'; setTimeout(() => s.style.display = 'none', 5000); }
  ['contact-name','contact-email','contact-subject','contact-message'].forEach(id => {
    const el = document.getElementById(id); if (el) el.value = '';
  });
}

/* ===== NETLIFY IDENTITY ===== */
if (window.netlifyIdentity) {
  window.netlifyIdentity.on('init', user => {
    if (!user) window.netlifyIdentity.on('login', () => { document.location.href = '/admin/'; });
  });
}
