// theme.js - Gestion des thèmes visuels du site

const THEMES = {
  "accessoires-consoles": {
    name: "Accessoires Consoles",
    class: "theme-accessoires-consoles",
    primary: "#ff2e93",
    bg: "#0b0b1a"
  },
  noel: {
    name: "Noël",
    class: "theme-noel",
    primary: "#c0392b",
    bg: "#ffffff"
  },
  figurines: {
    name: "Figurines",
    class: "theme-figurines",
    primary: "#3498db",
    bg: "#1a1a1a"
  },
  hueforge: {
    name: "Hueforge",
    class: "theme-hueforge",
    primary: "#9b59b6",
    bg: "#1a1a1a"
  }
};

let currentTheme = "accessoires-consoles";

function applyTheme(themeKey) {
  currentTheme = themeKey;
  document.body.setAttribute("data-theme", themeKey);

  // Mise à jour visuelle de la nav (bouton actif)
  document.querySelectorAll(".theme-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.theme === themeKey);
  });
}

function renderThemeNav() {
  const nav = document.getElementById('theme-nav');
  if (!nav) return;

  nav.innerHTML = Object.keys(THEMES).map(key => {
    const t = THEMES[key];
    return `<button class="theme-btn" data-theme="${key}">${t.name}</button>`;
  }).join('');

  nav.querySelectorAll('.theme-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const theme = btn.dataset.theme;
      applyTheme(theme);
      if (typeof loadProductsForTheme === 'function') {
        loadProductsForTheme(theme);
      }
    });
  });
}