@echo off
echo ========================================
echo Installation Pathfinding WASM + React
echo ========================================
echo.

REM Vérifier Node.js
echo [1/4] Verification de Node.js...
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERREUR] Node.js n'est pas installe!
    echo.
    echo Telechargez Node.js depuis: https://nodejs.org/
    echo Installez-le puis relancez ce script.
    pause
    exit /b 1
)
echo [OK] Node.js est installe: 
node --version
echo.

REM Vérifier npm
echo [2/4] Verification de npm...
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERREUR] npm n'est pas installe!
    pause
    exit /b 1
)
echo [OK] npm est installe:
npm --version
echo.

REM Installer les dépendances npm
echo [3/4] Installation des dependances npm...
cd frontend
if not exist node_modules (
    echo Installation en cours...
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo [ERREUR] Installation npm a echoue!
        pause
        exit /b 1
    )
    echo [OK] Dependances installees!
) else (
    echo [OK] Dependances deja installees!
)
cd ..
echo.

REM Copier les fichiers WASM pré-compilés (si disponibles)
echo [4/4] Verification des fichiers WebAssembly...
if exist backend\pathfinding.wasm (
    echo Copie des fichiers WASM...
    copy backend\pathfinding.js frontend\public\ >nul
    copy backend\pathfinding.wasm frontend\public\ >nul
    echo [OK] Fichiers WASM copies!
) else (
    echo.
    echo ========================================
    echo ATTENTION: Fichiers WASM non trouves
    echo ========================================
    echo.
    echo Pour compiler le backend C++, vous devez:
    echo 1. Installer Emscripten depuis: https://emscripten.org/docs/getting_started/downloads.html
    echo 2. Executer: cd backend
    echo 3. Executer: emcc pathfinding.cpp -o pathfinding.js [options]
    echo.
    echo Pour l'instant, l'application utilisera une version simplifiee.
    echo.
)

echo.
echo ========================================
echo Installation terminee avec succes!
echo ========================================
echo.
echo Pour lancer l'application:
echo   cd frontend
echo   npm start
echo.
echo L'application s'ouvrira sur http://localhost:3000
echo.
pause
