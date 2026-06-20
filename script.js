const products = [
  ["Pulmão Bovino", "bovino", "Baixa", "Cães e gatos", "60g"],
  ["Estômago Bovino", "bovino", "Média", "Cães", "60g"],
  ["Orelha Bovina", "bovino", "Alta", "Cães", "2 unidades"],
  ["Focinho Bovino", "bovino", "Alta", "Cães", "2 unidades"],
  ["Bife Bovino", "bovino", "Baixa", "Cães e gatos", "60g"],
  ["Couro Bovino", "bovino", "Alta", "Cães", "2 unidades"],
  ["Coração Bovino", "bovino", "Baixa", "Cães e gatos", "60g"],
  ["Fígado Bovino", "bovino", "Baixa", "Cães e gatos", "60g"],
  ["Traqueia Bovina", "bovino", "Alta", "Cães", "Unidade"],
  ["Pulmão Suíno", "suino", "Baixa", "Cães e gatos", "60g"],
  ["Estômago Suíno", "suino", "Média", "Cães", "60g"],
  ["Orelha Suína", "suino", "Alta", "Cães", "2 unidades"],
  ["Bife Suíno", "suino", "Baixa", "Cães e gatos", "60g"],
  ["Couro Suíno", "suino", "Alta", "Cães", "2 unidades"],
  ["Pulmão Caprino", "caprino", "Baixa", "Cães e gatos", "60g"],
  ["Estômago Caprino", "caprino", "Média", "Cães", "60g"],
  ["Orelha Caprina", "caprino", "Alta", "Cães", "2 unidades"],
  ["Bife Caprino", "caprino", "Baixa", "Cães e gatos", "60g"],
  ["Pulmão Ovino", "ovino", "Baixa", "Cães e gatos", "60g"],
  ["Estômago Ovino", "ovino", "Média", "Cães", "60g"],
  ["Orelha Ovina", "ovino", "Alta", "Cães", "2 unidades"],
  ["Bife Ovino", "ovino", "Baixa", "Cães e gatos", "60g"],
  ["Pé de Galinha", "frango", "Alta", "Cães", "Unidade"],
  ["Moela Desidratada", "frango", "Média", "Cães e gatos", "60g"],
  ["Bife de Frango", "frango", "Baixa", "Cães e gatos", "60g"],
  ["Asa de Frango", "frango", "Alta", "Cães", "Unidade"],
];

const accents = {
  bovino: "#b5201f",
  suino: "#d6ad55",
  caprino: "#6f8d75",
  ovino: "#27495c",
  frango: "#7b5a3a",
};

const categoryLabels = {
  bovino: "Bovino",
  suino: "Suíno",
  caprino: "Caprino",
  ovino: "Ovino",
  frango: "Frango",
};

// Adicione fotos reais por slug quando estiverem disponíveis.
const productPhotos = {};

const productGrid = document.querySelector("[data-products]");
const searchInput = document.querySelector("[data-search]");
const filterButtons = document.querySelectorAll("[data-filter]");
const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const themeToggle = document.querySelector("[data-theme-toggle]");
const progressBar = document.querySelector("[data-scroll-progress]");
const scrollGlow = document.querySelector("[data-scroll-glow]");
const heroMedia = document.querySelector(".hero-media");
const counters = document.querySelectorAll("[data-count]");
const sectionLinks = document.querySelectorAll('.site-nav a[href^="#"]');
const trackedSections = [...document.querySelectorAll(".scroll-section[id]")];
const emailForm = document.querySelector("[data-email-form]");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let currentFilter = "todos";

function getInitialTheme() {
  const savedTheme = localStorage.getItem("domusvet-theme");
  if (savedTheme) return savedTheme;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme) {
  document.body.dataset.theme = theme;
  localStorage.setItem("domusvet-theme", theme);

  if (!themeToggle) return;
  const isDark = theme === "dark";
  themeToggle.setAttribute("aria-label", isDark ? "Ativar modo claro" : "Ativar modo escuro");
  themeToggle.innerHTML = `<i data-lucide="${isDark ? "sun" : "moon"}"></i>`;
  if (window.lucide) {
    window.lucide.createIcons();
  }

  document.querySelectorAll("[data-card]").forEach((card, index) => {
    card.style.animationDelay = `${Math.min(index * 0.045, 0.32)}s`;
  });
}

applyTheme(getInitialTheme());

function normalize(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function productDescription(category, hardness) {
  const base = category === "frango" ? "proteína leve" : `origem ${categoryLabels[category].toLowerCase()}`;
  return `Petisco natural desidratado de ${base}, altamente palatável e indicado para rotina com supervisão. Dureza ${hardness.toLowerCase()}.`;
}

function productSlug(name) {
  return normalize(name)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function renderProducts() {
  const term = normalize(searchInput.value.trim());
  const filtered = products.filter(([name, category]) => {
    const matchesFilter = currentFilter === "todos" || category === currentFilter;
    const matchesSearch = !term || normalize(name).includes(term);
    return matchesFilter && matchesSearch;
  });

  productGrid.innerHTML = filtered
    .map(([name, category, hardness, indication, size]) => {
      const color = accents[category] || accents.bovino;
      const slug = productSlug(name);
      const photo = productPhotos[slug] || "assets/logo.png";
      return `
        <article class="product-card" style="--accent: ${color}" data-card>
          <figure class="product-photo" data-product-photo="${slug}">
            <img src="${photo}" alt="Imagem ilustrativa de ${name}" loading="lazy" />
            <figcaption>
              <i data-lucide="badge-check"></i>
              Linha Pongo
            </figcaption>
          </figure>
          <h3>${name}</h3>
          <p>${productDescription(category, hardness)}</p>
          <div class="product-meta">
            <span>${categoryLabels[category]}</span>
            <span>Dureza ${hardness}</span>
            <span>${indication}</span>
            <span>${size}</span>
          </div>
          <a class="link" href="#contato">
            Solicitar disponibilidade
            <i data-lucide="arrow-right"></i>
          </a>
        </article>
      `;
    })
    .join("");

  if (!filtered.length) {
    productGrid.innerHTML = `<p class="empty-state">Nenhum produto encontrado nessa seleção.</p>`;
  }

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    currentFilter = button.dataset.filter;
    renderProducts();
  });
});

searchInput.addEventListener("input", renderProducts);

function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 18);
}

function easeInOutCubic(progress) {
  return progress < 0.5
    ? 4 * progress * progress * progress
    : 1 - Math.pow(-2 * progress + 2, 3) / 2;
}

function smoothScrollTo(target) {
  if (!target) return;

  const headerOffset = header.offsetHeight + 10;
  const start = window.scrollY;
  const destination = target.getBoundingClientRect().top + start - headerOffset;
  const distance = destination - start;
  const duration = reduceMotion ? 0 : Math.min(1200, Math.max(620, Math.abs(distance) * 0.72));
  const startTime = performance.now();

  function step(now) {
    const elapsed = now - startTime;
    const progress = duration ? Math.min(elapsed / duration, 1) : 1;
    window.scrollTo(0, start + distance * easeInOutCubic(progress));

    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

function setActiveSection(id) {
  sectionLinks.forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
  });
}

function updateScrollEffects() {
  updateHeader();

  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
  progressBar.style.width = `${progress}%`;

  if (!reduceMotion && heroMedia) {
    const heroShift = Math.min(window.scrollY * 0.08, 42);
    heroMedia.style.transform = `scale(1.05) translateY(${heroShift}px)`;
  }

  if (!reduceMotion && scrollGlow) {
    const glowY = Math.sin(window.scrollY / 360) * 80;
    const glowX = Math.cos(window.scrollY / 520) * 34;
    scrollGlow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0)`;
  }
}

window.addEventListener("scroll", updateScrollEffects, { passive: true });
updateHeader();

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  header.classList.toggle("is-open", isOpen);
  navToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
});

if (emailForm) {
  emailForm.addEventListener("submit", () => {
    const note = emailForm.querySelector("[data-form-note]");
    const button = emailForm.querySelector('button[type="submit"]');
    if (note) {
      note.textContent = "Enviando sua mensagem para a Domus Vet...";
    }
    if (button) {
      button.disabled = true;
      button.innerHTML = '<i data-lucide="loader-circle"></i> Enviando...';
      if (window.lucide) window.lucide.createIcons();
    }
  });
}

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    header.classList.remove("is-open");
  });
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    const target = document.querySelector(targetId);
    if (!target) return;

    event.preventDefault();
    nav.classList.remove("is-open");
    header.classList.remove("is-open");
    document.body.classList.add("is-jumping");
    smoothScrollTo(target);
    window.history.replaceState(null, "", targetId);
    window.setTimeout(() => document.body.classList.remove("is-jumping"), 900);
  });
});

const weightInput = document.querySelector("[data-weight]");
const weightValue = document.querySelector("[data-weight-value]");
const dose = document.querySelector("[data-dose]");

function updateDose() {
  const weight = Number(weightInput.value);
  weightValue.textContent = weight;
  if (weight <= 10) {
    dose.textContent = "10g/dia";
  } else if (weight <= 20) {
    dose.textContent = "20g/dia";
  } else {
    dose.textContent = "30g/dia";
  }
}

weightInput.addEventListener("input", updateDose);
updateDose();
renderProducts();

function animateCounter(element) {
  if (element.dataset.done) return;
  element.dataset.done = "true";
  const target = Number(element.dataset.count);
  const duration = reduceMotion ? 1 : 1200;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = Math.round(target * eased);
    if (progress < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.16, rootMargin: "0px 0px -70px" }
);

document.querySelectorAll("[data-reveal]").forEach((element) => {
  revealObserver.observe(element);
});

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle("is-current", entry.isIntersecting);
      if (entry.isIntersecting && entry.target.id) {
        setActiveSection(entry.target.id);
      }
    });
  },
  { threshold: 0.42, rootMargin: "-18% 0px -42% 0px" }
);

document.querySelectorAll(".scroll-section").forEach((section) => {
  sectionObserver.observe(section);
});

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.7 }
);

counters.forEach((counter) => counterObserver.observe(counter));
updateScrollEffects();

if (window.lucide) {
  window.lucide.createIcons();
}
