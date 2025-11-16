// Global helpers used by all pages

// Theme toggle (light/dark) saved in localStorage
(function themeInit(){
  const root = document.documentElement;
  const btns = document.querySelectorAll('#themeToggle');
  const stored = localStorage.getItem('theme');
  if(stored === 'dark') root.classList.add('dark');
  function toggle(){
    const isDark = root.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    btns.forEach(b=> b.textContent = isDark ? '☀️' : '🌙');
  }
  btns.forEach(b=> b.addEventListener('click', toggle));
  // set initial icon
  btns.forEach(b=> b.textContent = root.classList.contains('dark') ? '☀️' : '🌙');
})();

// Mobile menu toggle (simple)
(function mobileMenu(){
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.getElementById('mainNav');
  if(!menuBtn || !nav) return;
  menuBtn.addEventListener('click', ()=>{
    const visible = nav.style.display === 'flex';
    nav.style.display = visible ? '' : 'flex';
    nav.style.flexDirection = 'column';
    nav.style.position = 'absolute';
    nav.style.right = '18px';
    nav.style.top = '64px';
    nav.style.background = 'linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))';
    nav.style.padding = '10px';
    nav.style.borderRadius = '8px';
  });
})();

// IntersectionObserver pour apparitions animées
(function revealOnScroll(){
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(ent=>{
      if(ent.isIntersecting) {
        ent.target.classList.add('visible');
        obs.unobserve(ent.target);
      }
    });
  }, {threshold: 0.12});
  document.querySelectorAll('.animate').forEach(el => obs.observe(el));
})();

// Active nav link highlight (based on pathname)
(function highlightNav(){
  const links = document.querySelectorAll('.nav-link');
  const path = location.pathname.split('/').pop() || 'index.html';
  links.forEach(a=>{
    const href = a.getAttribute('href');
    if(href === path) a.classList.add('active');
  });
})();

// Footer year
(function yearFill(){
  const years = ['year','year-2','year-3','year-4','year-5'];
  years.forEach(id=>{
    const el = document.getElementById(id);
    if(el) el.textContent = new Date().getFullYear();
  });
})();

// Projects injection (used on projets.html)
(function projectsInject(){
  if(!document.getElementById('projectsGrid')) return;
  const projects = [
    { titre: "Portfolio (projet de cours)", desc: "Site responsive, formulaire validé, design accessible.", img: "images/projet-portfolio.jpg", url: "#" },
    { titre: "Mini-formulaire JS", desc: "Validation client, messages d'erreur clairs.", img: "images/projet-form.jpg", url: "#" },
    { titre: "Mise en page Grid/Flex", desc: "Exercices de layout pour apprendre Flexbox et Grid.", img: "images/projet-layout.jpg", url: "#" },
  ];
  const container = document.getElementById('projectsGrid');
  projects.forEach(p=>{
    const card = document.createElement('article');
    card.className = 'project-card animate';
    card.innerHTML = `
      <div class="project-thumb"><img src="${p.img}" alt="${p.titre}" loading="lazy" onerror="this.onerror=null;this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2296%22 height=%2264%22><rect width=%2296%22 height=%2264%22 fill=%22%23eef4ff%22/></svg>';"></div>
      <div class="project-meta">
        <div class="title">${p.titre}</div>
        <div class="desc">${p.desc}</div>
        <div style="margin-top:8px"><a href="${p.url}" class="small-link">Voir →</a></div>
      </div>`;
    container.appendChild(card);
  });
})();

// Contact form validation (used on contact.html)
(function contactForm(){
  const form = document.getElementById('contactForm');
  if(!form) return;
  const status = document.getElementById('formStatus');
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    status.textContent = '';
    const nom = form.nom.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    if(!nom || !email || !message){
      status.textContent = 'Merci de remplir tous les champs obligatoires.';
      status.style.color = 'crimson';
      if(!nom) form.nom.focus();
      else if(!email) form.email.focus();
      else form.message.focus();
      return;
    }
    const emailOK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if(!emailOK){
      status.textContent = "L'adresse email semble invalide.";
      status.style.color = 'crimson';
      form.email.focus();
      return;
    }
    // Simulation d'envoi (à remplacer par fetch si back-end disponible)
    status.style.color = 'green';
    status.textContent = 'Message envoyé — simulation réussie. Merci !';
    form.reset();
    setTimeout(()=> status.textContent = '', 5000);
  });
})();
