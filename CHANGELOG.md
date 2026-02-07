# Changelog - Pathfinding Visualizer

Toutes les modifications notables de ce projet sont documentées dans ce fichier.

## [1.0.0] - 2026-02-06

### 🎉 Version Initiale

#### Backend C++ / WebAssembly
- ✨ Implémentation de l'algorithme de Dijkstra
- ✨ Implémentation de l'algorithme A* avec heuristique euclidienne
- ✨ Support de 8 directions de mouvement (horizontal, vertical, diagonal)
- ✨ Coût ajusté pour les mouvements diagonaux (√2)
- ✨ Validation robuste des positions et chemins
- ✨ Reconstruction optimale des chemins
- ✨ Bindings Emscripten pour l'intégration JavaScript
- ✅ Suite de tests unitaires complète (8 tests)

#### Frontend React
- ✨ Interface utilisateur interactive avec grille 25×40
- ✨ Dessin de murs par clic-glisser
- ✨ Sélection d'algorithme (Dijkstra / A*)
- ✨ Animations fluides pour la visualisation
- ✨ Affichage des statistiques en temps réel:
  - Nombre de nœuds visités
  - Longueur du chemin
  - Distance totale
  - Temps d'exécution
- ✨ Génération de labyrinthes aléatoires
- ✨ Fonctions d'effacement (murs / chemin)
- ✨ Design responsive avec thème dégradé violet
- ✨ Légende interactive

#### Outils de développement
- 📦 Script d'installation automatique (`setup.sh`)
- 📦 Makefile avec commandes pratiques
- 📦 Script de compilation WebAssembly (`build.sh`)
- 📦 Configuration npm/React complète

#### Documentation
- 📚 README.md complet avec guide d'installation
- 📚 QUICKSTART.md pour démarrage rapide
- 📚 ARCHITECTURE.md avec détails techniques
- 📚 PROJECT_SUMMARY.md récapitulatif
- 📚 EXAMPLES.md avec cas d'usage pratiques
- 📚 LISEZMOI_ARCHIVE.md pour l'archive ZIP
- 📚 Commentaires inline dans tout le code

#### Fichiers supplémentaires
- 📄 .gitignore configuré
- 📄 mazeExamples.js avec générateurs de labyrinthes
- 📄 Tests unitaires C++ (`pathfinding_test.cpp`)

#### Performances
- ⚡ Compilation WebAssembly avec optimisation -O3
- ⚡ Priority queue optimisée en C++
- ⚡ Temps d'exécution < 5ms pour grilles 25×40
- ⚡ Support de grilles jusqu'à 100×100

### 🎨 Caractéristiques visuelles
- 🎨 Animations CSS pour nœuds visités et chemin
- 🎨 Palette de couleurs moderne
- 🎨 Icônes emoji pour les boutons
- 🎨 Effet de survol sur les cellules

### 🔧 Configuration
- Node.js: Compatible avec v14+
- React: Version 18.2.0
- Emscripten: Compatible avec 3.1.0+
- C++: Standard C++17

---

## Versions futures (Roadmap)

### [1.1.0] - Prévue
- [ ] Ajout de l'algorithme BFS (Breadth-First Search)
- [ ] Ajout de l'algorithme DFS (Depth-First Search)
- [ ] Ajout de Greedy Best-First Search
- [ ] Mode de comparaison simultanée (2 algorithmes côte à côte)

### [1.2.0] - Prévue
- [ ] Poids variables pour les cellules (terrain)
- [ ] Éditeur de niveau avancé
- [ ] Sauvegarde/chargement de labyrinthes
- [ ] Export des résultats en JSON/CSV

### [1.3.0] - Prévue
- [ ] Grilles 3D (pathfinding en 3 dimensions)
- [ ] Web Workers pour les calculs parallèles
- [ ] Mode sombre / thèmes personnalisables
- [ ] Graphiques de performance

### [2.0.0] - Future
- [ ] Multi-agents (plusieurs points de départ/arrivée)
- [ ] Algorithmes avancés (Jump Point Search, Theta*)
- [ ] Mode multi-joueur en temps réel
- [ ] API REST pour intégration externe

---

## Types de changements
- `✨ Nouveau` - Nouvelle fonctionnalité
- `🔧 Modifié` - Modification d'une fonctionnalité existante
- `🐛 Corrigé` - Correction de bug
- `🗑️ Supprimé` - Suppression de fonctionnalité
- `⚡ Performance` - Amélioration de performance
- `📚 Documentation` - Mise à jour de la documentation
- `🎨 Style` - Changements de style/UI
- `♻️ Refactoring` - Refactorisation du code
- `✅ Tests` - Ajout ou modification de tests
- `🔒 Sécurité` - Correction de sécurité

---

## Historique des versions

### Version 1.0.0 (2026-02-06)
- Release initiale complète
- Tous les composants fonctionnels
- Documentation exhaustive
- Tests unitaires complets

---

**Projet maintenu activement** 🚀

Pour signaler un bug ou proposer une fonctionnalité, veuillez créer une issue dans le dépôt du projet.
