// Menú móvil
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    const open = navLinks.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
}

// Smooth scroll para anclas internas
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      navLinks?.classList.remove('is-open');
      menuBtn?.setAttribute('aria-expanded', 'false');
    }
  });
});

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => entry.target.classList.toggle('is-visible', entry.isIntersecting));
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Copiar email al portapapeles al hacer ctrl/cmd + clic
function copyEmail(e) {
  if (e.metaKey || e.ctrlKey) {
    e.preventDefault();
    const email = e.currentTarget.textContent.trim();
    navigator.clipboard?.writeText(email);
    e.currentTarget.classList.add('copied');
    setTimeout(() => e.currentTarget.classList.remove('copied'), 1200);
  }
}
document.getElementById('emailLink')?.addEventListener('click', copyEmail);
document.getElementById('emailLinkFooter')?.addEventListener('click', copyEmail);

// Lightbox simple para la galería
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lightboxImg');
const lbClose = document.getElementById('lightboxClose');

document.querySelectorAll('[data-lightbox]').forEach(img => {
  img.style.cursor = 'zoom-in';
  img.addEventListener('click', () => {
    lbImg.src = img.src;
    lb.setAttribute('aria-hidden', 'false');
  });
});
lbClose?.addEventListener('click', () => lb.setAttribute('aria-hidden', 'true'));
lb?.addEventListener('click', (e) => {
  if (e.target === lb) lb.setAttribute('aria-hidden', 'true');
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') lb.setAttribute('aria-hidden', 'true');
});

// Simulación de suscripción
let usuarioSuscrito = true; // Cambia a false para ocultar comentarios

document.querySelectorAll(".comments-section").forEach(section => {
  if (!usuarioSuscrito) {
    section.innerHTML = "<p style='color:#ccc;'>Solo usuarios suscritos pueden comentar.</p>";
  } else {
    let btn = section.querySelector(".send-comment");
    let textarea = section.querySelector("textarea");
    let list = section.querySelector(".comments-list");

    btn.addEventListener("click", () => {
      if (textarea.value.trim() !== "") {
        let comment = document.createElement("p");
        comment.textContent = textarea.value;
        comment.style.borderBottom = "1px dashed #00ff00";
        comment.style.padding = "5px 0";
        list.appendChild(comment);
        textarea.value = "";
      }
    });
  }
});

// Gestión de proyectos personalizados
const projectForm = document.getElementById('projectForm');
const projectList = document.getElementById('projectList');

function loadProjects() {
  const saved = JSON.parse(localStorage.getItem('myProjects') || '[]');
  projectList.innerHTML = '';
  saved.forEach(proj => addProjectCard(proj));
}

function addProjectCard({ name, desc, github }) {
  const card = document.createElement('article');
  card.className = 'card';
  card.innerHTML = `
    <div class="card__icon" aria-hidden="true">💻</div>
    <header class="card__header">
      <h3 class="card__title">${name}</h3>
      <p class="card__subtitle">${desc}</p>
    </header>
    <div class="card__links">
      <a class="btn btn--ghost" href="${github}" target="_blank" rel="noreferrer">GitHub</a>
    </div>
  `;
  projectList.appendChild(card);
}

if (projectForm) {
  projectForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('projName').value.trim();
    const desc = document.getElementById('projDesc').value.trim();
    const github = document.getElementById('projGit').value.trim();

    if (name && desc && github) {
      const newProj = { name, desc, github };
      const saved = JSON.parse(localStorage.getItem('myProjects') || '[]');
      saved.push(newProj);
      localStorage.setItem('myProjects', JSON.stringify(saved));

      addProjectCard(newProj);
      projectForm.reset();
    }
  });

  loadProjects();
}

// === SUSCRIPCIÓN AL PORTAFOLIO ===
const subscribeForm = document.getElementById('subscribeForm');
const subEmail = document.getElementById('subEmail');
const subMsg = document.getElementById('subMsg');

if (subscribeForm) {
  subscribeForm.addEventListener('submit', e => {
    e.preventDefault();
    const email = subEmail.value.trim();

    if (email && validateEmail(email)) {
      const subs = JSON.parse(localStorage.getItem('subscribers') || '[]');
      if (!subs.includes(email)) {
        subs.push(email);
        localStorage.setItem('subscribers', JSON.stringify(subs));
        subMsg.textContent = '✅ Te has suscrito con éxito.';
        subMsg.className = 'success';
      } else {
        subMsg.textContent = '⚠️ Ya estabas suscrito.';
        subMsg.className = 'error';
      }
      subEmail.value = '';
    } else {
      subMsg.textContent = '❌ Por favor, ingresa un correo válido.';
      subMsg.className = 'error';
    }
  });
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// === PROYECTOS DE USUARIOS ===
const userProjectForm = document.getElementById('userProjectForm');
const userProjectList = document.getElementById('userProjectList');

function loadUserProjects() {
  const saved = JSON.parse(localStorage.getItem('userProjects') || '[]');
  userProjectList.innerHTML = '';
  saved.forEach(proj => addUserProjectCard(proj));
}

function addUserProjectCard({ name, desc, github }) {
  const card = document.createElement('article');
  card.className = 'card';
  card.innerHTML = `
    <div class="card__icon" aria-hidden="true">🚀</div>
    <header class="card__header">
      <h3 class="card__title">${name}</h3>
      <p class="card__subtitle">${desc}</p>
    </header>
    <div class="card__links">
      <a class="btn btn--ghost" href="${github}" target="_blank" rel="noreferrer">GitHub</a>
    </div>
  `;
  userProjectList.appendChild(card);
}

if (userProjectForm) {
  userProjectForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('userProjName').value.trim();
    const desc = document.getElementById('userProjDesc').value.trim();
    const github = document.getElementById('userProjGit').value.trim();

    if (name && desc && github) {
      const newProj = { name, desc, github };
      const saved = JSON.parse(localStorage.getItem('userProjects') || '[]');
      saved.push(newProj);
      localStorage.setItem('userProjects', JSON.stringify(saved));

      addUserProjectCard(newProj);
      userProjectForm.reset();
    }
  });

  loadUserProjects();
}
