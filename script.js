// Configuration et variables globales
const CONFIG = {
  animationDuration: 300,
  typingSpeed: 50,
  glowIntensity: 1.5,
  matrixChars: "01234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  subagentResponses: {
    analyzer: {
      title: "🔍 Analyse Terminée",
      content: [
        "✅ Code analysé en 1.2 secondes",
        "⚠️ 3 optimisations détectées:",
        "   • Boucle ligne 15 peut être optimisée",
        "   • Variable non utilisée ligne 8",
        "   • Fonction récursive peut causer stack overflow",
        "🐛 1 bug potentiel identifié:",
        "   • Condition de sortie manquante ligne 12",
        "💡 Suggestions d'amélioration:",
        "   • Utiliser mémorisation pour fibonacci",
        "   • Ajouter validation des paramètres",
        "   • Implémenter version itérative",
      ],
      color: "#00f5ff",
    },
    generator: {
      title: "🤖 Code Généré",
      content: [
        "✅ Génération terminée en 0.8 secondes",
        "📝 Code optimisé créé:",
        "",
        "function fibonacciMemo(n, memo = {}) {",
        "  if (n in memo) return memo[n];",
        "  if (n <= 1) return n;",
        "  memo[n] = fibonacciMemo(n-1, memo) + fibonacciMemo(n-2, memo);",
        "  return memo[n];",
        "}",
        "",
        "🧪 Tests unitaires générés",
        "📊 Complexité: O(n) au lieu de O(2^n)",
        "🚀 Performance améliorée de 1000x",
      ],
      color: "#b347d9",
    },
    optimizer: {
      title: "⚡ Optimisation Complète",
      content: [
        "✅ Optimisation terminée en 2.1 secondes",
        "📈 Améliorations appliquées:",
        "",
        "• Algorithme: O(2^n) → O(n)",
        "• Mémoire: Stack overflow → O(n) space",
        "• Performance: +1000% plus rapide",
        "",
        "🔧 Refactoring suggéré:",
        "   • Extraction de fonction utilitaire",
        "   • Ajout de cache global",
        "   • Validation des entrées",
        "",
        "📊 Métriques de performance:",
        "   • Fibonacci(40): 1.6s → 0.001s",
        "   • Utilisation mémoire: -95%",
      ],
      color: "#39ff14",
    },
  },
};

// Classes pour l'animation et les effets
class NeonEffects {
  static addGlow(element, intensity = CONFIG.glowIntensity) {
    element.style.filter = `drop-shadow(0 0 ${10 * intensity}px currentColor)`;
    element.style.textShadow = `0 0 ${5 * intensity}px currentColor, 0 0 ${
      10 * intensity
    }px currentColor`;
  }

  static removeGlow(element) {
    element.style.filter = "";
    element.style.textShadow = "";
  }

  static pulse(element, color = "#00f5ff") {
    element.style.animation = "none";
    element.offsetHeight; // Force reflow
    element.style.animation = `neonPulse 0.5s ease-in-out`;
    element.style.setProperty("--pulse-color", color);
  }

  static createMatrixEffect(container) {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    canvas.classList.add("matrix-canvas");

    const resize = () => {
      canvas.width = container.offsetWidth;
      canvas.height = container.offsetHeight;
    };

    window.addEventListener("resize", resize);
    resize();

    const chars = CONFIG.matrixChars.split("");
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = Array(columns).fill(1);

    const draw = () => {
      ctx.fillStyle = "rgba(10, 10, 10, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#00f5ff";
      ctx.font = `${fontSize}px monospace`;

      drops.forEach((drop, i) => {
        const char = chars[Math.floor(Math.random() * chars.length)];
        const x = i * fontSize;
        const y = drop * fontSize;

        ctx.fillText(char, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      });
    };

    setInterval(draw, 35);
    container.appendChild(canvas);
  }
}

class TypeWriter {
  constructor(element, speed = CONFIG.typingSpeed) {
    this.element = element;
    this.speed = speed;
    this.isTyping = false;
  }

  async type(text, color = "#ffffff") {
    if (this.isTyping) return;
    this.isTyping = true;

    this.element.innerHTML = "";
    this.element.style.color = color;

    for (let i = 0; i < text.length; i++) {
      this.element.innerHTML += text[i];
      await new Promise((resolve) => setTimeout(resolve, this.speed));
    }

    this.isTyping = false;
  }

  async typeLines(lines, color = "#ffffff") {
    if (this.isTyping) return;
    this.isTyping = true;

    this.element.innerHTML = "";
    this.element.style.color = color;

    for (const line of lines) {
      const lineElement = document.createElement("div");
      lineElement.style.marginBottom = "0.5rem";
      this.element.appendChild(lineElement);

      for (let i = 0; i < line.length; i++) {
        lineElement.innerHTML += line[i];
        await new Promise((resolve) => setTimeout(resolve, this.speed / 2));
      }
    }

    this.isTyping = false;
  }
}

class Dashboard {
  constructor() {
    this.currentTheme = "dark";
    this.activeTab = "analyzer";
    this.stats = [95, 10, 99, 24];
    this.statsAnimated = false;

    this.init();
  }

  init() {
    this.setupEventListeners();
    this.setupIntersectionObserver();
    this.setupParallaxEffect();
    this.initializeAnimations();

    // Initialiser les effets de matrice
    document.addEventListener("DOMContentLoaded", () => {
      const matrixBg = document.querySelector(".matrix-bg");
      if (matrixBg) {
        NeonEffects.createMatrixEffect(matrixBg);
      }
    });
  }

  setupEventListeners() {
    // Toggle de thème
    const themeToggle = document.getElementById("themeToggle");
    if (themeToggle) {
      themeToggle.addEventListener("click", () => this.toggleTheme());
    }

    // Menu mobile
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const nav = document.querySelector(".nav");

    if (mobileMenuBtn && nav) {
      mobileMenuBtn.addEventListener("click", () => {
        nav.classList.toggle("mobile-open");
        mobileMenuBtn.textContent = nav.classList.contains("mobile-open")
          ? "✕"
          : "☰";
      });

      // Fermer le menu mobile quand on clique sur un lien
      nav.addEventListener("click", (e) => {
        if (e.target.classList.contains("nav-link")) {
          nav.classList.remove("mobile-open");
          mobileMenuBtn.textContent = "☰";
        }
      });
    }

    // Navigation fluide
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute("href"));
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
      });
    });

    // Tabs des subagents
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tabId = btn.getAttribute("data-tab");
        this.switchTab(tabId);
      });
    });

    // Démo interactive
    const demoBtn = document.querySelector(".demo-btn");
    if (demoBtn) {
      demoBtn.addEventListener("click", () => this.runDemo());
    }

    // Effets hover sur les cartes
    document.querySelectorAll(".feature-card").forEach((card) => {
      card.addEventListener("mouseenter", () => {
        NeonEffects.addGlow(card);
        NeonEffects.pulse(card);
      });

      card.addEventListener("mouseleave", () => {
        NeonEffects.removeGlow(card);
      });
    });

    // Effets sur les boutons
    document.querySelectorAll(".btn").forEach((btn) => {
      btn.addEventListener("mouseenter", () => {
        NeonEffects.addGlow(btn, 2);
      });

      btn.addEventListener("mouseleave", () => {
        NeonEffects.removeGlow(btn);
      });
    });
  }

  setupIntersectionObserver() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-in");

          // Animation des stats
          if (entry.target.classList.contains("stats") && !this.statsAnimated) {
            this.animateStats();
            this.statsAnimated = true;
          }

          // Animation des features
          if (entry.target.classList.contains("feature-card")) {
            setTimeout(() => {
              entry.target.style.opacity = "1";
              entry.target.style.transform = "translateY(0)";
            }, Math.random() * 200);
          }
        }
      });
    }, observerOptions);

    // Observer les éléments
    document
      .querySelectorAll(".feature-card, .stats, .subagent-demo")
      .forEach((el) => {
        observer.observe(el);
      });
  }

  setupParallaxEffect() {
    window.addEventListener("scroll", () => {
      const scrolled = window.pageYOffset;
      const parallaxElements = document.querySelectorAll(
        ".hero-visual, .matrix-bg"
      );

      parallaxElements.forEach((el) => {
        const speed = el.dataset.speed || 0.5;
        el.style.transform = `translateY(${scrolled * speed}px)`;
      });
    });
  }

  initializeAnimations() {
    // Animation d'entrée pour le hero
    setTimeout(() => {
      document.querySelector(".hero-title").classList.add("animate-in");
    }, 300);

    setTimeout(() => {
      document.querySelector(".hero-subtitle").classList.add("animate-in");
    }, 600);

    setTimeout(() => {
      document.querySelector(".hero-buttons").classList.add("animate-in");
    }, 900);

    // Animation du code preview
    setTimeout(() => {
      this.animateCodePreview();
    }, 1200);
  }

  animateCodePreview() {
    const codeLines = document.querySelectorAll(".code-line");
    codeLines.forEach((line, index) => {
      setTimeout(() => {
        line.style.opacity = "1";
        line.style.transform = "translateX(0)";
        NeonEffects.pulse(line, "#00f5ff");
      }, index * 200);
    });
  }

  toggleTheme() {
    this.currentTheme = this.currentTheme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", this.currentTheme);

    const toggleIcon = document.querySelector(".toggle-icon");
    if (toggleIcon) {
      toggleIcon.textContent = this.currentTheme === "dark" ? "🌙" : "☀️";
      NeonEffects.pulse(toggleIcon.parentElement, "#ff6700");
    }
  }

  switchTab(tabId) {
    // Désactiver tous les onglets
    document
      .querySelectorAll(".tab-btn")
      .forEach((btn) => btn.classList.remove("active"));
    document
      .querySelectorAll(".tab-content")
      .forEach((content) => content.classList.remove("active"));

    // Activer l'onglet sélectionné
    document.querySelector(`[data-tab="${tabId}"]`).classList.add("active");
    document.getElementById(tabId).classList.add("active");

    this.activeTab = tabId;
    NeonEffects.pulse(
      document.querySelector(`[data-tab="${tabId}"]`),
      "#b347d9"
    );
  }

  async runDemo() {
    const demoBtn = document.querySelector(".demo-btn");
    const outputStatus = document.querySelector(".output-status");
    const outputTime = document.querySelector(".output-time");
    const outputContent = document.querySelector(".output-content");
    const selectedAgent = document.querySelector(".demo-select").value;

    // Désactiver le bouton
    demoBtn.disabled = true;
    demoBtn.textContent = "Analyse en cours...";
    NeonEffects.addGlow(demoBtn, 2);

    // Mettre à jour le statut
    outputStatus.textContent = "Running";
    outputStatus.style.color = "#ff6700";

    // Animation du temps
    let seconds = 0;
    const timeInterval = setInterval(() => {
      seconds += 0.1;
      outputTime.textContent = `${seconds.toFixed(1)}s`;
    }, 100);

    // Simuler l'analyse
    await new Promise((resolve) => setTimeout(resolve, 2000));

    clearInterval(timeInterval);

    // Afficher les résultats
    const response = CONFIG.subagentResponses[selectedAgent];
    outputStatus.textContent = "Completed";
    outputStatus.style.color = "#39ff14";

    const typeWriter = new TypeWriter(outputContent, 30);
    await typeWriter.typeLines(
      [response.title, "", ...response.content],
      response.color
    );

    // Réactiver le bouton
    demoBtn.disabled = false;
    demoBtn.textContent = "Analyser avec IA";
    NeonEffects.removeGlow(demoBtn);

    // Effet de succès
    NeonEffects.pulse(document.querySelector(".output-window"), response.color);
  }

  animateStats() {
    const statNumbers = document.querySelectorAll(".stat-number");

    statNumbers.forEach((stat, index) => {
      const target = parseInt(stat.getAttribute("data-target"));
      let current = 0;
      const increment = target / 50; // Animation en 50 étapes

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
          NeonEffects.pulse(stat, "#00f5ff");
        }
        stat.textContent = Math.floor(current);
      }, 50);
    });
  }
}

// Utilitaires pour les animations CSS supplémentaires
const addDynamicStyles = () => {
  const style = document.createElement("style");
  style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
            transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .feature-card {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease;
        }
        
        .code-line {
            opacity: 0;
            transform: translateX(-20px);
            transition: all 0.4s ease;
        }
        
        .hero-title, .hero-subtitle, .hero-buttons {
            opacity: 0;
            transform: translateY(30px);
        }
        
        @keyframes neonPulse {
            0% { box-shadow: 0 0 5px var(--pulse-color, #00f5ff); }
            50% { box-shadow: 0 0 20px var(--pulse-color, #00f5ff), 0 0 30px var(--pulse-color, #00f5ff); }
            100% { box-shadow: 0 0 5px var(--pulse-color, #00f5ff); }
        }
        
        .matrix-canvas {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            opacity: 0.1;
        }
        
        .terminal-line {
            opacity: 0;
            animation: fadeInTerminal 0.5s ease forwards;
        }
        
        @keyframes fadeInTerminal {
            to { opacity: 1; }
        }
    `;
  document.head.appendChild(style);
};

// Fonctions utilitaires globales
const smoothScrollTo = (target) => {
  const element = document.querySelector(target);
  if (element) {
    element.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};

const createParticleEffect = (container, count = 50) => {
  for (let i = 0; i < count; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";
    particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: #00f5ff;
            border-radius: 50%;
            opacity: ${Math.random()};
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${3 + Math.random() * 4}s infinite ease-in-out;
            animation-delay: ${Math.random() * 2}s;
        `;
    container.appendChild(particle);
  }
};

// Initialisation au chargement de la page
document.addEventListener("DOMContentLoaded", () => {
  addDynamicStyles();

  // Créer l'instance du dashboard
  const dashboard = new Dashboard();

  // Ajouter des effets de particules
  const hero = document.querySelector(".hero");
  if (hero) {
    createParticleEffect(hero, 30);
  }

  // Gestion du scroll pour le header
  let lastScrollY = window.scrollY;
  window.addEventListener("scroll", () => {
    const header = document.querySelector(".header");
    if (window.scrollY > lastScrollY && window.scrollY > 100) {
      header.style.transform = "translateY(-100%)";
    } else {
      header.style.transform = "translateY(0)";
    }
    lastScrollY = window.scrollY;
  });

  console.log("🚀 Dashboard VS Code IA initialisé avec succès!");
});

// Styles CSS additionnels pour les particules
const particleStyles = `
    @keyframes float {
        0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 1; }
        50% { transform: translateY(-20px) rotate(180deg); opacity: 0.5; }
    }
    
    .particle {
        pointer-events: none;
        z-index: 1;
    }
    
    .hero {
        position: relative;
        overflow: hidden;
    }
`;

// Ajouter les styles pour les particules
const particleStyleSheet = document.createElement("style");
particleStyleSheet.textContent = particleStyles;
document.head.appendChild(particleStyleSheet);
