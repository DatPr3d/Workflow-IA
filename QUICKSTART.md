# 🚀 GUIDE DE DÉMARRAGE RAPIDE

## ⚡ Lancer le Projet en 30 Secondes

### Méthode 1 : Python (Recommandé)

```bash
cd /mnt/c/Users/yohan/Documents/Workflow-IA/Workflow-IA
python -m http.server 8000
```

Puis ouvrir : **http://localhost:8000**

### Méthode 2 : VS Code Live Server

1. Ouvrir le dossier dans VS Code
2. Installer l'extension "Live Server"
3. Clic droit sur `index.html` → "Open with Live Server"

### Méthode 3 : Node.js

```bash
npx serve .
```

Puis ouvrir : **http://localhost:3000**

---

## 📄 Pages Disponibles

### 🏠 Page d'Accueil

**URL** : `index.html` ou `/`

**Contenu** :

- Hero section avec animations
- 4 Features cards
- Subagents showcase (4 agents)
- Démo interactive
- Stats animées

**Navigation** :

- Menu : Fonctionnalités, Subagents, Démo, Documentation
- Bouton CTA : "Explorez maintenant" → #demo
- Bouton : "Documentation" → documentation.html

---

### 📖 Page Documentation

**URL** : `documentation.html`

**Contenu** :

- Introduction aux Subagents
- Getting Started guide
- Documentation complète :
  - Code Analyzer 🔍
  - Code Generator 🤖
  - Optimizer ⚡
  - Test Writer 🧪
- API Reference
- Exemples pratiques
- Configuration
- Troubleshooting

**Fonctionnalités** :

- Recherche en temps réel
- Navigation sidebar sticky
- Code snippets avec bouton copier
- Scroll spy (section active)

---

## 🎨 Fonctionnalités Interactives

### Toggle Thème Dark/Light

- **Bouton** : 🌙/☀️ en haut à droite
- **Action** : Cliquer pour changer de thème
- **Sauvegarde** : Non (peut être ajoutée via localStorage)

### Démo Interactive (Page Index)

1. Sélectionner un Subagent (Analyzer, Generator, Optimizer)
2. Entrer du code d'exemple
3. Cliquer "Analyser avec IA"
4. Observer l'animation et les résultats

### Recherche Documentation

1. Taper dans la barre de recherche (sidebar)
2. Les sections correspondantes s'affichent
3. Effacer pour voir toutes les sections

### Copier Code Snippets

1. Hover sur un code block
2. Cliquer bouton "Copier"
3. Feedback : "✓ Copié !"

---

## 📱 Test Responsive

### Dans Chrome DevTools

1. F12 ou Clic droit → Inspecter
2. Ctrl+Shift+M (Toggle device toolbar)
3. Tester différentes tailles :
   - Mobile : 375px
   - Tablet : 768px
   - Desktop : 1920px

### Points de Test

- [ ] Menu burger mobile (< 768px)
- [ ] Grid features → stack vertical
- [ ] Sidebar docs → bloc complet
- [ ] Code blocks → scroll horizontal
- [ ] Animations réduites sur mobile

---

## ✅ Checklist de Vérification

### Page Index

- [ ] Page se charge correctement
- [ ] Animations hero fonctionnent
- [ ] Hover sur feature cards
- [ ] Tabs subagents switchent
- [ ] Démo interactive fonctionne
- [ ] Stats s'animent au scroll
- [ ] Menu mobile responsive
- [ ] Toggle thème fonctionne
- [ ] Lien vers documentation

### Page Documentation

- [ ] Navigation sidebar fonctionne
- [ ] Recherche filtre les sections
- [ ] Boutons copier fonctionnent
- [ ] Scroll spy met à jour sidebar
- [ ] Code syntax highlighting
- [ ] Alerts s'affichent correctement
- [ ] Tableaux lisibles
- [ ] Retour vers index (logo)

### Cross-Browser

- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge

---

## 🎯 Scénarios d'Utilisation

### Scénario 1 : Visiteur découvre le site

1. Arrive sur `index.html`
2. Scroll dans la page (hero → features → subagents)
3. Clique sur tab "Code Generator"
4. Lance la démo interactive
5. Clique "Documentation" dans le menu
6. Explore la documentation des Subagents

### Scénario 2 : Développeur cherche API

1. Va directement sur `documentation.html`
2. Utilise la recherche : tape "api"
3. Clique sur "API Reference" dans sidebar
4. Copie un code snippet
5. Teste dans son projet

### Scénario 3 : Mobile

1. Ouvre sur smartphone
2. Menu burger s'affiche
3. Clique sur burger → menu déploie
4. Navigation fluide
5. Code blocks scrollent horizontalement

---

## 🐛 Résolution de Problèmes

### Le serveur ne démarre pas

**Problème** : Port 8000 déjà utilisé
**Solution** :

```bash
python -m http.server 8080  # Utiliser port différent
```

### Animations ne fonctionnent pas

**Problème** : JavaScript désactivé
**Solution** : Activer JavaScript dans le navigateur

### Code ne se copie pas

**Problème** : Permissions clipboard
**Solution** : Utiliser HTTPS ou localhost (requis pour clipboard API)

### Recherche ne fonctionne pas

**Problème** : JavaScript non chargé
**Solution** : Vérifier console (F12) pour erreurs

---

## 📊 Performances Attendues

### Métriques Lighthouse

- **Performance** : > 90
- **Accessibility** : > 85
- **Best Practices** : > 90
- **SEO** : > 80

### Temps de Chargement

- **First Contentful Paint** : < 1.5s
- **Time to Interactive** : < 3.5s
- **Bundle Size** : ~100 KB

---

## 🎨 Personnalisation Rapide

### Changer les Couleurs

Éditer `styles.css` ligne 3-17 :

```css
:root {
  --neon-blue: #00f5ff; /* Votre couleur */
  --neon-purple: #b347d9; /* Votre couleur */
  /* etc. */
}
```

### Modifier le Contenu

- **Textes** : Éditer directement dans `.html`
- **Code examples** : Dans les `<pre><code>` blocks
- **Features** : Dans `.feature-card` sections

### Ajouter une Page

1. Dupliquer `documentation.html`
2. Renommer (ex: `pricing.html`)
3. Modifier le contenu
4. Ajouter lien dans navigation

---

## 📚 Fichiers de Documentation

- **README.md** : Documentation utilisateur complète
- **ARCHITECTURE.md** : Documentation technique
- **IMPLEMENTATION.md** : Récapitulatif implémentation
- **QUICKSTART.md** : Ce document

---

## 🎉 C'est Parti !

Votre projet est prêt à être utilisé. Lancez le serveur et explorez les deux pages créées !

**Questions ?** Consultez les fichiers de documentation ou ouvrez une issue sur GitHub.

---

**Happy Coding!** 🚀✨
