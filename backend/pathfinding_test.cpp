#include <iostream>
#include <vector>
#include <cassert>
#include <cmath>
#include <limits>

// Version de test sans Emscripten bindings
// Pour compiler: g++ -std=c++17 pathfinding_test.cpp -o pathfinding_test

struct Node {
    int x, y;
    double g, h, f;
    int parentX, parentY;
    
    Node() : x(0), y(0), g(0), h(0), f(0), parentX(-1), parentY(-1) {}
    Node(int x, int y) : x(x), y(y), g(0), h(0), f(0), parentX(-1), parentY(-1) {}
};

struct PathResult {
    std::vector<std::pair<int, int>> path;
    std::vector<std::pair<int, int>> visited;
    double distance;
    bool found;
};

class PathFinderTest {
private:
    std::vector<std::vector<int>> grid;
    int rows, cols;
    
    bool isValid(int x, int y) {
        return x >= 0 && x < rows && y >= 0 && y < cols;
    }
    
    bool isWalkable(int x, int y) {
        return isValid(x, y) && grid[x][y] == 0;
    }
    
    double heuristic(int x1, int y1, int x2, int y2) {
        return std::sqrt((x1 - x2) * (x1 - x2) + (y1 - y2) * (y1 - y2));
    }

public:
    PathFinderTest() : rows(0), cols(0) {}
    
    void setGrid(const std::vector<std::vector<int>>& g) {
        grid = g;
        rows = grid.size();
        cols = rows > 0 ? grid[0].size() : 0;
    }
    
    PathResult aStar(int startX, int startY, int endX, int endY) {
        PathResult result;
        result.found = false;
        result.distance = 0;
        
        if (!isWalkable(startX, startY) || !isWalkable(endX, endY)) {
            return result;
        }
        
        std::vector<std::vector<Node>> nodes(rows, std::vector<Node>(cols));
        std::vector<std::vector<bool>> closedList(rows, std::vector<bool>(cols, false));
        
        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                nodes[i][j] = Node(i, j);
                nodes[i][j].g = std::numeric_limits<double>::infinity();
                nodes[i][j].h = std::numeric_limits<double>::infinity();
                nodes[i][j].f = std::numeric_limits<double>::infinity();
            }
        }
        
        std::vector<Node> openList;
        
        nodes[startX][startY].g = 0;
        nodes[startX][startY].h = heuristic(startX, startY, endX, endY);
        nodes[startX][startY].f = nodes[startX][startY].h;
        openList.push_back(nodes[startX][startY]);
        
        int dx[] = {-1, 1, 0, 0, -1, -1, 1, 1};
        int dy[] = {0, 0, -1, 1, -1, 1, -1, 1};
        
        while (!openList.empty()) {
            // Trouver le noeud avec le plus petit f
            int minIdx = 0;
            for (size_t i = 1; i < openList.size(); i++) {
                if (openList[i].f < openList[minIdx].f) {
                    minIdx = i;
                }
            }
            
            Node current = openList[minIdx];
            openList.erase(openList.begin() + minIdx);
            
            int x = current.x;
            int y = current.y;
            
            if (closedList[x][y]) continue;
            closedList[x][y] = true;
            
            result.visited.push_back({x, y});
            
            if (x == endX && y == endY) {
                // Reconstruire le chemin
                int cx = endX, cy = endY;
                while (cx != -1 && cy != -1) {
                    result.path.push_back({cx, cy});
                    int tempX = nodes[cx][cy].parentX;
                    int tempY = nodes[cx][cy].parentY;
                    cx = tempX;
                    cy = tempY;
                }
                std::reverse(result.path.begin(), result.path.end());
                result.distance = nodes[endX][endY].g;
                result.found = true;
                return result;
            }
            
            for (int i = 0; i < 8; i++) {
                int nx = x + dx[i];
                int ny = y + dy[i];
                
                if (!isWalkable(nx, ny) || closedList[nx][ny]) continue;
                
                double cost = (i < 4) ? 1.0 : std::sqrt(2.0);
                double tentativeG = nodes[x][y].g + cost;
                
                if (tentativeG < nodes[nx][ny].g) {
                    nodes[nx][ny].parentX = x;
                    nodes[nx][ny].parentY = y;
                    nodes[nx][ny].g = tentativeG;
                    nodes[nx][ny].h = heuristic(nx, ny, endX, endY);
                    nodes[nx][ny].f = nodes[nx][ny].g + nodes[nx][ny].h;
                    openList.push_back(nodes[nx][ny]);
                }
            }
        }
        
        return result;
    }
};

// Tests unitaires
void testEmptyGrid() {
    std::cout << "Test 1: Grille vide..." << std::flush;
    
    PathFinderTest pf;
    std::vector<std::vector<int>> grid(10, std::vector<int>(10, 0));
    pf.setGrid(grid);
    
    auto result = pf.aStar(0, 0, 9, 9);
    
    assert(result.found == true);
    assert(result.path.size() > 0);
    assert(result.path[0].first == 0 && result.path[0].second == 0);
    assert(result.path.back().first == 9 && result.path.back().second == 9);
    
    std::cout << " ✓ Passé" << std::endl;
}

void testWithWalls() {
    std::cout << "Test 2: Grille avec murs..." << std::flush;
    
    PathFinderTest pf;
    std::vector<std::vector<int>> grid(10, std::vector<int>(10, 0));
    
    // Créer un mur vertical
    for (int i = 0; i < 8; i++) {
        grid[i][5] = 1;
    }
    
    pf.setGrid(grid);
    auto result = pf.aStar(0, 0, 0, 9);
    
    assert(result.found == true);
    assert(result.path.size() > 0);
    
    // Vérifier qu'aucun point du chemin n'est un mur
    for (const auto& point : result.path) {
        assert(grid[point.first][point.second] == 0);
    }
    
    std::cout << " ✓ Passé" << std::endl;
}

void testNoPath() {
    std::cout << "Test 3: Aucun chemin possible..." << std::flush;
    
    PathFinderTest pf;
    std::vector<std::vector<int>> grid(10, std::vector<int>(10, 0));
    
    // Créer un mur complet qui bloque le chemin
    for (int i = 0; i < 10; i++) {
        grid[5][i] = 1;
    }
    
    pf.setGrid(grid);
    auto result = pf.aStar(0, 0, 9, 9);
    
    assert(result.found == false);
    assert(result.path.size() == 0);
    
    std::cout << " ✓ Passé" << std::endl;
}

void testSameStartEnd() {
    std::cout << "Test 4: Départ = Arrivée..." << std::flush;
    
    PathFinderTest pf;
    std::vector<std::vector<int>> grid(10, std::vector<int>(10, 0));
    pf.setGrid(grid);
    
    auto result = pf.aStar(5, 5, 5, 5);
    
    assert(result.found == true);
    assert(result.path.size() == 1);
    assert(result.distance == 0);
    
    std::cout << " ✓ Passé" << std::endl;
}

void testDiagonalPath() {
    std::cout << "Test 5: Chemin diagonal..." << std::flush;
    
    PathFinderTest pf;
    std::vector<std::vector<int>> grid(10, std::vector<int>(10, 0));
    pf.setGrid(grid);
    
    auto result = pf.aStar(0, 0, 5, 5);
    
    assert(result.found == true);
    
    // La distance diagonale devrait être environ 5 * sqrt(2)
    double expectedDist = 5 * std::sqrt(2.0);
    assert(std::abs(result.distance - expectedDist) < 0.1);
    
    std::cout << " ✓ Passé" << std::endl;
}

void testLargeGrid() {
    std::cout << "Test 6: Grande grille (100x100)..." << std::flush;
    
    PathFinderTest pf;
    std::vector<std::vector<int>> grid(100, std::vector<int>(100, 0));
    pf.setGrid(grid);
    
    auto result = pf.aStar(0, 0, 99, 99);
    
    assert(result.found == true);
    assert(result.path.size() > 0);
    
    std::cout << " ✓ Passé (distance: " << result.distance 
              << ", nœuds visités: " << result.visited.size() << ")" << std::endl;
}

void testMaze() {
    std::cout << "Test 7: Labyrinthe complexe..." << std::flush;
    
    PathFinderTest pf;
    std::vector<std::vector<int>> grid(20, std::vector<int>(20, 0));
    
    // Créer un labyrinthe en spirale
    for (int i = 0; i < 15; i++) {
        grid[5][5 + i] = 1;
        grid[5 + i][19] = 1;
    }
    for (int i = 0; i < 14; i++) {
        grid[19][5 + i] = 1;
    }
    
    pf.setGrid(grid);
    auto result = pf.aStar(0, 0, 19, 0);
    
    assert(result.found == true);
    
    std::cout << " ✓ Passé (chemin de longueur: " << result.path.size() << ")" << std::endl;
}

void testInvalidStartEnd() {
    std::cout << "Test 8: Positions invalides..." << std::flush;
    
    PathFinderTest pf;
    std::vector<std::vector<int>> grid(10, std::vector<int>(10, 0));
    grid[5][5] = 1; // Mur
    
    pf.setGrid(grid);
    
    // Départ sur un mur
    auto result1 = pf.aStar(5, 5, 9, 9);
    assert(result1.found == false);
    
    // Arrivée sur un mur
    auto result2 = pf.aStar(0, 0, 5, 5);
    assert(result2.found == false);
    
    std::cout << " ✓ Passé" << std::endl;
}

int main() {
    std::cout << "\n==================================" << std::endl;
    std::cout << "Tests unitaires PathFinding A*" << std::endl;
    std::cout << "==================================" << std::endl;
    std::cout << std::endl;
    
    try {
        testEmptyGrid();
        testWithWalls();
        testNoPath();
        testSameStartEnd();
        testDiagonalPath();
        testLargeGrid();
        testMaze();
        testInvalidStartEnd();
        
        std::cout << std::endl;
        std::cout << "==================================" << std::endl;
        std::cout << "✓ Tous les tests ont réussi!" << std::endl;
        std::cout << "==================================" << std::endl;
        std::cout << std::endl;
        
        return 0;
    } catch (const std::exception& e) {
        std::cerr << "\n✗ Erreur: " << e.what() << std::endl;
        return 1;
    }
}
