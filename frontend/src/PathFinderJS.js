// Fallback JavaScript si WASM n'est pas disponible
// Pour utiliser sur Windows sans Emscripten

class PathFinderJS {
  constructor() {
    this.grid = [];
    this.rows = 0;
    this.cols = 0;
  }

  setGrid(gridArray) {
    this.rows = gridArray.length;
    this.cols = this.rows > 0 ? gridArray[0].length : 0;
    this.grid = gridArray.map(row => [...row]);
  }

  isValid(x, y) {
    return x >= 0 && x < this.rows && y >= 0 && y < this.cols;
  }

  isWalkable(x, y) {
    return this.isValid(x, y) && this.grid[x][y] === 0;
  }

  heuristic(x1, y1, x2, y2) {
    return Math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2);
  }

  reconstructPath(nodes, endX, endY) {
    const path = [];
    let x = endX, y = endY;
    
    while (x !== -1 && y !== -1) {
      path.push({ x, y });
      const tempX = nodes[x][y].parentX;
      const tempY = nodes[x][y].parentY;
      x = tempX;
      y = tempY;
    }
    
    return path.reverse();
  }

  dijkstra(startX, startY, endX, endY) {
    if (!this.isWalkable(startX, startY) || !this.isWalkable(endX, endY)) {
      return null;
    }

    const dist = Array(this.rows).fill(null).map(() => 
      Array(this.cols).fill(Infinity)
    );
    
    const nodes = Array(this.rows).fill(null).map((_, i) =>
      Array(this.cols).fill(null).map((_, j) => ({
        x: i, y: j, g: 0, h: 0, f: 0, parentX: -1, parentY: -1
      }))
    );
    
    const visited = Array(this.rows).fill(null).map(() =>
      Array(this.cols).fill(false)
    );

    const pq = [];
    dist[startX][startY] = 0;
    nodes[startX][startY].g = 0;
    nodes[startX][startY].f = 0;
    pq.push(nodes[startX][startY]);

    const dx = [-1, 1, 0, 0, -1, -1, 1, 1];
    const dy = [0, 0, -1, 1, -1, 1, -1, 1];
    
    const visitedNodes = [];

    while (pq.length > 0) {
      pq.sort((a, b) => a.f - b.f);
      const current = pq.shift();
      
      const x = current.x;
      const y = current.y;

      if (visited[x][y]) continue;
      visited[x][y] = true;
      
      visitedNodes.push({ x, y });

      if (x === endX && y === endY) {
        return {
          path: this.reconstructPath(nodes, endX, endY),
          visited: visitedNodes,
          distance: dist[endX][endY]
        };
      }

      for (let i = 0; i < 8; i++) {
        const nx = x + dx[i];
        const ny = y + dy[i];

        if (!this.isWalkable(nx, ny) || visited[nx][ny]) continue;

        const cost = i < 4 ? 1.0 : Math.sqrt(2.0);
        const newDist = dist[x][y] + cost;

        if (newDist < dist[nx][ny]) {
          dist[nx][ny] = newDist;
          nodes[nx][ny].g = newDist;
          nodes[nx][ny].f = newDist;
          nodes[nx][ny].parentX = x;
          nodes[nx][ny].parentY = y;
          pq.push(nodes[nx][ny]);
        }
      }
    }

    return null;
  }

  aStar(startX, startY, endX, endY) {
    if (!this.isWalkable(startX, startY) || !this.isWalkable(endX, endY)) {
      return null;
    }

    const nodes = Array(this.rows).fill(null).map((_, i) =>
      Array(this.cols).fill(null).map((_, j) => ({
        x: i, y: j,
        g: Infinity,
        h: Infinity,
        f: Infinity,
        parentX: -1,
        parentY: -1
      }))
    );

    const closedList = Array(this.rows).fill(null).map(() =>
      Array(this.cols).fill(false)
    );

    const openList = [];
    
    nodes[startX][startY].g = 0;
    nodes[startX][startY].h = this.heuristic(startX, startY, endX, endY);
    nodes[startX][startY].f = nodes[startX][startY].h;
    openList.push(nodes[startX][startY]);

    const dx = [-1, 1, 0, 0, -1, -1, 1, 1];
    const dy = [0, 0, -1, 1, -1, 1, -1, 1];
    
    const visitedNodes = [];

    while (openList.length > 0) {
      openList.sort((a, b) => a.f - b.f);
      const current = openList.shift();

      const x = current.x;
      const y = current.y;

      if (closedList[x][y]) continue;
      closedList[x][y] = true;
      
      visitedNodes.push({ x, y });

      if (x === endX && y === endY) {
        return {
          path: this.reconstructPath(nodes, endX, endY),
          visited: visitedNodes,
          distance: nodes[endX][endY].g
        };
      }

      for (let i = 0; i < 8; i++) {
        const nx = x + dx[i];
        const ny = y + dy[i];

        if (!this.isWalkable(nx, ny) || closedList[nx][ny]) continue;

        const cost = i < 4 ? 1.0 : Math.sqrt(2.0);
        const tentativeG = nodes[x][y].g + cost;

        if (tentativeG < nodes[nx][ny].g) {
          nodes[nx][ny].parentX = x;
          nodes[nx][ny].parentY = y;
          nodes[nx][ny].g = tentativeG;
          nodes[nx][ny].h = this.heuristic(nx, ny, endX, endY);
          nodes[nx][ny].f = nodes[nx][ny].g + nodes[nx][ny].h;
          openList.push(nodes[nx][ny]);
        }
      }
    }

    return null;
  }
}

export default PathFinderJS;
