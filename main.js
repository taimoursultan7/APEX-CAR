document.addEventListener('DOMContentLoaded', () => {
  // --- 1. active navigation path tracker ---
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-link');
  
  let pageFound = false;
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (currentPath.includes(href) && href !== 'index.html') {
      link.classList.add('active');
      pageFound = true;
    } else {
      link.classList.remove('active');
    }
  });
  
  // fallback to home page if path matches index or is empty
  if (!pageFound && (currentPath === '/' || currentPath.endsWith('index.html') || currentPath.endsWith('html%20projects/') || currentPath.endsWith('html%20projects/index.html'))) {
    const homeLink = document.querySelector('a[href="index.html"]');
    if (homeLink) homeLink.classList.add('active');
  }

  // --- 2. custom premium canvas world map (for contact page) ---
  const mapCanvas = document.getElementById('worldMapCanvas');
  if (mapCanvas) {
    initFuturisticMap(mapCanvas);
  }

  // --- 3. contact form interactive validation ---
  const contactForm = document.getElementById('apexContactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // select input elements
      const nameVal = document.getElementById('contactName').value.trim();
      const emailVal = document.getElementById('contactEmail').value.trim();
      const topicVal = document.getElementById('contactTopic').value;
      const detailVal = document.getElementById('contactDetail').value.trim();
      
      if (!nameVal || !emailVal || !detailVal) {
        showToast('Please fill in all required fields.', 'error');
        return;
      }
      
      // simulate professional email submission and show gorgeous alert toast
      showToast(`Thank you, ${nameVal}! Your query about "${topicVal}" has been received.`, 'success');
      contactForm.reset();
    });
  }
});

// --- 4. notification toast function ---
function showToast(message, type = 'success') {
  // check if toast already exists, remove it
  const existingToast = document.querySelector('.notification');
  if (existingToast) {
    existingToast.remove();
  }

  // create toast element
  const toast = document.createElement('div');
  toast.className = `notification`;
  
  // dynamic icon based on state
  const svgMarkup = type === 'success' 
    ? `<svg class="notification-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>`
    : `<svg class="notification-icon" style="fill: #ff4a4a;" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>`;
  
  toast.innerHTML = `
    ${svgMarkup}
    <span class="notification-text" style="${type === 'error' ? 'color: #ff4a4a;' : ''}">${message}</span>
  `;
  
  document.body.appendChild(toast);
  
  // animate show
  setTimeout(() => {
    toast.classList.add('show');
  }, 100);
  
  // animate hide
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 500);
  }, 4500);
}

// --- 5. premium world map visualizer ---
function initFuturisticMap(canvas) {
  const ctx = canvas.getContext('2d');
  let animationId;
  
  // resize canvas to container wrapper
  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
  }
  resize();
  window.addEventListener('resize', resize);
  
  // dealer node coordinates (percentage of width/height relative to map coordinates)
  // x: 0-100 (West to East), y: 0-100 (North to South)
  const globalhubs = [
    { name: 'Silicon Valley', x: 18, y: 35, glow: 1.0 },
    { name: 'London HQ', x: 47, y: 28, glow: 0.8 },
    { name: 'Monaco Showroom', x: 50, y: 34, glow: 1.2 },
    { name: 'Munich Engineering', x: 51, y: 30, glow: 0.9 },
    { name: 'Dubai Atelier', x: 63, y: 44, glow: 1.1 },
    { name: 'Tokyo Studio', x: 83, y: 38, glow: 1.0 }
  ];
  
  // random particle stars in map atmosphere
  const backgroundParticles = [];
  for (let i = 0; i < 40; i++) {
    backgroundParticles.push({
      x: Math.random(),
      y: Math.random(),
      size: Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.5 + 0.1,
      speed: Math.random() * 0.005 + 0.001
    });
  }
  
  // world map outline simulation points (highly-stylized tech nodes coordinates for high-end look)
  const mapPoints = [];
  const rows = 25;
  const cols = 50;
  
  // mathematical model approximation of earth's landmass (so we generate a realistic grid world map!)
  function isLand(x, y) {
    // simplified projection model of global continents
    // North America
    if (x > 10 && x < 28 && y > 20 && y < 50) {
      if (x > 22 && y > 40) return false; // Gulf of Mexico cut
      return true;
    }
    // South America
    if (x > 22 && x < 35 && y > 50 && y < 85) {
      if (x > 30 && y > 75) return false;
      return true;
    }
    // Greenland
    if (x > 32 && x < 42 && y > 8 && y < 18) return true;
    // Eurasia (Europe + Asia)
    if (x > 45 && x < 88 && y > 15 && y < 55) {
      if (x > 58 && x < 68 && y > 48) return false; // India cut
      if (x > 75 && y > 50) return false; // SE Asia archipelagoes
      return true;
    }
    // Africa
    if (x > 44 && x < 59 && y > 35 && y < 78) {
      if (x > 54 && y > 60) return x < 57; // Horn of Africa cut
      return true;
    }
    // Australia
    if (x > 76 && x < 88 && y > 62 && y < 82) return true;
    
    // Islands (Japan, UK, Madagascar, etc.)
    if (x > 82 && x < 86 && y > 28 && y < 35) return true; // Japan
    if (x > 44 && x < 48 && y > 24 && y < 29) return true; // UK
    if (x > 58 && x < 61 && y > 68 && y < 76) return true; // Madagascar
    
    return false;
  }
  
  // initialize map dots
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const pctX = (c / cols) * 100;
      const pctY = (r / rows) * 100;
      if (isLand(pctX, pctY)) {
        mapPoints.push({
          px: pctX / 100,
          py: pctY / 100,
          baseAlpha: Math.random() * 0.35 + 0.15,
          glowPhase: Math.random() * Math.PI
        });
      }
    }
  }

  let waveRadius = 0;
  
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // 1. Draw elegant carbon grid background
    ctx.strokeStyle = 'rgba(223, 177, 91, 0.025)';
    ctx.lineWidth = 1;
    const gridSize = 40;
    for (let x = 0; x < canvas.width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }
    
    // 2. Draw moving background atmospheric stars
    backgroundParticles.forEach(p => {
      p.alpha += p.speed;
      if (p.alpha > 0.6 || p.alpha < 0.1) {
        p.speed = -p.speed;
      }
      ctx.fillStyle = `rgba(223, 177, 91, ${p.alpha})`;
      ctx.beginPath();
      ctx.arc(p.x * canvas.width, p.y * canvas.height, p.size, 0, Math.PI * 2);
      ctx.fill();
    });
    
    // 3. Draw Stylized Continent Nodes (glowing grid)
    mapPoints.forEach(pt => {
      pt.glowPhase += 0.02;
      const pulse = Math.sin(pt.glowPhase) * 0.15;
      const currentAlpha = Math.max(0.08, pt.baseAlpha + pulse);
      
      const x = pt.px * canvas.width;
      const y = pt.py * canvas.height;
      
      ctx.fillStyle = `rgba(155, 164, 180, ${currentAlpha})`; // modern titanium silver dot
      ctx.beginPath();
      ctx.arc(x, y, 2, 0, Math.PI * 2);
      ctx.fill();
    });
    
    // 4. Draw connecting technology lines between hubs
    ctx.strokeStyle = 'rgba(223, 177, 91, 0.08)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    const monaco = globalhubs.find(h => h.name === 'Monaco Showroom');
    if (monaco) {
      const mx = (monaco.x / 100) * canvas.width;
      const my = (monaco.y / 100) * canvas.height;
      
      globalhubs.forEach(hub => {
        if (hub.name !== 'Monaco Showroom') {
          const hx = (hub.x / 100) * canvas.width;
          const hy = (hub.y / 100) * canvas.height;
          ctx.moveTo(mx, my);
          ctx.lineTo(hx, hy);
        }
      });
    }
    ctx.stroke();
    
    // 5. Animate pulsating connection wave from London/Monaco
    waveRadius += 1.5;
    if (waveRadius > canvas.width * 0.6) {
      waveRadius = 0;
    }
    
    if (monaco) {
      const mx = (monaco.x / 100) * canvas.width;
      const my = (monaco.y / 100) * canvas.height;
      ctx.strokeStyle = `rgba(223, 177, 91, ${Math.max(0, 1 - waveRadius / (canvas.width * 0.6)) * 0.15})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(mx, my, waveRadius, 0, Math.PI * 2);
      ctx.stroke();
    }
    
    // 6. Draw pulsating gold hub markers & custom tooltips on hover
    const time = Date.now() * 0.003;
    globalhubs.forEach(hub => {
      const hx = (hub.x / 100) * canvas.width;
      const hy = (hub.y / 100) * canvas.height;
      
      // outer golden glow pulse
      const pulseSize = 10 + Math.sin(time * 1.5) * 4;
      const pulseAlpha = 0.4 - Math.sin(time * 1.5) * 0.15;
      
      ctx.fillStyle = `rgba(223, 177, 91, ${pulseAlpha})`;
      ctx.beginPath();
      ctx.arc(hx, hy, pulseSize, 0, Math.PI * 2);
      ctx.fill();
      
      // inner glowing node core
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = 'var(--accent-gold)';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(hx, hy, 4, 0, Math.PI * 2);
      ctx.fill();
      
      // reset shadow settings
      ctx.shadowBlur = 0;
      
      // label text below the node
      ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
      ctx.font = 'bold 9px Outfit, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(hub.name.toUpperCase(), hx, hy + 16);
    });
    
    animationId = requestAnimationFrame(draw);
  }
  
  // start animation loop
  draw();
}
