// ═══════════════════════════════════════
// 1. STARS, PETALS & SHOOTING STARS CANVAS
// ═══════════════════════════════════════
function initStarsAndPetals() {
  const canvas = document.getElementById('stars-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);
  
  window.addEventListener('resize', () => {
    w = (canvas.width = window.innerWidth);
    h = (canvas.height = window.innerHeight);
  });
  
  const petals = [];
  const colors = [
    'rgba(253, 164, 175, 0.45)', // soft blush pink
    'rgba(251, 180, 189, 0.5)',  // pastel rose
    'rgba(253, 186, 116, 0.4)',  // soft peach
    'rgba(254, 243, 199, 0.55)', // soft ivory/cream
    'rgba(244, 63, 94, 0.25)'    // deep rose tint
  ];
  
  // Initialize Petals (drift down and sway)
  for (let i = 0; i < 45; i++) {
    petals.push({
      x: Math.random() * w,
      y: Math.random() * h - h,
      size: Math.random() * 5 + 4,
      speedY: Math.random() * 0.7 + 0.4,
      driftX: Math.random() * 0.4 - 0.2,
      phase: Math.random() * Math.PI * 2,
      freq: Math.random() * 0.01 + 0.005,
      opacity: Math.random() * 0.55 + 0.35,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * 360,
      rotSpeed: Math.random() * 1.5 - 0.75
    });
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    
    // Draw Falling Petals (Floral Theme)
    for (let i = 0; i < petals.length; i++) {
      const p = petals[i];
      p.y += p.speedY;
      p.x += p.driftX + Math.sin(p.y * p.freq + p.phase) * 0.25;
      p.rot += p.rotSpeed;
      
      // Reset if out of bounds
      if (p.y > h + 15) {
        p.y = -15;
        p.x = Math.random() * w;
      }
      
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.shadowBlur = 1.5;
      ctx.shadowColor = 'rgba(255, 182, 193, 0.2)';
      
      // Draw organic leaf/petal shape
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.quadraticCurveTo(p.size * 0.75, -p.size * 0.2, p.size * 0.2, p.size);
      ctx.quadraticCurveTo(-p.size * 0.4, p.size * 0.8, -p.size * 0.5, 0);
      ctx.quadraticCurveTo(-p.size * 0.6, -p.size * 0.8, 0, -p.size);
      ctx.fill();
      ctx.restore();
    }
    
    requestAnimationFrame(draw);
  }
  
  draw();
}


// ═══════════════════════════════════════
// 2. MOONRISE SCREEN & TIMINGS
// ═══════════════════════════════════════
window.addEventListener('DOMContentLoaded', () => {
  // Lock body scroll on initial moonrise screen
  document.body.style.overflow = 'hidden';
  
  // Trigger landing wreath growth delay
  setTimeout(() => {
    const wreath = document.getElementById('main-wreath');
    if (wreath) wreath.classList.add('risen');
  }, 350);

  setTimeout(() => {
    const btn = document.getElementById('enter-btn');
    if (btn) btn.classList.add('visible');
  }, 1800);

  initStarsAndPetals();
  initComplimentsCarousel();
});

function enterExperience() {
  const moonriseScreen = document.getElementById('moonrise-screen');
  const mainContent = document.getElementById('main-content');
  const musicContainer = document.getElementById('music-container');
  const audio = document.getElementById('bg-audio');
  
  // Fade out landing
  moonriseScreen.style.opacity = '0';
  setTimeout(() => {
    moonriseScreen.style.display = 'none';
    
    // Unlock scroll
    document.body.style.overflow = 'auto';
    
    // Show main
    mainContent.classList.remove('hidden');
    mainContent.style.opacity = '0';
    mainContent.style.transition = 'opacity 0.8s ease';
    
    // Frame request delay for smooth fade
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        mainContent.style.opacity = '1';
        initReveal();
        startCountdown();
        loadRSVPs();
      });
    });
    
    // Play Nasheed background audio automatically
    if (musicContainer && audio) {
      musicContainer.classList.remove('hidden');
      audio.play().then(() => {
        // Autoplay successful
        document.getElementById('music-icon-play').classList.remove('hidden');
        document.getElementById('music-icon-mute').classList.add('hidden');
      }).catch(err => {
        // Browser blocked autoplay, keep muted icon
        console.log("Autoplay blocked by browser. User interaction needed.");
        document.getElementById('music-icon-play').classList.add('hidden');
        document.getElementById('music-icon-mute').classList.remove('hidden');
      });
    }
    
  }, 800);
}

// ═══════════════════════════════════════
// 3. BACKGROUND MUSIC CONTROLS
// ═══════════════════════════════════════
function toggleMusic() {
  const audio = document.getElementById('bg-audio');
  const playIcon = document.getElementById('music-icon-play');
  const muteIcon = document.getElementById('music-icon-mute');
  
  if (audio.paused) {
    audio.play();
    playIcon.classList.remove('hidden');
    muteIcon.classList.add('hidden');
  } else {
    audio.pause();
    playIcon.classList.add('hidden');
    muteIcon.classList.remove('hidden');
  }
}

// ═══════════════════════════════════════
// 4. COUNTDOWN TIMERS
// ═══════════════════════════════════════
function startCountdown() {
  const targetDate = new Date('2026-11-22T09:00:00');
  
  function tick() {
    const diff = targetDate - new Date();
    if (diff <= 0) {
      ['days','hours','minutes','seconds'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = '00';
      });
      return;
    }
    
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000)  / 60000);
    const s = Math.floor((diff % 60000)    / 1000);
    
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    
    if (daysEl) daysEl.textContent = String(d).padStart(2, '0');
    if (hoursEl) hoursEl.textContent = String(h).padStart(2, '0');
    if (minutesEl) minutesEl.textContent = String(m).padStart(2, '0');
    if (secondsEl) secondsEl.textContent = String(s).padStart(2, '0');
  }
  
  tick();
  setInterval(tick, 1000);
}

// ═══════════════════════════════════════
// 5. SCROLL REVEAL OBSERVER
// ═══════════════════════════════════════
function initReveal() {
  const elements = document.querySelectorAll('.reveal');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  
  elements.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 60}ms`;
    observer.observe(el);
  });
}

// ═══════════════════════════════════════
// 6. COMPLIMENTS INFINITE CAROUSEL
// ═══════════════════════════════════════
function initComplimentsCarousel() {
  const track = document.getElementById('compliments-track');
  if (!track) return;
  
  const names = [
    "Neenu", "Minna", "Moly", "Doly", "Cheriyappu", "Munna", 
    "Molty", "Sanu", "Sonu", "Monu", "Sunu", "Manu", "Jinu", 
    "Shami", "Kuttu", "Niya", "Sharbu", "Inni", "Ponnu", "Appu"
  ];
  
  // Format with diamond separators
  const namesStr = names.map(n => `<span>${n}</span>`).join(' <span style="color:var(--lavender);margin:0 10px;">✦</span> ');
  
  // Duplicate names to ensure seamless infinite looping marquee
  track.innerHTML = namesStr + ' <span style="color:var(--lavender);margin:0 10px;">✦</span> ' + namesStr;
}

// ═══════════════════════════════════════
// 7. MASONRY GALLERY FILTER
// ═══════════════════════════════════════
function filterGallery(category) {
  // Update active buttons
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(btn => {
    const isMatching = btn.getAttribute('onclick').includes(category);
    btn.classList.toggle('active', isMatching);
  });

  const items = document.querySelectorAll('.masonry-item');
  items.forEach(item => {
    if (category === 'all') {
      item.style.display = 'inline-block';
      setTimeout(() => { item.style.opacity = '1'; item.style.transform = 'scale(1)'; }, 10);
    } else {
      const isMatching = item.classList.contains(category);
      if (isMatching) {
        item.style.display = 'inline-block';
        setTimeout(() => { item.style.opacity = '1'; item.style.transform = 'scale(1)'; }, 10);
      } else {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.9)';
        setTimeout(() => { item.style.display = 'none'; }, 300);
      }
    }
  });
}

// ═══════════════════════════════════════
// 8. LIGHTBOX STORIES
// ═══════════════════════════════════════
const galleryImages = [
  { src: 'galary/photo1.JPG', cap: 'Engagement Easel' },
  { src: 'galary/photo2.JPG', cap: 'Ayisha' },
  { src: 'galary/photo3.JPG?v=2', cap: 'Together' },
  { src: 'galary/photo4.JPG', cap: 'Walking Together' },
  { src: 'galary/photo5.JPG', cap: 'Bound Forever' },
  { src: 'galary/photo6.JPG', cap: 'Shabin' },
  { src: 'galary/photo11.JPG', cap: 'Engagement Ceremony' },
  { src: 'galary/FD FILMS (3).jpeg', cap: 'Loving Glance' }
];
let lightboxIndex = 0;

function openLightbox(index) {
  lightboxIndex = index;
  const lightbox = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  const cap = document.getElementById('lightbox-caption');
  
  img.src = galleryImages[lightboxIndex].src;
  cap.textContent = galleryImages[lightboxIndex].cap;
  
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  lightbox.classList.remove('active');
  document.body.style.overflow = 'auto';
}

function changeLightboxImage(dir, event) {
  if (event) event.stopPropagation();
  lightboxIndex = (lightboxIndex + dir + galleryImages.length) % galleryImages.length;
  const img = document.getElementById('lightbox-img');
  const cap = document.getElementById('lightbox-caption');
  
  img.src = galleryImages[lightboxIndex].src;
  cap.textContent = galleryImages[lightboxIndex].cap;
}

// Close lightbox on key triggers
document.addEventListener('keydown', (e) => {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox.classList.contains('active')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') changeLightboxImage(-1);
  if (e.key === 'ArrowRight') changeLightboxImage(1);
});

// ═══════════════════════════════════════
// 9. RSVP MULTI-STEP WIZARD & CONFETTI
// ═══════════════════════════════════════
let wizardAttendance = 'yes';
let wizardStep = 1;

function handleAttendanceChange(val) {
  wizardAttendance = val;
  const group = document.getElementById('w-guest-count-group');
  if (val === 'no') {
    group.style.opacity = '0.35';
    group.style.pointerEvents = 'none';
    document.getElementById('w-guests').value = '1';
  } else {
    group.style.opacity = '1';
    group.style.pointerEvents = 'auto';
  }
}

function nextWizardStep(step) {
  // Hide current step panel
  document.getElementById(`step-panel-${wizardStep}`).classList.remove('active');
  
  // Show new step panel
  wizardStep = step;
  document.getElementById(`step-panel-${wizardStep}`).classList.add('active');
  
  // Update tracker indicator dots
  updateWizardIndicator();
}

function prevWizardStep(step) {
  document.getElementById(`step-panel-${wizardStep}`).classList.remove('active');
  wizardStep = step;
  document.getElementById(`step-panel-${wizardStep}`).classList.add('active');
  updateWizardIndicator();
}

function updateWizardIndicator() {
  // Update indicator active classes
  document.getElementById('dot-1').classList.toggle('active', wizardStep === 1);
  document.getElementById('dot-1').classList.toggle('completed', wizardStep > 1);
  
  document.getElementById('line-1').classList.toggle('active', wizardStep > 1);
  
  document.getElementById('dot-2').classList.toggle('active', wizardStep === 2);
  document.getElementById('dot-2').classList.toggle('completed', wizardStep > 2);
  
  document.getElementById('line-2').classList.toggle('active', wizardStep > 2);
  
  document.getElementById('dot-3').classList.toggle('active', wizardStep === 3);
}

function validateStep2() {
  const nameInput = document.getElementById('w-name');
  if (!nameInput.value.trim()) {
    nameInput.style.borderColor = 'var(--danger)';
    nameInput.focus();
    return;
  }
  nameInput.style.borderColor = '';
  nextWizardStep(3);
}

function submitWizard() {
  const name = document.getElementById('w-name').value.trim();
  const wishes = document.getElementById('w-wishes').value.trim();
  const guests = wizardAttendance === 'yes' ? document.getElementById('w-guests').value : '0';
  
  const rsvpEntry = {
    name,
    attendance: wizardAttendance,
    guests,
    wishes,
    timestamp: new Date().toLocaleString()
  };
  
  rsvps.push(rsvpEntry);
  localStorage.setItem('wedding_rsvp_list', JSON.stringify(rsvps));
  
  // Update indicator dots for completion
  document.getElementById('dot-3').classList.add('completed');
  
  // Transition success panel
  nextWizardStep(4);
  
  // Customize success greetings based on attending/declined choices
  const msgEl = document.getElementById('w-success-message');
  if (wizardAttendance === 'yes') {
    msgEl.textContent = "We look forward to celebrating with you!";
  } else {
    msgEl.textContent = "Thank you for sending your warm prayers and blessings!";
  }
  
  // Trigger Canvas Confetti
  triggerConfetti();
  renderRSVPs();
}

// ═══════════════════════════════════════
// 10. CANVAS CONFETTI SIMULATION
// ═══════════════════════════════════════
let confettiAnimationId = null;

function triggerConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  let w = (canvas.width = canvas.parentElement.offsetWidth);
  let h = (canvas.height = canvas.parentElement.offsetHeight);
  
  const particles = [];
  const colors = ['#fda4af', '#fecdd3', '#fef08a', '#fed7aa', '#bfdbfe'];
  
  // Spawn particles
  for (let i = 0; i < 70; i++) {
    particles.push({
      x: w / 2,
      y: h / 2 - 20,
      vx: Math.random() * 8 - 4,
      vy: Math.random() * -10 - 4,
      size: Math.random() * 5 + 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1.0,
      decay: Math.random() * 0.015 + 0.01
    });
  }
  
  if (confettiAnimationId) cancelAnimationFrame(confettiAnimationId);
  
  function draw() {
    ctx.clearRect(0, 0, w, h);
    let alive = false;
    
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.22; // gravity pull
      p.life -= p.decay;
      
      if (p.life > 0) {
        alive = true;
        ctx.fillStyle = p.color;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.globalAlpha = p.life;
        ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size);
        ctx.restore();
      }
    }
    
    if (alive) {
      confettiAnimationId = requestAnimationFrame(draw);
    } else {
      ctx.clearRect(0, 0, w, h);
    }
  }
  
  draw();
}

// ═══════════════════════════════════════
// 11. GUEST DATABASE STORAGE (ADMIN VIEW)
// ═══════════════════════════════════════
let rsvps = [];

function loadRSVPs() {
  const stored = localStorage.getItem('wedding_rsvp_list');
  if (stored) {
    try {
      rsvps = JSON.parse(stored);
    } catch(e) {
      rsvps = [];
    }
  }
  renderRSVPs();
}

function renderRSVPs() {
  const listEl = document.getElementById('rsvp-list');
  if (!listEl) return;
  if (rsvps.length === 0) {
    listEl.innerHTML = '<p style="color:var(--text-muted);font-style:italic;">No RSVPs submitted yet.</p>';
    return;
  }
  
  listEl.innerHTML = rsvps.map((entry, index) => {
    const attendingLabel = entry.attendance === 'yes' ? `Attending (${entry.guests} guests)` : 'Blessings Sent';
    const color = entry.attendance === 'yes' ? 'var(--lavender)' : 'var(--text-muted)';
    return `
      <div class="rsvp-item">
        <div class="rsvp-item-header">
          <span>${entry.name}</span>
          <span style="color: ${color}; font-size: 11px; text-transform: uppercase;">${attendingLabel}</span>
        </div>
        ${entry.wishes ? `<div class="rsvp-item-wishes">"${entry.wishes}"</div>` : ''}
        <div style="font-size: 9px; color: var(--text-muted); margin-top: 6px; text-align: right;">${entry.timestamp}</div>
      </div>
    `;
  }).join('');
}

function toggleAdminPanel() {
  const panel = document.getElementById('rsvp-admin-panel');
  panel.classList.toggle('hidden');
  if (!panel.classList.contains('hidden')) {
    panel.scrollIntoView({ behavior: 'smooth' });
  }
}

function clearRSVPs() {
  if (confirm('Are you sure you want to clear all guest responses?')) {
    rsvps = [];
    localStorage.removeItem('wedding_rsvp_list');
    renderRSVPs();
  }
}
