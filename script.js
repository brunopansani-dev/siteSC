/* ===== HEADER SCROLL ===== */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 50);
});

/* ===== MENU MOBILE ===== */
function toggleMenu() {
  document.getElementById('hamburger').classList.toggle('active');
  document.getElementById('mobileMenu').classList.toggle('open');
}
function closeMenu() {
  document.getElementById('hamburger').classList.remove('active');
  document.getElementById('mobileMenu').classList.remove('open');
}

/* ===== CURSOR PERSONALIZADO ===== */
const cursor = document.createElement('div');
cursor.className = 'cursor-dot';
const cursorRing = document.createElement('div');
cursorRing.className = 'cursor-ring';
document.body.appendChild(cursor);
document.body.appendChild(cursorRing);
let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;
document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursor.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
});
function animateCursor() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  cursorRing.style.transform = `translate(${ringX}px, ${ringY}px)`;
  requestAnimationFrame(animateCursor);
}
animateCursor();
document.querySelectorAll('a, button, .modalidade-card, .plano-card, .carousel-btn').forEach(el => {
  el.addEventListener('mouseenter', () => { cursor.classList.add('hover'); cursorRing.classList.add('hover'); });
  el.addEventListener('mouseleave', () => { cursor.classList.remove('hover'); cursorRing.classList.remove('hover'); });
});

/* ===== INTERSECTION OBSERVER (ANIMAÇÕES) ===== */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      if (e.target.hasAttribute('data-target')) startCounter(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.fade-up, .fade-left, .fade-right, .scale-in').forEach(el => observer.observe(el));

/* ===== CONTADORES ANIMADOS ===== */
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      document.querySelectorAll('[data-target]').forEach(startCounter);
      counterObserver.disconnect();
    }
  });
}, { threshold: 0.3 });
const countersEl = document.querySelector('.counters');
if (countersEl) counterObserver.observe(countersEl);

function startCounter(el) {
  if (el.dataset.counted) return;
  el.dataset.counted = true;
  const target = parseInt(el.getAttribute('data-target'));
  const duration = 2000;
  const start = performance.now();
  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);
    el.textContent = current;
    if (progress < 1) { requestAnimationFrame(update); }
    else { el.textContent = target + (target >= 10 ? '+' : ''); }
  }
  requestAnimationFrame(update);
}

/* ===== PARTÍCULAS HERO ===== */
(function() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W = canvas.width = window.innerWidth;
  let H = canvas.height = window.innerHeight;
  window.addEventListener('resize', () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; });

  const particles = Array.from({ length: 55 }, () => ({
    x: Math.random() * W, y: Math.random() * H,
    r: Math.random() * 1.8 + 0.4,
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.3,
    alpha: Math.random() * 0.5 + 0.1
  }));

  let mx = W / 2, my = H / 2;
  canvas.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      p.x += p.vx + (mx - W/2) * 0.00006;
      p.y += p.vy + (my - H/2) * 0.00006;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(110,250,20,${p.alpha})`;
      ctx.fill();
    });
    // Connect nearby particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i+1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(110,250,20,${0.06 * (1 - dist/100)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ===== TEXTO DIGITADO HERO ===== */
(function() {
  const el = document.getElementById('typedText');
  if (!el) return;
  const phrases = ['Emagrecer', 'Hipertrofiar', 'Ganhar saúde', 'Se superar', 'Transformar', 'Ficar em forma'];
  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function type() {
    const current = phrases[phraseIndex];
    el.textContent = current.slice(0, charIndex);

    if (!deleting) {
      if (charIndex < current.length) {
        charIndex += 1;
        setTimeout(type, 100);
      } else {
        deleting = true;
        setTimeout(type, 1500);
      }
    } else {
      if (charIndex > 0) {
        charIndex -= 1;
        setTimeout(type, 70);
      } else {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(type, 300);
      }
    }
  }

  type();
})();

/* ===== CARROSSEL ===== */
const track = document.getElementById('carouselTrack');
const cards = track ? track.querySelectorAll('.depoimento-card') : [];
const dotsContainer = document.getElementById('carouselDots');
let currentSlide = 0;
let cardsPerView = window.innerWidth < 640 ? 1 : window.innerWidth < 1024 ? 2 : 3;

function updateCardsPerView() {
  cardsPerView = window.innerWidth < 640 ? 1 : window.innerWidth < 1024 ? 2 : 3;
  cards.forEach(c => {
    c.style.flex = `0 0 calc(${100/cardsPerView}% - ${cardsPerView > 1 ? '1rem' : '0px'})`;
  });
  renderDots(); goTo(0);
}
function renderDots() {
  if (!dotsContainer) return;
  dotsContainer.innerHTML = '';
  const total = Math.ceil(cards.length / cardsPerView);
  for (let i = 0; i < total; i++) {
    const d = document.createElement('div');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    d.onclick = () => goTo(i);
    dotsContainer.appendChild(d);
  }
}
function goTo(index) {
  if (!track || cards.length === 0) return;
  const total = Math.ceil(cards.length / cardsPerView);
  currentSlide = Math.max(0, Math.min(index, total - 1));
  const cardWidth = cards[0].offsetWidth + 24;
  track.style.transform = `translateX(-${currentSlide * cardsPerView * cardWidth}px)`;
  dotsContainer && dotsContainer.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === currentSlide));
}
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
if (nextBtn) nextBtn.onclick = () => goTo(currentSlide + 1);
if (prevBtn) prevBtn.onclick = () => goTo(currentSlide - 1);
window.addEventListener('resize', updateCardsPerView);
updateCardsPerView();
setInterval(() => { if (cards.length > 0) goTo((currentSlide + 1) % Math.ceil(cards.length / cardsPerView)); }, 5000);

/* ===== HORÁRIOS - ABERTO AGORA ===== */
(function() {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  const rows = document.querySelectorAll('#horariosTable tbody tr');
  const schedule = [
    { open: null, close: null },
    { open: 6, close: 21 }, { open: 6, close: 21 }, { open: 6, close: 21 },
    { open: 6, close: 21 }, { open: 6, close: 21 }, { open: 8, close: 14 },
  ];
  const rowIndex = day === 0 ? 6 : day - 1;
  const s = schedule[day];
  const isOpen = s.open !== null && hour >= s.open && hour < s.close;
  const row = rows[rowIndex];
  if (row) {
    row.classList.add('aberto-agora');
    const badge = isOpen
      ? '<span class="badge-aberto">● Aberto agora</span>'
      : (s.open === null ? '<span class="badge-fechado">Fechado hoje</span>' : '<span class="badge-fechado">Fechado agora</span>');
    row.cells[0].innerHTML += badge;
  }
})();

/* ===== WHATSAPP CONTATO ===== */
function sendWhatsApp() {
  const name = document.getElementById('contactName').value.trim();
  const phone = document.getElementById('contactPhone').value.trim();
  const msg = document.getElementById('contactMsg').value.trim();
  let text = msg;
  if (name) text = `Olá! Meu nome é ${name}. ` + text;
  if (phone) text += ` Meu telefone: ${phone}`;
  window.open('https://wa.me/55349998808640?text=' + encodeURIComponent(text), '_blank');
}

/* ===== PARALLAX SUAVE NO HERO ===== */
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const heroContent = document.querySelector('.hero-content');
  if (heroContent && scrolled < window.innerHeight) {
    heroContent.style.transform = `translateY(${scrolled * 0.25}px)`;
    heroContent.style.opacity = 1 - scrolled / (window.innerHeight * 0.8);
  }
});

/* ===== MAGNETIC BUTTONS ===== */
document.querySelectorAll('.btn-primary, .btn-cta, .btn-plano').forEach(btn => {
  btn.addEventListener('mousemove', function(e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    this.style.transform = `translate(${x * 0.2}px, ${y * 0.3}px)`;
  });
  btn.addEventListener('mouseleave', function() {
    this.style.transform = '';
  });
});

/* ===== TILT NOS CARDS ===== */
document.querySelectorAll('.modalidade-card, .plano-card').forEach(card => {
  card.addEventListener('mousemove', function(e) {
    const rect = this.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    this.style.transform = `perspective(600px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', function() {
    this.style.transform = '';
  });
});

/* ===== SCROLL PROGRESS BAR ===== */
const progressBar = document.getElementById('scrollProgress');
if (progressBar) {
  window.addEventListener('scroll', () => {
    const total = document.body.scrollHeight - window.innerHeight;
    progressBar.style.width = (window.scrollY / total * 100) + '%';
  });
}

/* ===== SMOOTH REVEAL SEÇÃO PLANOS ===== */
const planosObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.plano-card').forEach((card, i) => {
        setTimeout(() => card.classList.add('visible'), i * 150);
      });
    }
  });
}, { threshold: 0.2 });
const planosGrid = document.querySelector('.planos-grid');
if (planosGrid) planosObserver.observe(planosGrid);