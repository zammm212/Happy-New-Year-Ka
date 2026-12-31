const pages = [...document.querySelectorAll('.page')];
const music = document.getElementById('bgMusic');
const musicControl = document.getElementById('musicControl');
const musicToggleButton = document.getElementById('musicToggle');
const musicLabel = document.getElementById('musicLabel');
let currentPage = 0;
let musicStarted = false;

function showPage(index) {
  if (index < 0 || index >= pages.length) return;
  pages[currentPage].classList.remove('active');
  currentPage = index;
  pages[currentPage].classList.add('active');
  const message = pages[currentPage].querySelector('.message');
  if (message) message.scrollTop = 0;
}
function startWebsite() {
  showPage(1);
  musicControl.hidden = false;
  music.play().then(() => {
    musicStarted = true;
    updateMusicUI();
  }).catch(() => {
    musicLabel.textContent = 'Tap ♫ for music';
    musicStarted = false;
  });
}
function nextPage() { showPage(Math.min(currentPage + 1, pages.length - 1)); }
function prevPage() { showPage(Math.max(currentPage - 1, 0)); }
function restartWebsite() { showPage(0); }
function toggleMusic() {
  if (music.paused) {
    music.play().then(() => { musicStarted = true; updateMusicUI(); }).catch(() => {
      musicLabel.textContent = 'Music unavailable';
    });
  } else {
    music.pause();
    musicStarted = false;
    updateMusicUI();
  }
}
function updateMusicUI() {
  musicToggleButton.textContent = music.paused ? '♫' : 'Ⅱ';
  musicLabel.textContent = music.paused ? 'Music off' : 'Music on';
}

// Subtle floating particles
const canvas = document.getElementById('sparkles');
const ctx = canvas.getContext('2d');
let particles = [];
function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  canvas.style.width = innerWidth + 'px';
  canvas.style.height = innerHeight + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  particles = Array.from({length: Math.min(65, Math.floor(innerWidth / 18))}, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: Math.random() * 1.5 + .4,
    speed: Math.random() * .28 + .08,
    alpha: Math.random() * .45 + .15
  }));
}
function drawParticles() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  for (const p of particles) {
    p.y -= p.speed;
    if (p.y < -5) { p.y = innerHeight + 5; p.x = Math.random() * innerWidth; }
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(232, 213, 168, ${p.alpha})`;
    ctx.fill();
  }
  requestAnimationFrame(drawParticles);
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();
drawParticles();

// Keyboard navigation
document.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight' && currentPage > 0 && currentPage < pages.length - 1) nextPage();
  if (event.key === 'ArrowLeft' && currentPage > 0) prevPage();
});
