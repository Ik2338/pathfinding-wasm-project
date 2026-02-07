# 🗺️ Pathfinding Visualizer - C++ WebAssembly + React

Un visualiseur interactif pour les algorithmes de recherche de chemin **Dijkstra** et **A*** utilisant C++ compilé en WebAssembly pour le backend et React pour le frontend.

## 🎯 Fonctionnalités

- ✅ **Algorithme de Dijkstra** : Trouve le chemin le plus court sans heuristique
- ✅ **Algorithme A*** : Utilise une heuristique (distance euclidienne) pour optimiser la recherche
- ✅ **Backend en C++** : Performances natives grâce à WebAssembly
- ✅ **Interface React interactive** : Visualisation en temps réel
- ✅ **Dessin de murs** : Créez vos propres obstacles
- ✅ **Génération de labyrinthe** : Labyrinthe aléatoire
- ✅ **Statistiques en temps réel** : Nœuds visités, longueur du chemin, temps d'exécution
- ✅ **Support des mouvements diagonaux** : 8 directions (coût ajusté pour les diagonales)

## 📁 Structure du projet

```
pathfinding-wasm-project/
├── backend/
│   ├── pathfinding.cpp        # Code C++ des algorithmes
│   ├── build.sh               # Script de compilation WASM
│   ├── pathfinding.js         # Module WASM généré
│   └── pathfinding.wasm       # Binaire WebAssembly
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── App.js
    │   ├── App.css
    │   ├── index.js
    │   ├── PathfindingVisualizer.jsx
    │   └── PathfindingVisualizer.css
    └── package.json
```

## 🚀 Installation et Utilisation

### Prérequis

- **Node.js** (v14 ou supérieur)
- **Emscripten** (pour compiler C++ en WebAssembly)
- **npm** ou **yarn**

### Installation d'Emscripten

```bash
# Cloner le SDK Emscripten
git clone https://github.com/emscripten-core/emsdk.git
cd emsdk

# Installer et activer la dernière version
./emsdk install latest
./emsdk activate latest

# Configurer les variables d'environnement
source ./emsdk_env.sh
```

### Étape 1 : Compiler le backend C++

```bash
cd backend
chmod +x build.sh
./build.sh
```

Cela génère :
- `pathfinding.js` - Module JavaScript pour charger le WASM
- `pathfinding.wasm` - Binaire WebAssembly compilé

### Étape 2 : Copier les fichiers WASM dans le frontend

```bash
# Copier les fichiers générés dans le dossier public de React
cp pathfinding.js pathfinding.wasm ../frontend/public/
```

### Étape 3 : Installer et lancer le frontend React

```bash
cd ../frontend

# Installer les dépendances
npm install

# Lancer l'application en mode développement
npm start
```

L'application sera accessible sur `http://localhost:3000`

### Étape 4 : Build pour la production

```bash
# Dans le dossier frontend
npm run build
```

## 🎮 Utilisation de l'application

1. **Dessiner des murs** : Cliquez et faites glisser sur la grille
2. **Choisir l'algorithme** : Sélectionnez Dijkstra ou A*
3. **Visualiser** : Cliquez sur "Visualiser" pour voir l'algorithme en action
4. **Générer un labyrinthe** : Utilisez le bouton "Labyrinthe aléatoire"
5. **Effacer** : Utilisez les boutons pour effacer le chemin ou les murs

### Légende des couleurs

- 🟢 **Vert** : Nœud de départ
- 🔴 **Rouge** : Nœud d'arrivée
- ⬛ **Noir** : Murs/obstacles
- 🔵 **Bleu** : Nœuds visités pendant la recherche
- 🟡 **Jaune** : Chemin final trouvé

## 🔧 Comment ça marche ?

### Backend C++ (WebAssembly)

Le code C++ implémente :
- **Structure de données** : Grille 2D, files de priorité
- **Algorithme de Dijkstra** : Exploration sans heuristique
- **Algorithme A*** : Utilise la distance euclidienne comme heuristique
- **Binding Emscripten** : Exposition des fonctions C++ à JavaScript

### Frontend React

- **Chargement du module WASM** : Via `import()`
- **Grille interactive** : Canvas HTML avec événements de souris
- **Animation** : Visualisation étape par étape avec setTimeout
- **État React** : Gestion de la grille, nœuds, et résultats

### Communication C++ ↔ JavaScript

```cpp
// C++ - Exposition des fonctions
EMSCRIPTEN_BINDINGS(pathfinding_module) {
    class_<PathFinder>("PathFinder")
        .function("setGrid", &PathFinder::setGrid)
        .function("dijkstra", &PathFinder::dijkstra)
        .function("aStar", &PathFinder::aStar);
}
```

```javascript
// JavaScript - Appel des fonctions C++
const pathfinder = new PathFinder();
pathfinder.setGrid(gridArray);
const result = pathfinder.aStar(startX, startY, endX, endY);
```

## 📊 Comparaison des algorithmes

### Dijkstra
- ✅ **Garantit le chemin le plus court**
- ❌ Explore plus de nœuds (plus lent)
- 🎯 Utile quand tous les chemins doivent être explorés

### A*
- ✅ **Plus rapide** grâce à l'heuristique
- ✅ Trouve généralement le chemin optimal
- 🎯 Excellent pour les jeux vidéo et la robotique

## 🛠️ Technologies utilisées

- **C++17** : Logique des algorithmes
- **Emscripten** : Compilation C++ → WebAssembly
- **WebAssembly** : Exécution native dans le navigateur
- **React 18** : Interface utilisateur
- **CSS3** : Animations et styles

## 📈 Optimisations

- Utilisation de `std::priority_queue` pour l'efficacité
- Mouvements diagonaux avec coût ajusté (√2)
- Animation par lots pour réduire les re-renders React
- WebAssembly pour des performances natives

## 🤝 Contributions

Les contributions sont les bienvenues ! N'hésitez pas à :
- Signaler des bugs
- Proposer de nouvelles fonctionnalités
- Améliorer la documentation

## 📝 Licence

MIT License - Libre d'utilisation et de modification

## 🎓 Ressources pour apprendre

- [Introduction à WebAssembly](https://webassembly.org/)
- [Documentation Emscripten](https://emscripten.org/docs/)
- [Algorithme A*](https://en.wikipedia.org/wiki/A*_search_algorithm)
- [Algorithme de Dijkstra](https://en.wikipedia.org/wiki/Dijkstra%27s_algorithm)

## 📧 Contact

Pour toute question, n'hésitez pas à ouvrir une issue !

---

**Fait avec ❤️ en C++ et React**
