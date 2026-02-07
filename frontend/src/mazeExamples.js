// Exemples de grilles/labyrinthes prédéfinis pour tester les algorithmes

export const MAZE_EXAMPLES = {
  // Labyrinthe simple avec un chemin direct
  simple: {
    name: "Simple Path",
    description: "Un chemin simple avec quelques obstacles",
    start: { x: 5, y: 5 },
    end: { x: 15, y: 30 },
    walls: [
      // Mur vertical
      ...Array.from({ length: 10 }, (_, i) => ({ x: 10, y: 15 + i })),
    ]
  },

  // Labyrinthe en spirale
  spiral: {
    name: "Spiral Maze",
    description: "Un labyrinthe en spirale",
    start: { x: 1, y: 1 },
    end: { x: 12, y: 20 },
    walls: [
      // Créer une spirale
      ...Array.from({ length: 20 }, (_, i) => ({ x: 5, y: 5 + i })),
      ...Array.from({ length: 15 }, (_, i) => ({ x: 5 + i, y: 25 })),
      ...Array.from({ length: 18 }, (_, i) => ({ x: 20, y: 7 + i })),
      ...Array.from({ length: 13 }, (_, i) => ({ x: 7 + i, y: 7 })),
      ...Array.from({ length: 14 }, (_, i) => ({ x: 7, y: 9 + i })),
      ...Array.from({ length: 11 }, (_, i) => ({ x: 9 + i, y: 23 })),
    ]
  },

  // Labyrinthe avec multiples chemins
  multiPath: {
    name: "Multiple Paths",
    description: "Plusieurs chemins possibles",
    start: { x: 5, y: 5 },
    end: { x: 15, y: 35 },
    walls: [
      // Obstacles dispersés
      ...Array.from({ length: 8 }, (_, i) => ({ x: 8, y: 10 + i * 2 })),
      ...Array.from({ length: 8 }, (_, i) => ({ x: 12, y: 11 + i * 2 })),
      ...Array.from({ length: 8 }, (_, i) => ({ x: 16, y: 10 + i * 2 })),
    ]
  },

  // Labyrinthe dense
  dense: {
    name: "Dense Maze",
    description: "Un labyrinthe très dense",
    start: { x: 1, y: 1 },
    end: { x: 23, y: 38 },
    walls: generateDenseMaze(25, 40)
  }
};

// Fonction pour générer un labyrinthe dense
function generateDenseMaze(rows, cols) {
  const walls = [];
  
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      // 35% de chance d'être un mur
      if (Math.random() < 0.35) {
        // Éviter les positions de départ et d'arrivée
        if (!((i === 1 && j === 1) || (i === 23 && j === 38))) {
          walls.push({ x: i, y: j });
        }
      }
    }
  }
  
  return walls;
}

// Fonction pour appliquer un exemple de labyrinthe à la grille
export function applyMazeExample(exampleKey, rows, cols) {
  const example = MAZE_EXAMPLES[exampleKey];
  if (!example) return null;
  
  const grid = Array(rows).fill(null).map(() => Array(cols).fill(0));
  
  // Placer les murs
  example.walls.forEach(wall => {
    if (wall.x < rows && wall.y < cols) {
      grid[wall.x][wall.y] = 1;
    }
  });
  
  return {
    grid,
    start: example.start,
    end: example.end,
    name: example.name,
    description: example.description
  };
}

// Générateurs de patterns
export const PATTERN_GENERATORS = {
  // Génère un motif en damier
  checkerboard: (rows, cols, spacing = 3) => {
    const walls = [];
    for (let i = 0; i < rows; i += spacing) {
      for (let j = 0; j < cols; j += spacing) {
        if ((i + j) % (spacing * 2) === 0) {
          walls.push({ x: i, y: j });
        }
      }
    }
    return walls;
  },

  // Génère un labyrinthe avec des couloirs verticaux
  verticalMaze: (rows, cols, spacing = 5) => {
    const walls = [];
    for (let j = spacing; j < cols; j += spacing) {
      for (let i = 0; i < rows; i++) {
        // Laisser des ouvertures
        if (i % (spacing * 2) !== 0) {
          walls.push({ x: i, y: j });
        }
      }
    }
    return walls;
  },

  // Génère un labyrinthe avec des pièces
  rooms: (rows, cols) => {
    const walls = [];
    const roomSize = 8;
    
    for (let roomX = 0; roomX < rows; roomX += roomSize) {
      for (let roomY = 0; roomY < cols; roomY += roomSize) {
        // Créer les murs de la pièce
        for (let i = 0; i < roomSize; i++) {
          // Murs horizontaux
          if (roomX + i < rows) {
            if (roomY < cols) walls.push({ x: roomX + i, y: roomY });
            if (roomY + roomSize - 1 < cols) 
              walls.push({ x: roomX + i, y: roomY + roomSize - 1 });
          }
          
          // Murs verticaux
          if (roomY + i < cols) {
            if (roomX < rows) walls.push({ x: roomX, y: roomY + i });
            if (roomX + roomSize - 1 < rows) 
              walls.push({ x: roomX + roomSize - 1, y: roomY + i });
          }
        }
        
        // Créer des ouvertures aléatoires
        const openings = Math.floor(Math.random() * 2) + 1;
        for (let o = 0; o < openings; o++) {
          const side = Math.floor(Math.random() * 4);
          const pos = Math.floor(Math.random() * (roomSize - 2)) + 1;
          
          let wallToRemove;
          switch(side) {
            case 0: wallToRemove = { x: roomX + pos, y: roomY }; break;
            case 1: wallToRemove = { x: roomX + pos, y: roomY + roomSize - 1 }; break;
            case 2: wallToRemove = { x: roomX, y: roomY + pos }; break;
            case 3: wallToRemove = { x: roomX + roomSize - 1, y: roomY + pos }; break;
          }
          
          // Retirer le mur
          const index = walls.findIndex(w => w.x === wallToRemove.x && w.y === wallToRemove.y);
          if (index !== -1) walls.splice(index, 1);
        }
      }
    }
    
    return walls;
  }
};
