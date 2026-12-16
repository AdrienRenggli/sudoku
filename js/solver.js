// Résolution de grille (backtracking) + validation

export function isValidPlacement(grid, row, col, value) {
  for (let i = 0; i < 9; i++) {
    if (grid[row][i] === value && i !== col) return false;
    if (grid[i][col] === value && i !== row) return false;
  }
  const br = Math.floor(row / 3) * 3, bc = Math.floor(col / 3) * 3;
  for (let r = br; r < br + 3; r++)
    for (let c = bc; c < bc + 3; c++)
      if (grid[r][c] === value && !(r === row && c === col)) return false;
  return true;
}

export function countSolutions(grid, limit = 2) {
  const g = grid.map(r => [...r]);
  let count = 0;
  (function solve() {
    if (count >= limit) return;
    let row = -1, col = -1;
    for (let r = 0; r < 9 && row === -1; r++)
      for (let c = 0; c < 9; c++)
        if (g[r][c] === 0) { row = r; col = c; break; }
    if (row === -1) { count++; return; }
    for (let v = 1; v <= 9; v++) {
      if (isValidPlacement(g, row, col, v)) {
        g[row][col] = v;
        solve();
        g[row][col] = 0;
      }
    }
  })();
  return count;
}

export function solveGrid(grid) {
  const g = grid.map(r => [...r]);
  (function solve() {
    let row = -1, col = -1;
    for (let r = 0; r < 9 && row === -1; r++)
      for (let c = 0; c < 9; c++)
        if (g[r][c] === 0) { row = r; col = c; break; }
    if (row === -1) return true;
    for (let v = 1; v <= 9; v++) {
      if (isValidPlacement(g, row, col, v)) {
        g[row][col] = v;
        if (solve()) return true;
        g[row][col] = 0;
      }
    }
    return false;
  })();
  return g;
}