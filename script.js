/* ===== HEADER SCROLL ===== */
window.addEventListener('scroll', () => {
  document.getElementById('header').classList.toggle('scrolled', window.scrollY > 50);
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

/* ===== INTERSECTION OBSERVER (ANIMAÇÕES) ===== */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      if (e.target.hasAttribute('data-target')) startCounter(e.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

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
  const target = parseInt(el.getAttribute('data-target'));
  const duration = 1800;
  const start = performance.now();
  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target) + (progress < 1 ? '' : (target >= 100 ? '+' : target === 10 ? '+' : ''));
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target + (target >= 100 ? '+' : target >= 10 ? '+' : '');
  }
  requestAnimationFrame(update);
}

/* ===== CARROSSEL ===== */
const track = document.getElementById('carouselTrack');
const cards = track.querySelectorAll('.depoimento-card');
const dotsContainer = document.getElementById('carouselDots');
let currentSlide = 0;
let cardsPerView = window.innerWidth < 640 ? 1 : window.innerWidth < 1024 ? 2 : 3;

function updateCardsPerView() {
  cardsPerView = window.innerWidth < 640 ? 1 : window.innerWidth < 1024 ? 2 : 3;
  cards.forEach(c => {
    c.style.flex = `0 0 calc(${100/cardsPerView}% - ${cardsPerView > 1 ? '1rem' : '0px'})`;
  });
  renderDots();
  goTo(0);
}

function renderDots() {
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
  const total = Math.ceil(cards.length / cardsPerView);
  currentSlide = Math.max(0, Math.min(index, total - 1));
  const cardWidth = cards[0].offsetWidth + 24;
  track.style.transform = `translateX(-${currentSlide * cardsPerView * cardWidth}px)`;
  dotsContainer.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === currentSlide));
}

document.getElementById('nextBtn').onclick = () => goTo(currentSlide + 1);
document.getElementById('prevBtn').onclick = () => goTo(currentSlide - 1);
window.addEventListener('resize', updateCardsPerView);
updateCardsPerView();
setInterval(() => goTo((currentSlide + 1) % Math.ceil(cards.length / cardsPerView)), 5000);

/* ===== HORÁRIOS - ABERTO AGORA ===== */
(function() {
  const now = new Date();
  const day = now.getDay(); // 0=dom, 1=seg...6=sab
  const hour = now.getHours();
  const rows = document.querySelectorAll('#horariosTable tbody tr');
  const schedule = [
    { open: null, close: null },   // dom - fechado
    { open: 6, close: 21 },        // seg
    { open: 6, close: 21 },        // ter
    { open: 6, close: 21 },        // qua
    { open: 6, close: 21 },        // qui
    { open: 6, close: 21 },        // sex
    { open: 8, close: 14 },        // sab
  ];
  const rowIndex = day === 0 ? 6 : day - 1;
  const s = schedule[day];
  const isOpen = s.open !== null && hour >= s.open && hour < s.close;
  const row = rows[rowIndex];
  if (row) {
    row.classList.add('aberto-agora');
    const badge = isOpen
      ? '<span class="badge-aberto">Aberto agora</span>'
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
  window.open('https://wa.me/5534996948490?text=' + encodeURIComponent(text), '_blank');
}
