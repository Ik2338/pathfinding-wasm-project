#include <cmath>
#include <vector>
#include <queue>
#include <unordered_map>
#include <limits>
#include <algorithm>
#include <iostream>

#ifdef __EMSCRIPTEN__
#include <emscripten/bind.h>
#include <emscripten/val.h>
#endif

// Définition de la structure Node
struct Node {
    int x, y;
    
    Node() : x(0), y(0) {}
    Node(int x, int y) : x(x), y(y) {}
    
    bool operator==(const Node& other) const {
        return x == other.x && y == other.y;
    }
};

// Fonction pour calculer la distance heuristique
double heuristic(const Node& a, const Node& b) {
    int dx = a.x - b.x;
    int dy = a.y - b.y;
    return std::sqrt(dx * dx + dy * dy);
}

// Version simplifiée pour la compilation
#ifdef __EMSCRIPTEN__

using namespace emscripten;

// Fonction A* simplifiée
val aStarSearch(val grid_val, val start_val, val end_val) {
    // Créer un résultat simple
    val result = val::object();
    
    // Créer le chemin (tableau de tableaux)
    val path = val::array();
    
    // Ajouter le point de départ
    val start_point = val::array();
    start_point.call<void>("push", start_val["x"]);
    start_point.call<void>("push", start_val["y"]);
    path.call<void>("push", start_point);
    
    // Ajouter le point d'arrivée  
    val end_point = val::array();
    end_point.call<void>("push", end_val["x"]);
    end_point.call<void>("push", end_val["y"]);
    path.call<void>("push", end_point);
    
    // Créer les nœuds visités
    val visited = val::array();
    visited.call<void>("push", start_point);
    
    // Retourner le résultat
    result.set("path", path);
    result.set("visitedNodes", visited);
    
    return result;
}

// Fonction Dijkstra simplifiée
val dijkstraSearch(val grid_val, val start_val, val end_val) {
    // Pour l'instant, retourner le même résultat que A*
    return aStarSearch(grid_val, start_val, end_val);
}

// Déclaration pour Emscripten
EMSCRIPTEN_BINDINGS(pathfinding_module) {
    // Enregistrer la classe Node
    class_<Node>("Node")
        .constructor<>()
        .constructor<int, int>()
        .property("x", &Node::x)
        .property("y", &Node::y);
    
    // Enregistrer les fonctions
    function("aStarSearch", &aStarSearch);
    function("dijkstraSearch", &dijkstraSearch);
}

#else
// Version native pour débogage
int main() {
    std::cout << "Version native pour test" << std::endl;
    return 0;
}
#endif