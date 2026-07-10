/* ============================================
   CYBERSECURITY PORTFOLIO - INTERACTIVE SCRIPTS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ==================== LOADING SCREEN ====================
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 1800);
  });

  // Fallback: hide loader after 3 seconds regardless
  setTimeout(() => {
    loader.classList.add('hidden');
  }, 3000);

  // ==================== CUSTOM CURSOR ====================
  const cursorDot = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');

  if (window.innerWidth > 768) {
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = mouseX - 4 + 'px';
      cursorDot.style.top = mouseY - 4 + 'px';
    });

    // Smooth ring follow
    function animateCursorRing() {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      cursorRing.style.left = ringX - 20 + 'px';
      cursorRing.style.top = ringY - 20 + 'px';
      requestAnimationFrame(animateCursorRing);
    }
    animateCursorRing();

    // Hover effect on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .skill-card, .project-card, .service-card, input, textarea, select');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
    });
  }

  // ==================== PARTICLE BACKGROUND ====================
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.speedY = (Math.random() - 0.5) * 0.5;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.color = Math.random() > 0.7 ? 'rgba(197, 255, 65,' : 'rgba(0, 229, 255,';
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color + this.opacity + ')';
      ctx.fill();
    }
  }

  // Create particles
  const particleCount = Math.min(80, Math.floor(window.innerWidth / 20));
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 150) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(197, 255, 65, ${0.06 * (1 - distance / 150)})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    connectParticles();
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  // ==================== NAVBAR ====================
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');
  const sections = document.querySelectorAll('section[id]');
  const hamburger = document.getElementById('nav-hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  // Scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active link highlight
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // Smooth scroll
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }

      // Close mobile menu
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // Hamburger menu toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
  });

  // ==================== SCROLL REVEAL ANIMATIONS ====================
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ==================== COUNTER ANIMATION ====================
  const statNumbers = document.querySelectorAll('.stat-number[data-count]');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'));
        let count = 0;
        const duration = 2000;
        const increment = target / (duration / 16);

        const timer = setInterval(() => {
          count += increment;
          if (count >= target) {
            count = target;
            clearInterval(timer);
          }
          el.innerHTML = Math.floor(count) + '<span class="accent">+</span>';
        }, 16);

        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => counterObserver.observe(el));

  // ==================== PROFICIENCY BAR ANIMATION ====================
  const proficiencyBars = document.querySelectorAll('.proficiency-fill');

  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.getAttribute('data-width');
        setTimeout(() => {
          bar.style.width = width;
        }, 300);
        barObserver.unobserve(bar);
      }
    });
  }, { threshold: 0.5 });

  proficiencyBars.forEach(bar => barObserver.observe(bar));

  // ==================== PORTFOLIO FILTER ====================
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        const isVisible = filter === 'all' || category.includes(filter);
        
        if (isVisible) {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.8)';
          card.style.display = '';
          
          setTimeout(() => {
            card.style.transition = 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.transition = 'all 0.3s ease';
          card.style.opacity = '0';
          card.style.transform = 'scale(0.8)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // ==================== TERMINAL TYPING EFFECT ====================
  const commands = [
    { cmd: 'whoami', output: '> cybersecurity_student' },
    { cmd: 'cat skills.txt', output: '> Penetration Testing, Network Security, Digital Forensics' },
    { cmd: 'nmap -sV target.com', output: '> Scanning... 3 open ports found' },
    { cmd: 'python3 exploit.py', output: '> [+] Vulnerability identified. Report generated.' },
    { cmd: 'hashcat -m 0 hash.txt', output: '> [+] Hash cracked successfully!' },
  ];

  const typedCommand = document.getElementById('typed-command');
  const terminalOutput = document.getElementById('terminal-output');
  const typingCursor = document.getElementById('typing-cursor');
  let currentCommandIndex = 0;

  function typeCommand(cmd, callback) {
    let i = 0;
    typedCommand.textContent = '';
    terminalOutput.textContent = '';
    typingCursor.style.display = 'inline-block';

    function typeChar() {
      if (i < cmd.length) {
        typedCommand.textContent += cmd[i];
        i++;
        setTimeout(typeChar, 50 + Math.random() * 80);
      } else {
        typingCursor.style.display = 'none';
        setTimeout(callback, 400);
      }
    }
    typeChar();
  }

  function showOutput(output, callback) {
    terminalOutput.textContent = '';
    let i = 0;
    function typeOutput() {
      if (i < output.length) {
        terminalOutput.textContent += output[i];
        i++;
        setTimeout(typeOutput, 20);
      } else {
        setTimeout(callback, 2000);
      }
    }
    typeOutput();
  }

  function runTerminalLoop() {
    const { cmd, output } = commands[currentCommandIndex];
    typeCommand(cmd, () => {
      showOutput(output, () => {
        currentCommandIndex = (currentCommandIndex + 1) % commands.length;
        runTerminalLoop();
      });
    });
  }

  // Start terminal when it comes into view
  const terminalEl = document.querySelector('.terminal');
  if (terminalEl) {
    const terminalObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          runTerminalLoop();
          terminalObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    terminalObserver.observe(terminalEl);
  }

  // ==================== SCROLL TO TOP ====================
  const scrollTopBtn = document.getElementById('scroll-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ==================== CONTACT FORM ====================
  const contactForm = document.getElementById('contact-form');
  const formSubmitBtn = document.getElementById('form-submit');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validate reCAPTCHA
    const recaptchaResponse = typeof grecaptcha !== 'undefined' ? grecaptcha.getResponse() : '';
    if (!recaptchaResponse) {
      const captchaGroup = document.querySelector('.captcha-group');
      if (captchaGroup) {
        captchaGroup.style.border = '1px solid var(--accent-orange)';
        captchaGroup.style.borderRadius = '8px';
        captchaGroup.style.padding = '8px';
        const note = captchaGroup.querySelector('.captcha-note');
        if (note) {
          note.style.color = 'var(--accent-orange)';
          note.textContent = '⚠ Please complete the CAPTCHA before sending.';
        }
      }
      return;
    }

    // Reset CAPTCHA warning styles
    const captchaGroup = document.querySelector('.captcha-group');
    if (captchaGroup) {
      captchaGroup.style.border = '';
      captchaGroup.style.padding = '';
      const note = captchaGroup.querySelector('.captcha-note');
      if (note) {
        note.style.color = '';
        note.textContent = 'Please complete the CAPTCHA above to send your message.';
      }
    }
    
    const originalText = formSubmitBtn.innerHTML;
    formSubmitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>&nbsp; Sending...';
    formSubmitBtn.disabled = true;

    const formData = new FormData(contactForm);

    fetch('https://formsubmit.co/ajax/userafdal@gmail.com', {
      method: 'POST',
      headers: {
        'Accept': 'application/json'
      },
      body: formData
    })
    .then(response => response.json())
    .then(data => {
      formSubmitBtn.innerHTML = '<i class="fas fa-check"></i>&nbsp; Message Sent!';
      formSubmitBtn.style.background = '#27c93f';

      setTimeout(() => {
        formSubmitBtn.innerHTML = originalText;
        formSubmitBtn.style.background = '';
        formSubmitBtn.disabled = false;
        contactForm.reset();
        if (typeof grecaptcha !== 'undefined') grecaptcha.reset();
      }, 3000);
    })
    .catch(error => {
      console.error('Error:', error);
      formSubmitBtn.innerHTML = '<i class="fas fa-exclamation-triangle"></i>&nbsp; Error';
      formSubmitBtn.style.background = '#f44336';
      
      setTimeout(() => {
        formSubmitBtn.innerHTML = originalText;
        formSubmitBtn.style.background = '';
        formSubmitBtn.disabled = false;
        if (typeof grecaptcha !== 'undefined') grecaptcha.reset();
      }, 3000);
    });
  });

  // ==================== TILT EFFECT ON CARDS ====================
  if (window.innerWidth > 768) {
    const tiltCards = document.querySelectorAll('.skill-card, .project-card, .service-card');

    tiltCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'all 0.5s ease';
      });

      card.addEventListener('mouseenter', () => {
        card.style.transition = 'none';
      });
    });
  }

  // ==================== MAGNETIC BUTTONS ====================
  if (window.innerWidth > 768) {
    const magneticBtns = document.querySelectorAll('.btn, .social-link, .nav-cta');

    magneticBtns.forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  // ==================== PARALLAX ON HERO IMAGE ====================
  const heroImage = document.querySelector('.hero-image-wrapper');
  if (heroImage && window.innerWidth > 768) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      const rate = scrolled * 0.15;
      heroImage.style.transform = `translateY(${rate}px)`;
    });
  }

  // ==================== GLITCH TEXT EFFECT ON HOVER ====================
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle) {
    heroTitle.addEventListener('mouseenter', () => {
      heroTitle.style.textShadow = `
        2px 0 var(--accent-cyan),
        -2px 0 var(--accent-orange),
        0 2px var(--accent-lime)
      `;
      setTimeout(() => {
        heroTitle.style.textShadow = '';
      }, 200);
    });
  }

  // ==================== SMOOTH SECTION TRANSITIONS ====================
  // Add gradient overlay between sections
  const sectionDividers = document.querySelectorAll('.section-divider');
  sectionDividers.forEach(divider => {
    divider.style.opacity = '0';
    divider.style.transition = 'opacity 1s ease';
    
    const dividerObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
        }
      });
    }, { threshold: 0.5 });
    
    dividerObserver.observe(divider);
  });

  // ==================== PROJECT MODAL LOGIC ====================
  const projectModal = document.getElementById('project-modal');
  const closeModalBtn = document.getElementById('close-modal');
  const projectLinks = document.querySelectorAll('.project-link');

  const modalImage = document.getElementById('modal-image');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalDescription = document.getElementById('modal-description');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalTech = document.getElementById('modal-tech');
  const modalHighlightsSection = document.getElementById('modal-highlights-section');
  const modalGithubSection = document.getElementById('modal-github-section');
  const modalGithub = document.getElementById('modal-github');

  function openModal(card) {
    // Get data from the clicked card
    const imageSrc = card.querySelector('.project-image img').getAttribute('src');
    const category = card.querySelector('.project-category').textContent;
    const title = card.querySelector('h3').textContent;
    const description = card.querySelector('p').textContent;
    
    const highlightsContainer = card.querySelector('.project-highlights');
    const techContainer = card.querySelector('.project-tech');
    const githubUrl = card.getAttribute('data-github');

    // Populate the modal
    modalImage.setAttribute('src', imageSrc);
    modalCategory.textContent = category;
    modalTitle.textContent = title;
    modalDescription.textContent = description;
    
    if (highlightsContainer) {
      modalHighlights.innerHTML = highlightsContainer.innerHTML;
      modalHighlightsSection.style.display = 'block';
    } else {
      modalHighlightsSection.style.display = 'none';
    }
    
    if (techContainer) {
      modalTech.innerHTML = techContainer.innerHTML;
    }

    if (githubUrl) {
      modalGithub.setAttribute('href', githubUrl);
      modalGithubSection.style.display = 'block';
    } else {
      modalGithubSection.style.display = 'none';
    }

    // Show modal
    projectModal.classList.add('show');
    document.body.style.overflow = 'hidden'; // Prevent scrolling in background
  }

  function closeModal() {
    projectModal.classList.remove('show');
    document.body.style.overflow = '';
  }

  projectLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      // Find the parent project card
      const card = e.target.closest('.project-card');
      if (card) openModal(card);
    });
  });

  closeModalBtn.addEventListener('click', closeModal);

  // Close modal when clicking outside the content
  window.addEventListener('click', (e) => {
    if (e.target === projectModal) {
      closeModal();
    }
  });
  
  // Close modal on Escape key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal.classList.contains('show')) {
      closeModal();
    }
  });

});
