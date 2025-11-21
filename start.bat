@echo off
REM Script de Lancement - VS Code IA Dashboard (Windows)
REM Usage: Double-cliquer sur start.bat

echo.
echo ========================================
echo   VS Code IA Dashboard
echo ========================================
echo.

REM Vérifier si Python est installé
where python >nul 2>nul
if %errorlevel%==0 (
    echo [OK] Python detecte
    echo.
    echo Lancement du serveur sur http://localhost:8000
    echo.
    echo Pages disponibles :
    echo   - http://localhost:8000/index.html
    echo   - http://localhost:8000/documentation.html
    echo.
    echo Appuyez sur Ctrl+C pour arreter le serveur
    echo.
    python -m http.server 8000
) else (
    echo [ERREUR] Python n'est pas installe
    echo.
    echo Solutions alternatives :
    echo 1. Installer Python : https://www.python.org/downloads/
    echo 2. Utiliser Node.js : npx serve .
    echo 3. Utiliser VS Code Live Server extension
    echo.
    pause
    exit /b 1
)
