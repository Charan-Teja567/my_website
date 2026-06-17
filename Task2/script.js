/* =========================================
   CANDEUR CRESCENT — script.js
   ========================================= */

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ===== MOBILE MENU =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});

// ===== ACTIVE NAV ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-link');

const observerNav = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.35 });

sections.forEach(s => observerNav.observe(s));

// ===== FLOOR PLAN TOGGLE =====
function showPlan(type) {
  const masterContent = document.getElementById('masterPlanContent');
  const towerContent = document.getElementById('towerPlanContent');
  const masterBtn = document.getElementById('masterPlanBtn');
  const towerBtn = document.getElementById('towerPlanBtn');

  if (type === 'master') {
    masterContent.style.display = 'block';
    towerContent.style.display = 'none';
    masterBtn.classList.add('active');
    towerBtn.classList.remove('active');
  } else {
    towerContent.style.display = 'block';
    masterContent.style.display = 'none';
    towerBtn.classList.add('active');
    masterBtn.classList.remove('active');
  }
}

// ===== AMENITY TAB SWITCH =====
function switchAmenity(type, btn) {
  document.querySelectorAll('.amenity-tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  const outdoor = document.getElementById('outdoorGrid');
  const club = document.getElementById('clubhouseGrid');

  if (type === 'outdoor') {
    outdoor.style.display = 'grid';
    club.style.display = 'none';
  } else {
    club.style.display = 'grid';
    outdoor.style.display = 'none';
  }
}

// ===== AMENITY NAV (pagination) =====
let amenityPage = 0;
const amenitiesPerPage = 18;

function scrollAmenities(dir) {
  const grid = document.getElementById('outdoorGrid');
  const items = grid.querySelectorAll('.amenity-item');
  const total = items.length;
  const maxPage = Math.ceil(total / amenitiesPerPage) - 1;

  amenityPage = Math.max(0, Math.min(amenityPage + dir, maxPage));

  items.forEach((item, i) => {
    item.style.display = (i >= amenityPage * amenitiesPerPage && i < (amenityPage + 1) * amenitiesPerPage) ? 'flex' : 'none';
  });
}

// ===== GALLERY TOGGLE =====
function switchGallery(type, btn) {
  document.querySelectorAll('.gallery-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  const video = document.getElementById('videoGallery');
  const image = document.getElementById('imageGallery');

  if (type === 'video') {
    video.style.display = 'grid';
    image.style.display = 'none';
  } else {
    image.style.display = 'grid';
    video.style.display = 'none';
  }
}

function slideGallery(dir) {
  // Future enhancement: scroll through gallery cards
  console.log('Gallery slide:', dir);
}

// ===== LIGHTBOX (Floor Plans) =====
function openLightbox(el) {
  const img = el.querySelector('img');
  const src = img ? img.src : '';
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

// ===== VIDEO MODAL =====
function openVideo(url) {
  document.getElementById('videoFrame').src = url + '?autoplay=1';
  document.getElementById('videoModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeVideo() {
  document.getElementById('videoFrame').src = '';
  document.getElementById('videoModal').classList.remove('open');
  document.body.style.overflow = '';
}

// ===== IMAGE LIGHTBOX =====
function openImgLightbox(el) {
  document.getElementById('lightboxImg').src = el.src;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

// Close lightbox on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeLightbox();
    closeVideo();
  }
});

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll(
  '.about-grid, .about-text, .tower-card, .amenity-item, .spec-card, .gallery-card, .nbh-col, .contact-detail, .contact-form-wrap, .hero-stats, .stat-pill'
);

revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

// ===== CONTACT FORM =====
function submitForm(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.btn-submit');
  const orig = btn.textContent;
  btn.textContent = 'Message Sent! ✓';
  btn.style.background = '#4CAF50';
  btn.style.color = '#fff';
  setTimeout(() => {
    btn.textContent = orig;
    btn.style.background = '';
    btn.style.color = '';
    e.target.reset();
  }, 3000);
}

// ===== SMOOTH ANCHOR SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offsetTop = target.offsetTop - 68;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  });
});

// ===== COUNTER ANIMATION (Hero Stats) =====
function animateCounter(el, target, suffix) {
  let current = 0;
  const step = target / 50;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Number.isInteger(target) ? Math.round(current) : current.toFixed(1);
  }, 30);
}

const statNums = document.querySelectorAll('.stat-num');
let statsAnimated = false;

const statsObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !statsAnimated) {
    statsAnimated = true;
    const targets = [5.5, 5, 5, 62000, 10.1];
    statNums.forEach((el, i) => {
      const rawText = el.textContent.replace(/[^0-9.]/g, '');
      animateCounter(el, targets[i], '');
    });
  }
}, { threshold: 0.5 });

if (document.querySelector('.hero-stats')) {
  statsObserver.observe(document.querySelector('.hero-stats'));
}

console.log('%c🏢 Candeur Crescent | Developed with ❤', 'font-size:14px; color:#C8A96E; font-weight:bold;');
