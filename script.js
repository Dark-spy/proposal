document.getElementById('revealBtn').addEventListener('click', () => {
  document.getElementById('proposalBox').classList.remove('hidden');
});

const yesBtn = document.querySelector('.yes-btn');
const noBtn = document.getElementById('noBtn');
const finalMessage = document.getElementById('finalMessage');

yesBtn.addEventListener('click', burstHearts);

// Floating hearts animation
const canvas = document.getElementById('hearts');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const hearts = [];

// Mobile detection
const isMobile = window.innerWidth < 600;
const spawnRate = isMobile ? 900 : 300; // fewer on mobile
const maxSpeed = isMobile ? 1.2 : 2.5;
const maxSize = isMobile ? 12 : 20;

function Heart(x, y, size, speed, dx = 0, dy = -1) {
  this.x = x;
  this.y = y;
  this.size = size;
  this.speed = speed;
  this.dx = dx;
  this.dy = dy;
}

function drawHeart(x, y, size) {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.bezierCurveTo(x, y - size/2, x - size, y - size/2, x - size, y);
  ctx.bezierCurveTo(x - size, y + size/2, x, y + size, x, y + size*1.5);
  ctx.bezierCurveTo(x, y + size, x + size, y + size/2, x + size, y);
  ctx.bezierCurveTo(x + size, y - size/2, x, y - size/2, x, y);
  ctx.fillStyle = "rgba(255, 0, 100, 0.7)";
  ctx.fill();
}

function animate() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  for (let i = 0; i < hearts.length; i++) {
    let h = hearts[i];
    drawHeart(h.x, h.y, h.size);
    h.x += h.dx;
    h.y += h.dy * h.speed;
    if (h.y < -30 || h.x < -30 || h.x > canvas.width + 30) {
      hearts.splice(i, 1);
      i--;
    }
  }
  requestAnimationFrame(animate);
}

setInterval(() => {
  let x = Math.random() * canvas.width;
  let y = canvas.height + 20;
  let size = Math.random() * maxSize + 8;
  let speed = Math.random() * maxSpeed + 0.5;
  hearts.push(new Heart(x, y, size, speed));
}, spawnRate);

animate();

// Heart burst when she clicks YES
function burstHearts() {
  const burstCount = isMobile ? 20 : 50;
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;

  for (let i = 0; i < burstCount; i++) {
    const angle = (Math.PI * 2 * i) / burstCount;
    const dx = Math.cos(angle) * (Math.random() * 2 + 1);
    const dy = Math.sin(angle) * (Math.random() * 2 + 1);
    const size = Math.random() * 18 + 10;
    hearts.push(new Heart(centerX, centerY, size, 2.5, dx, dy));
  }

  setTimeout(() => {
    finalMessage.classList.remove('hidden');
  }, 800);
}

// Playful NO button (gentler on mobile)
noBtn.addEventListener('mouseover', () => {
  const offsetX = isMobile ? (Math.random() * 120 - 60) : (Math.random() * 200 - 100);
  const offsetY = isMobile ? (Math.random() * 60 - 30) : (Math.random() * 100 - 50);
  noBtn.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
  noBtn.style.transition = "transform 0.3s ease";
});

// Keep canvas responsive
window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
