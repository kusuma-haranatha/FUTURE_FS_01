// ─── CUSTOM CURSOR ───
const cursor = document.getElementById('cursor');
document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
});
document.addEventListener('mousedown', () => cursor.style.transform = 'translate(-50%,-50%) scale(0.7)');
document.addEventListener('mouseup',   () => cursor.style.transform = 'translate(-50%,-50%) scale(1)');

// ─── NAVBAR SCROLL EFFECT ───
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(10,10,15,0.97)';
  } else {
    navbar.style.background = 'rgba(10,10,15,0.85)';
  }
});

// ─── MOBILE MENU ───
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  menu.classList.toggle('open');
}

// ─── TYPED ROLE EFFECT ───
const roles = ['Full Stack Developer', 'React Developer', 'Node.js Engineer', 'Problem Solver'];
let roleIdx = 0, charIdx = 0, deleting = false;
const typedEl = document.getElementById('typedRole');

function typeRole() {
  const current = roles[roleIdx];
  if (!deleting) {
    typedEl.textContent = current.substring(0, charIdx + 1);
    charIdx++;
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeRole, 1800);
      return;
    }
  } else {
    typedEl.textContent = current.substring(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
    }
  }
  setTimeout(typeRole, deleting ? 60 : 100);
}
setTimeout(typeRole, 800);

// ─── SKILLS TAB SWITCHER ───
function showSkills(panel, btn) {
  document.querySelectorAll('.skill-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.sk-tab').forEach(b => b.classList.remove('active'));
  document.getElementById(panel).classList.add('active');
  btn.classList.add('active');
  // Animate bars on switch
  animateBars();
}

// ─── SKILL BAR ANIMATION ───
function animateBars() {
  document.querySelectorAll('.skill-panel.active .sk-fill').forEach(bar => {
    bar.classList.remove('animate');
    void bar.offsetWidth; // reflow
    bar.classList.add('animate');
  });
}

// ─── SCROLL REVEAL ───
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Also animate skill bars if section becomes visible
      if (entry.target.closest('#skills')) animateBars();
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-in, .proj-card, .mini-card, .tl-item, .ci-row, .sk-card').forEach(el => {
  if (!el.classList.contains('fade-in')) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
  }
  observer.observe(el);
});

// Override for non-.fade-in elements
const generalObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.proj-card, .mini-card, .tl-item, .ci-row, .sk-card').forEach(el => {
  generalObserver.observe(el);
});

// Trigger skill bars on page load for the initially visible panel
window.addEventListener('load', () => {
  setTimeout(animateBars, 400);
});

// ─── ACTIVE NAV HIGHLIGHT ON SCROLL ───
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let scrollY = window.scrollY + 120;
  sections.forEach(sec => {
    if (scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight) {
      document.querySelectorAll('.nav-links a').forEach(a => {
        a.style.color = '';
        if (a.getAttribute('href') === '#' + sec.id) {
          a.style.color = '#fff';
        }
      });
    }
  });
});

// ─── CONTACT FORM SUBMIT ───
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const btn = this.querySelector('.submit-btn');
  const success = document.getElementById('form-success');
  const name = document.getElementById('fname').value.trim();
  const email = document.getElementById('femail').value.trim();
  const message = document.getElementById('fmessage').value.trim();

  if (!name || !email || !message) {
    alert('Please fill in all required fields.');
    return;
  }

  btn.textContent = 'Sending...';
  btn.style.opacity = '0.7';

  // Simulate send (replace with real backend / EmailJS integration)
  setTimeout(() => {
    btn.textContent = '✅ Sent!';
    btn.style.background = '#00D9A3';
    success.style.display = 'block';
    this.reset();

    setTimeout(() => {
      btn.textContent = 'Send Message →';
      btn.style.background = '';
      btn.style.opacity = '';
      success.style.display = 'none';
    }, 4000);
  }, 1500);
});

// ─── RESUME DOWNLOAD ───
document.getElementById('dlResume').addEventListener('click', function (e) {
  e.preventDefault();
  // Replace the href with your actual PDF link, e.g.:
  // window.open('assets/AlexKumar_Resume.pdf', '_blank');
  alert('📄 Resume download will work once you add your PDF file!\n\nSteps:\n1. Add your resume PDF as "assets/AlexKumar_Resume.pdf"\n2. Replace the alert in script.js with: window.open("assets/AlexKumar_Resume.pdf", "_blank")');
});

// ─── SMOOTH SCROLL FOR ALL ANCHOR LINKS ───
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
