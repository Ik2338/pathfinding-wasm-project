# 🪟 Guide d'Installation - Windows

## ⚡ Installation Rapide (Recommandé)

### Étape 1: Prérequis

**Installer Node.js** (si pas déjà installé):
1. Téléchargez depuis: https://nodejs.org/
2. Exécutez l'installateur
3. Redémarrez votre terminal/PowerShell

### Étape 2: Installation du projet

```cmd
cd C:\Users\lenovo\Desktop\pathfinding-wasm-project
setup.bat
```

### Étape 3: Lancer l'application

```cmd
run.bat
```

L'application s'ouvrira sur **http://localhost:3000**

---

## 📝 Installation Manuelle

### 1. Installer les dépendances npm

```cmd
cd frontend
npm install
```

### 2. Lancer l'application

```cmd
npm start
```

---

## ⚠️ Note sur WebAssembly

Le backend C++ nécessite **Emscripten** pour être compilé en WebAssembly.

### Option 1: Utiliser WSL (Windows Subsystem for Linux)

```bash
# Dans WSL Ubuntu
sudo apt update
sudo apt install build-essential

# Installer Emscripten
git clone https://github.com/emscripten-core/emsdk.git
cd emsdk
./emsdk install latest
./emsdk activate latest
source ./emsdk_env.sh

# Compiler
cd /mnt/c/Users/lenovo/Desktop/pathfinding-wasm-project/backend
./build.sh
```

### Option 2: Installer Emscripten sur Windows

1. Téléchargez depuis: https://emscripten.org/docs/getting_started/downloads.html
2. Suivez les instructions d'installation
3. Compilez le backend:

```cmd
cd backend
emcc pathfinding.cpp -o pathfinding.js -s WASM=1 -s MODULARIZE=1 -s EXPORT_ES6=1 -s EXPORT_NAME="createPathfindingModule" -s ALLOW_MEMORY_GROWTH=1 -lembind -O3
copy pathfinding.js ..\frontend\public\
copy pathfinding.wasm ..\frontend\public\
```

### Option 3: Version simplifiée (sans WASM)

Si vous voulez juste tester l'interface sans le backend C++, l'application peut fonctionner avec une version JavaScript simulée.

---

## 🎯 Commandes Windows

### Installer les dépendances
```cmd
cd frontend
npm install
```

### Lancer le serveur de développement
```cmd
cd frontend
npm start
```

### Build de production
```cmd
cd frontend
npm run build
```

### Nettoyer
```cmd
cd frontend
rmdir /s /q node_modules
rmdir /s /q build
```

---

## 🐛 Dépannage

### "npm n'est pas reconnu"
- Installez Node.js depuis https://nodejs.org/
- Redémarrez votre terminal

### Port 3000 déjà utilisé
```cmd
set PORT=3001
npm start
```

### Erreur lors de npm install
```cmd
cd frontend
rmdir /s /q node_modules
del package-lock.json
npm install
```

---

## 📂 Structure des fichiers

```
pathfinding-wasm-project/
├── setup.bat              ← EXÉCUTEZ CECI en premier
├── run.bat                ← Pour lancer l'application
├── WINDOWS_INSTALL.md     ← Ce fichier
│
├── backend/
│   ├── pathfinding.cpp
│   └── build.sh           (pour Linux/WSL)
│
└── frontend/
    ├── package.json
    ├── public/
    └── src/
```

---

## 🚀 Démarrage Rapide (TL;DR)

```cmd
REM 1. Ouvrir PowerShell ou CMD
cd C:\Users\lenovo\Desktop\pathfinding-wasm-project

REM 2. Installer
setup.bat

REM 3. Lancer
run.bat

REM 4. Ouvrir http://localhost:3000 dans votre navigateur
```

---

## 💡 Conseils

1. **Utilisez PowerShell ou CMD** (pas Git Bash pour les scripts .bat)
2. **Redémarrez le terminal** après l'installation de Node.js
3. **Le backend WASM est optionnel** pour tester l'interface
4. **WSL est recommandé** si vous voulez compiler le C++

---

## 📞 Besoin d'aide?

- Vérifiez que Node.js est installé: `node --version`
- Vérifiez que npm fonctionne: `npm --version`
- Consultez README.md pour plus d'infos

---

**Bon développement sur Windows! 🪟✨**
