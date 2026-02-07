#!/bin/bash

# Script de compilation C++ vers WebAssembly avec Emscripten

echo "🔨 Compilation du backend C++ en WebAssembly..."

# Vérifier si Emscripten est installé
if ! command -v emcc &> /dev/null; then
    echo "❌ Emscripten n'est pas installé."
    echo "📦 Installation d'Emscripten..."
    
    cd /home/claude
    git clone https://github.com/emscripten-core/emsdk.git
    cd emsdk
    ./emsdk install latest
    ./emsdk activate latest
    source ./emsdk_env.sh
    cd /home/claude/pathfinding-wasm-project/backend
fi

# Compiler le fichier C++ en WebAssembly
emcc pathfinding.cpp \
    -o pathfinding.js \
    -s WASM=1 \
    -s MODULARIZE=1 \
    -s EXPORT_ES6=1 \
    -s EXPORT_NAME="createPathfindingModule" \
    -s ALLOW_MEMORY_GROWTH=1 \
    -s EXPORTED_RUNTIME_METHODS='["ccall","cwrap"]' \
    -lembind \
    -O3

if [ $? -eq 0 ]; then
    echo "✅ Compilation réussie!"
    echo "📁 Fichiers générés:"
    echo "   - pathfinding.js"
    echo "   - pathfinding.wasm"
else
    echo "❌ Erreur lors de la compilation"
    exit 1
fi
