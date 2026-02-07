# 🏗️ Architecture Technique - Pathfinding Visualizer

## Vue d'ensemble

Ce projet démontre l'intégration de C++ et React via WebAssembly pour créer une application web performante de visualisation d'algorithmes de pathfinding.

## Architecture en couches

```
┌─────────────────────────────────────────────────┐
│           Frontend (React)                      │
│  - Interface utilisateur                        │
│  - Gestion de l'état                           │
│  - Animations et visualisation                  │
└─────────────────┬───────────────────────────────┘
                  │
                  │ JavaScript API
                  │
┌─────────────────▼───────────────────────────────┐
│        WebAssembly Module                       │
│  - Glue code (Emscripten)                      │
│  - Bindings JavaScript ↔ C++                   │
└─────────────────┬───────────────────────────────┘
                  │
                  │ Emscripten Bindings
                  │
┌─────────────────▼───────────────────────────────┐
│         Backend (C++)                           │
│  - Algorithmes Dijkstra & A*                   │
│  - Structures de données optimisées            │
│  - Logique métier                               │
└─────────────────────────────────────────────────┘
```

## Composants principaux

### 1. Backend C++ (`pathfinding.cpp`)

#### Classes et structures

**Structure `Node`**
```cpp
struct Node {
    int x, y;           // Position dans la grille
    double g, h, f;     // Coûts pour A* (g: coût actuel, h: heuristique, f: total)
    int parentX, parentY; // Pour reconstruire le chemin
};
```

**Classe `PathFinder`**
- Gère la grille 2D
- Implémente Dijkstra et A*
- Valide les mouvements
- Reconstruit les chemins

#### Algorithmes implémentés

**Dijkstra**
- Complexité temporelle: O((V + E) log V) où V = nœuds, E = arêtes
- Garantit le chemin le plus court
- Explore uniformément dans toutes les directions
- Utilise une priority queue basée sur la distance

**A***
- Complexité temporelle: O(b^d) où b = branching factor, d = profondeur
- Utilise l'heuristique de distance euclidienne
- Plus rapide que Dijkstra grâce à la recherche guidée
- Optimal si l'heuristique est admissible

#### Mouvements supportés

8 directions avec coût ajusté:
```cpp
// Horizontal/Vertical: coût = 1.0
// Diagonal: coût = √2 ≈ 1.414
int dx[] = {-1, 1, 0, 0, -1, -1, 1, 1};
int dy[] = {0, 0, -1, 1, -1, 1, -1, 1};
```

### 2. Compilation WebAssembly

#### Commande Emscripten

```bash
emcc pathfinding.cpp \
    -o pathfinding.js \
    -s WASM=1 \                      # Activer WebAssembly
    -s MODULARIZE=1 \                # Module ES6
    -s EXPORT_ES6=1 \                # Export ES6
    -s EXPORT_NAME="createPathfindingModule" \
    -s ALLOW_MEMORY_GROWTH=1 \       # Mémoire dynamique
    -lembind \                       # Bindings C++/JS
    -O3                              # Optimisation maximale
```

#### Bindings Emscripten

```cpp
EMSCRIPTEN_BINDINGS(pathfinding_module) {
    class_<PathFinder>("PathFinder")
        .constructor<>()
        .function("setGrid", &PathFinder::setGrid)
        .function("dijkstra", &PathFinder::dijkstra)
        .function("aStar", &PathFinder::aStar);
}
```

### 3. Frontend React

#### Composant principal: `PathfindingVisualizer.jsx`

**État React**
```javascript
const [grid, setGrid] = useState([]);           // Grille 2D
const [pathfinderModule, setPathfinderModule] = useState(null); // Module WASM
const [isRunning, setIsRunning] = useState(false); // État d'exécution
const [stats, setStats] = useState(null);       // Statistiques
```

**Chargement du module WASM**
```javascript
useEffect(() => {
  const loadWasm = async () => {
    const Module = await import('./pathfinding.js');
    const instance = await Module.default();
    const PathFinder = new instance.PathFinder();
    setPathfinderModule(PathFinder);
  };
  loadWasm();
}, []);
```

**Communication avec WASM**
```javascript
// Passer la grille JavaScript au module C++
pathfinderModule.setGrid(grid);

// Appeler l'algorithme
const result = pathfinderModule.aStar(startX, startY, endX, endY);

// Extraire les résultats
for (let i = 0; i < result.path.size(); i++) {
  path.push({
    x: result.path.get(i).x,
    y: result.path.get(i).y
  });
}
```

## Flux de données

### 1. Initialisation
```
User Action → React State → Grid Creation
                ↓
         WASM Module Load
```

### 2. Dessin de murs
```
Mouse Events → React Event Handlers → Grid State Update → UI Re-render
```

### 3. Exécution de l'algorithme
```
User Click "Visualize"
    ↓
Convert JS Grid → Pass to WASM (setGrid)
    ↓
Execute C++ Algorithm (dijkstra/aStar)
    ↓
Return Results (visited nodes, path, distance)
    ↓
Animate Results in React (setTimeout loop)
    ↓
Display Statistics
```

## Optimisations de performance

### Backend C++

1. **Priority Queue**: `std::priority_queue` pour O(log n) insertions
2. **Vecteurs**: Allocation continue en mémoire
3. **Inline functions**: Réduction des appels de fonction
4. **Optimisation -O3**: Emscripten compile avec optimisations maximales

### Frontend React

1. **Memoization**: Éviter les re-renders inutiles
2. **Animation par lots**: Regrouper les mises à jour DOM
3. **CSS Animations**: Utiliser le GPU pour les animations
4. **Event Delegation**: Optimiser les événements de souris

### WebAssembly

1. **Exécution native**: Performance proche du code machine
2. **Pas de garbage collection**: Gestion manuelle de la mémoire
3. **SIMD potentiel**: Instructions vectorielles (futur)

## Structure de fichiers

```
pathfinding-wasm-project/
├── backend/
│   ├── pathfinding.cpp          # Code C++ source
│   ├── build.sh                 # Script de compilation
│   ├── pathfinding.js           # Glue code généré
│   └── pathfinding.wasm         # Binaire WebAssembly
│
├── frontend/
│   ├── public/
│   │   ├── index.html           # HTML principal
│   │   ├── pathfinding.js       # Module WASM (copié)
│   │   └── pathfinding.wasm     # Binaire WASM (copié)
│   │
│   ├── src/
│   │   ├── App.js               # Composant racine
│   │   ├── App.css              # Styles globaux
│   │   ├── index.js             # Point d'entrée React
│   │   ├── PathfindingVisualizer.jsx  # Composant principal
│   │   ├── PathfindingVisualizer.css  # Styles du visualiseur
│   │   └── mazeExamples.js      # Exemples de labyrinthes
│   │
│   └── package.json             # Dépendances npm
│
├── README.md                    # Documentation principale
├── QUICKSTART.md                # Guide de démarrage
├── ARCHITECTURE.md              # Ce fichier
├── setup.sh                     # Script d'installation
└── .gitignore                   # Fichiers à ignorer
```

## Cycle de développement

### 1. Modifier le C++
```bash
cd backend
# Éditer pathfinding.cpp
./build.sh
cp pathfinding.{js,wasm} ../frontend/public/
```

### 2. Modifier le React
```bash
cd frontend
# Éditer les fichiers .jsx/.css
# Le serveur de développement recharge automatiquement
```

### 3. Tester
```bash
cd frontend
npm start
# Ouvrir http://localhost:3000
```

## Considérations de sécurité

1. **Validation d'entrée**: Toujours valider les coordonnées
2. **Limites de grille**: Empêcher les débordements de mémoire
3. **Timeout**: Limiter le temps d'exécution des algorithmes
4. **Sandbox WebAssembly**: Exécution isolée du code C++

## Performance attendue

### Benchmarks typiques (grille 25×40)

| Algorithme | Nœuds visités | Temps (ms) |
|------------|---------------|------------|
| Dijkstra   | ~400-600      | 2-5 ms     |
| A*         | ~150-300      | 1-3 ms     |

*Note: Les performances peuvent varier selon le navigateur et le matériel*

## Extensions possibles

1. **Nouveaux algorithmes**: BFS, DFS, Greedy Best-First
2. **Poids des arêtes**: Terrain avec coûts variables
3. **Multi-threading**: Web Workers pour les gros labyrinthes
4. **3D**: Grilles tridimensionnelles
5. **Éditeur de niveau**: Sauvegarder/charger des labyrinthes
6. **Comparaison en temps réel**: Exécuter plusieurs algorithmes simultanément

## Technologies et versions

- **C++**: C++17
- **Emscripten**: 3.1.0+ (recommandé)
- **React**: 18.2.0
- **WebAssembly**: WASM32
- **Node.js**: 14.0.0+

## Références

- [WebAssembly MDN](https://developer.mozilla.org/en-US/docs/WebAssembly)
- [Emscripten Documentation](https://emscripten.org/docs/)
- [React Documentation](https://react.dev/)
- [Pathfinding Algorithms](https://theory.stanford.edu/~amitp/GameProgramming/)

---

**Architecture conçue pour la performance, la maintenabilité et l'extensibilité** 🚀
