#!/bin/bash

echo "🚀 Configuration du projet Pathfinding WASM + React"
echo "=================================================="
echo ""

# Couleurs pour le terminal
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

PROJECT_ROOT="/home/claude/pathfinding-wasm-project"

# Fonction pour afficher les erreurs
error() {
    echo -e "${RED}❌ Erreur: $1${NC}"
    exit 1
}

# Fonction pour afficher le succès
success() {
    echo -e "${GREEN}✅ $1${NC}"
}

# Fonction pour afficher les infos
info() {
    echo -e "${YELLOW}ℹ️  $1${NC}"
}

echo "Étape 1/4: Vérification d'Emscripten..."
if ! command -v emcc &> /dev/null; then
    info "Emscripten n'est pas installé. Installation en cours..."
    
    cd /home/claude
    if [ ! -d "emsdk" ]; then
        git clone https://github.com/emscripten-core/emsdk.git || error "Impossible de cloner emsdk"
    fi
    
    cd emsdk
    ./emsdk install latest || error "Installation d'Emscripten échouée"
    ./emsdk activate latest || error "Activation d'Emscripten échouée"
    source ./emsdk_env.sh || error "Chargement de l'environnement Emscripten échoué"
    
    success "Emscripten installé avec succès"
else
    success "Emscripten déjà installé"
fi

echo ""
echo "Étape 2/4: Compilation du backend C++..."
cd "$PROJECT_ROOT/backend"
chmod +x build.sh

# S'assurer que emcc est disponible
if [ -d "/home/claude/emsdk" ]; then
    source /home/claude/emsdk/emsdk_env.sh
fi

./build.sh || error "Compilation du backend échouée"
success "Backend compilé avec succès"

echo ""
echo "Étape 3/4: Configuration du frontend React..."
cd "$PROJECT_ROOT/frontend"

# Copier les fichiers WASM dans public
info "Copie des fichiers WebAssembly..."
mkdir -p public
cp ../backend/pathfinding.js public/ || error "Copie de pathfinding.js échouée"
cp ../backend/pathfinding.wasm public/ || error "Copie de pathfinding.wasm échouée"
success "Fichiers WASM copiés"

# Installer les dépendances npm
if [ ! -d "node_modules" ]; then
    info "Installation des dépendances npm..."
    npm install || error "Installation npm échouée"
    success "Dépendances installées"
else
    success "Dépendances déjà installées"
fi

echo ""
echo "Étape 4/4: Création des fichiers de configuration..."

# Créer un fichier .env pour React
cat > .env << EOF
BROWSER=none
PORT=3000
EOF

success "Configuration terminée"

echo ""
echo "=================================================="
echo -e "${GREEN}🎉 Installation terminée avec succès!${NC}"
echo "=================================================="
echo ""
echo "📋 Commandes disponibles:"
echo ""
echo "  Pour démarrer le serveur de développement:"
echo "    cd $PROJECT_ROOT/frontend"
echo "    npm start"
echo ""
echo "  Pour compiler pour la production:"
echo "    cd $PROJECT_ROOT/frontend"
echo "    npm run build"
echo ""
echo "  Pour recompiler le backend C++:"
echo "    cd $PROJECT_ROOT/backend"
echo "    ./build.sh"
echo ""
echo "📖 Consultez le README.md pour plus d'informations"
echo ""
