import React, { useState, useEffect, useRef } from 'react';
import './PathfindingVisualizer.css';
import PathFinderJS from './PathFinderJS';

const PathfindingVisualizer = () => {
  const [grid, setGrid] = useState([]);
  const [startNode, setStartNode] = useState({ x: 5, y: 5 });
  const [endNode, setEndNode] = useState({ x: 15, y: 25 });
  const [isDrawing, setIsDrawing] = useState(false);
  const [algorithm, setAlgorithm] = useState('astar');
  const [pathfinderModule, setPathfinderModule] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [stats, setStats] = useState(null);
  const [usingWasm, setUsingWasm] = useState(false);
  
  const rows = 25;
  const cols = 40;
  
  // Initialiser la grille
  useEffect(() => {
    const initialGrid = Array(rows).fill(null).map(() => 
      Array(cols).fill(0)
    );
    setGrid(initialGrid);
  }, []);
  
  // Charger le module WebAssembly ou utiliser le fallback JavaScript
  useEffect(() => {
    const loadPathfinder = async () => {
      try {
        const createModule = await import('../public/pathfinding.js');

        const instance = await createModule.default();
        const PathFinder = new instance.PathFinder();
        setPathfinderModule(PathFinder);
        setUsingWasm(true);
        console.log('✅ Module WebAssembly chargé avec succès');
      } catch (error) {
        // Utiliser le fallback JavaScript
        console.warn('⚠️ WebAssembly non disponible, utilisation du fallback JavaScript');
        console.warn('Erreur:', error.message);
        const pathfinder = new PathFinderJS();
        setPathfinderModule(pathfinder);
        setUsingWasm(false);
        console.log('✅ Fallback JavaScript activé');
      }
    };
    
    loadPathfinder();
  }, []);
  
  const handleMouseDown = (row, col) => {
    setIsDrawing(true);
    toggleWall(row, col);
  };
  
  const handleMouseEnter = (row, col) => {
    if (isDrawing) {
      toggleWall(row, col);
    }
  };
  
  const handleMouseUp = () => {
    setIsDrawing(false);
  };
  
  const toggleWall = (row, col) => {
    if ((row === startNode.x && col === startNode.y) || 
        (row === endNode.x && col === endNode.y)) {
      return;
    }
    
    const newGrid = grid.map((r, i) => 
      r.map((cell, j) => {
        if (i === row && j === col) {
          return cell === 0 ? 1 : 0;
        }
        return cell;
      })
    );
    setGrid(newGrid);
  };
  
  const clearPath = () => {
    document.querySelectorAll('.node').forEach(node => {
      node.classList.remove('visited', 'path');
    });
    setStats(null);
  };
  
  const clearWalls = () => {
    const clearedGrid = Array(rows).fill(null).map(() => 
      Array(cols).fill(0)
    );
    setGrid(clearedGrid);
    clearPath();
  };
  
  const visualizePath = async () => {
    if (!pathfinderModule || isRunning) return;
    
    clearPath();
    setIsRunning(true);
    
    // Passer la grille au module
    pathfinderModule.setGrid(grid);
    
    const startTime = performance.now();
    
    // Exécuter l'algorithme
    let result;
    if (algorithm === 'dijkstra') {
      result = pathfinderModule.dijkstra(startNode.x, startNode.y, endNode.x, endNode.y);
    } else {
      result = pathfinderModule.aStar(startNode.x, startNode.y, endNode.x, endNode.y);
    }
    
    const endTime = performance.now();
    
    if (!result) {
      alert('Aucun chemin trouvé!');
      setIsRunning(false);
      return;
    }
    
    // Convertir les résultats selon le type de module
    let visited = [];
    let path = [];
    
    if (usingWasm) {
      // Format WebAssembly
      for (let i = 0; i < result.visited.size(); i++) {
        visited.push({
          x: result.visited.get(i).x,
          y: result.visited.get(i).y
        });
      }
      
      for (let i = 0; i < result.path.size(); i++) {
        path.push({
          x: result.path.get(i).x,
          y: result.path.get(i).y
        });
      }
    } else {
      // Format JavaScript
      visited = result.visited;
      path = result.path;
    }
    
    // Animer les nœuds visités
    for (let i = 0; i < visited.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 10));
      const node = document.getElementById(`node-${visited[i].x}-${visited[i].y}`);
      if (node) {
        node.classList.add('visited');
      }
    }
    
    // Animer le chemin
    for (let i = 0; i < path.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 30));
      const node = document.getElementById(`node-${path[i].x}-${path[i].y}`);
      if (node) {
        node.classList.add('path');
      }
    }
    
    setStats({
      algorithm: algorithm === 'dijkstra' ? 'Dijkstra' : 'A*',
      nodesVisited: visited.length,
      pathLength: path.length,
      distance: result.distance.toFixed(2),
      time: (endTime - startTime).toFixed(2),
      backend: usingWasm ? 'WebAssembly (C++)' : 'JavaScript'
    });
    
    setIsRunning(false);
  };
  
  const generateMaze = () => {
    const mazeGrid = Array(rows).fill(null).map(() => 
      Array(cols).fill(0)
    );
    
    // Génération simple de labyrinthe
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        if (Math.random() < 0.3 && 
            !(i === startNode.x && j === startNode.y) && 
            !(i === endNode.x && j === endNode.y)) {
          mazeGrid[i][j] = 1;
        }
      }
    }
    
    setGrid(mazeGrid);
    clearPath();
  };
  
  const getCellClass = (row, col) => {
    if (row === startNode.x && col === startNode.y) return 'node start';
    if (row === endNode.x && col === endNode.y) return 'node end';
    if (grid[row] && grid[row][col] === 1) return 'node wall';
    return 'node';
  };
  
  return (
    <div className="visualizer-container">
      <header className="header">
        <h1>🗺️ Pathfinding Visualizer</h1>
        <p className="subtitle">C++ WebAssembly + React</p>
      </header>
      
      <div className="controls">
        <div className="control-group">
          <label>Algorithme:</label>
          <select 
            value={algorithm} 
            onChange={(e) => setAlgorithm(e.target.value)}
            disabled={isRunning}
          >
            <option value="astar">A* (A-Star)</option>
            <option value="dijkstra">Dijkstra</option>
          </select>
        </div>
        
        <button 
          onClick={visualizePath} 
          disabled={isRunning || !pathfinderModule}
          className="btn-primary"
        >
          {isRunning ? '⏳ En cours...' : '▶️ Visualiser'}
        </button>
        
        <button onClick={clearPath} disabled={isRunning} className="btn-secondary">
          🧹 Effacer le chemin
        </button>
        
        <button onClick={clearWalls} disabled={isRunning} className="btn-secondary">
          🗑️ Effacer les murs
        </button>
        
        <button onClick={generateMaze} disabled={isRunning} className="btn-secondary">
          🎲 Labyrinthe aléatoire
        </button>
      </div>
      
      {stats && (
        <div className="stats">
          <div className="stat-item">
            <span className="stat-label">Algorithme:</span>
            <span className="stat-value">{stats.algorithm}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Backend:</span>
            <span className="stat-value">{stats.backend}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Nœuds visités:</span>
            <span className="stat-value">{stats.nodesVisited}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Longueur du chemin:</span>
            <span className="stat-value">{stats.pathLength}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Distance:</span>
            <span className="stat-value">{stats.distance}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Temps d'exécution:</span>
            <span className="stat-value">{stats.time} ms</span>
          </div>
        </div>
      )}
      
      <div className="legend">
        <div className="legend-item">
          <div className="legend-color start"></div>
          <span>Départ</span>
        </div>
        <div className="legend-item">
          <div className="legend-color end"></div>
          <span>Arrivée</span>
        </div>
        <div className="legend-item">
          <div className="legend-color wall"></div>
          <span>Mur</span>
        </div>
        <div className="legend-item">
          <div className="legend-color visited"></div>
          <span>Visité</span>
        </div>
        <div className="legend-item">
          <div className="legend-color path"></div>
          <span>Chemin</span>
        </div>
      </div>
      
      <div className="grid-container">
        {grid.map((row, rowIdx) => (
          <div key={rowIdx} className="grid-row">
            {row.map((cell, colIdx) => (
              <div
                key={`${rowIdx}-${colIdx}`}
                id={`node-${rowIdx}-${colIdx}`}
                className={getCellClass(rowIdx, colIdx)}
                onMouseDown={() => handleMouseDown(rowIdx, colIdx)}
                onMouseEnter={() => handleMouseEnter(rowIdx, colIdx)}
                onMouseUp={handleMouseUp}
              />
            ))}
          </div>
        ))}
      </div>
      
      <div className="instructions">
        <h3>Instructions:</h3>
        <ul>
          <li>Cliquez et faites glisser pour dessiner des murs</li>
          <li>Choisissez l'algorithme (A* ou Dijkstra)</li>
          <li>Cliquez sur "Visualiser" pour voir l'algorithme en action</li>
          <li>A* utilise une heuristique pour trouver le chemin plus rapidement</li>
          <li><strong>Backend actuel: {usingWasm ? '🚀 WebAssembly (C++)' : '⚡ JavaScript (Fallback)'}</strong></li>
        </ul>
      </div>
    </div>
  );
};

export default PathfindingVisualizer;