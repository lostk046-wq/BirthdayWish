(function() {
  // ---------- GLOWING PARTICLES ----------
  const container = document.getElementById('glow-particles-container');
  for (let i = 0; i < 30; i++) {
    const part = document.createElement('div');
    part.className = 'glow-particle';
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    part.style.left = x + '%';
    part.style.top = y + '%';
    part.style.animationDelay = (Math.random() * 15) + 's';
    part.style.animationDuration = (12 + Math.random() * 20) + 's';
    part.style.width = (4 + Math.random() * 15) + 'px';
    part.style.height = part.style.width;
    container.appendChild(part);
  }

  // ---------- FLOATING BALLOONS (🎈) ----------
  for (let i = 0; i < 12; i++) {
    const balloon = document.createElement('div');
    balloon.className = 'balloon';
    balloon.style.left = Math.random() * 100 + '%';
    balloon.style.animationDelay = Math.random() * 10 + 's';
    balloon.style.animationDuration = (12 + Math.random() * 20) + 's';
    balloon.style.fontSize = (1.8 + Math.random() * 2) + 'rem';
    balloon.innerHTML = ['🎈','🎈','🎈','🎈'][Math.floor(Math.random()*4)]; 
    document.body.appendChild(balloon);
  }

  // ---------- SPARKLING STARS ----------
  for (let i = 0; i < 40; i++) {
    const star = document.createElement('i');
    star.className = 'star fas fa-star';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.animationDelay = Math.random() * 5 + 's';
    star.style.fontSize = (0.6 + Math.random() * 1) + 'rem';
    star.style.opacity = 0.5 + Math.random() * 0.4;
    document.body.appendChild(star);
  }

  // ---------- TYPEWRITER EFFECT ----------
  const heroText = "Happy Birthday, Riru ✨";
  const typeEl = document.getElementById('typewriter');
  let i = 0;
  function typeWriter() {
    if (i < heroText.length) {
      typeEl.innerHTML += heroText.charAt(i);
      i++;
      setTimeout(typeWriter, 100);
    }
  }
  window.addEventListener('load', typeWriter);

  // ---------- CONFETTI ON LOAD (canvas) ----------
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  let width, height;
  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const particles = [];
  for (let i = 0; i < 130; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height - height,
      size: Math.random() * 6 + 3,
      speedY: Math.random() * 3 + 2,
      speedX: Math.random() * 1 - 0.5,
      color: `hsl(${Math.random() * 60 + 280}, 70%, 80%)`, // pastel purples/pinks
    });
  }
  function drawConfetti() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.size, p.size * 0.7);
      p.y += p.speedY * 0.2; // soft fall
      p.x += p.speedX * 0.1;
      if (p.y > height) {
        p.y = -20;
        p.x = Math.random() * width;
      }
    });
    requestAnimationFrame(drawConfetti);
  }
  drawConfetti();

  // ---------- MUSIC TOGGLE ----------
  const audio = document.getElementById('bgMusic');
  const toggleBtn = document.getElementById('musicToggle');
  let musicPlaying = false;
  toggleBtn.addEventListener('click', () => {
    if (musicPlaying) {
      audio.pause();
      toggleBtn.innerHTML = '<i class="fas fa-music"></i> <span>Music off</span>';
    } else {
      audio.play().catch(e => console.log('autoplay blocked, user clicked'));
      toggleBtn.innerHTML = '<i class="fas fa-music"></i> <span>Music on</span>';
    }
    musicPlaying = !musicPlaying;
  });

  // ---------- COUNTDOWN vs CAKE ----------
  const topMagic = document.getElementById('topMagic');
  function updateTopDisplay() {
    const now = new Date();
    const midnight = new Date(now);
    midnight.setHours(24, 0, 0, 0);
    const diffMs = midnight - now;
    const isBeforeMidnight = diffMs > 0;

    if (isBeforeMidnight) {
      const hours = Math.floor(diffMs / (1000 * 60 * 60));
      const mins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((diffMs % (1000 * 60)) / 1000);
      topMagic.innerHTML = `
        <div class="countdown-box">
          <div style="font-size:1.2rem;">✨ countdown to midnight ✨</div>
          <div class="countdown-timer">${hours.toString().padStart(2,'0')}:${mins.toString().padStart(2,'0')}:${secs.toString().padStart(2,'0')}</div>
        </div>
      `;
    } else {
      topMagic.innerHTML = `
        <div class="cake-box">
          <i class="fas fa-birthday-cake" style="color:#fbc0cb;"></i>
          <span class="candle-glow"> 🕯️🕯️🕯️ </span>
          <i class="fas fa-sparkle" style="color:#ffe687;"></i>
          <div>sparkle & glow</div>
        </div>
      `;
    }
  }
  updateTopDisplay();
  setInterval(updateTopDisplay, 1000);

  // ---------- SCROLL REVEAL (cards & gallery) ----------
  const cards = document.querySelectorAll('.glass-card');
  const photos = document.querySelectorAll('.photo');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, { threshold: 0.3, rootMargin: '0px' });
  cards.forEach(c => observer.observe(c));
  photos.forEach(p => observer.observe(p));

  // ---------- SURPRISE MODAL ----------
  const modal = document.getElementById('surpriseModal');
  const surpriseBtn = document.getElementById('surpriseBtn');
  const closeModal = document.getElementById('closeModal');
  surpriseBtn.addEventListener('click', () => {
    modal.style.display = 'flex';
  });
  closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
  });
  window.addEventListener('click', (e) => {
    if (e.target === modal) modal.style.display = 'none';
  });

  // ---------- INTERACTIVE CANDLE (BLOW OFF) ----------
  const flame = document.getElementById('flame');
  const cakeMsg = document.getElementById('cakeMessage');
  flame.addEventListener('click', function(e) {
    e.stopPropagation();
    this.classList.add('hidden');
    cakeMsg.textContent = '💨 whoosh! candle blown · happy birthday 🕯️';
  });
})();