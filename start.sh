#!/bin/bash

# 🚀 Script de Lancement - VS Code IA Dashboard
# Usage: ./start.sh

echo "🎨 VS Code IA Dashboard"
echo "======================="
echo ""

# Vérifier si Python est installé
if command -v python3 &> /dev/null; then
    echo "✅ Python3 détecté"
    echo "🌐 Lancement du serveur sur http://localhost:8000"
    echo ""
    echo "📄 Pages disponibles :"
    echo "   - http://localhost:8000/index.html (Accueil)"
    echo "   - http://localhost:8000/documentation.html (Documentation)"
    echo ""
    echo "⚠️  Appuyez sur Ctrl+C pour arrêter le serveur"
    echo ""
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    echo "✅ Python détecté"
    echo "🌐 Lancement du serveur sur http://localhost:8000"
    echo ""
    echo "📄 Pages disponibles :"
    echo "   - http://localhost:8000/index.html (Accueil)"
    echo "   - http://localhost:8000/documentation.html (Documentation)"
    echo ""
    echo "⚠️  Appuyez sur Ctrl+C pour arrêter le serveur"
    echo ""
    python -m http.server 8000
else
    echo "❌ Python n'est pas installé"
    echo ""
    echo "Solutions alternatives :"
    echo "1. Installer Python : https://www.python.org/downloads/"
    echo "2. Utiliser Node.js : npx serve ."
    echo "3. Utiliser VS Code Live Server extension"
    echo ""
    exit 1
fi
