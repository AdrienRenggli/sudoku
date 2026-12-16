// Génération de grilles avec difficulté
import { isValidPlacement, countSolutions } from './solver.js';

const LEVELS = {
  easy:   { clues: [38, 45] },
  medium: { clues: [30, 37] },
  hard:   { clues: [26, 29] },
  expert: { clues: [22, 25] },
};

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function generateFullGrid() {
  const grid = Array.from({ length: 9 }, () => Array(9).fill(0));
  (function fill(pos) {
    if (pos === 81) return true;
    const r = Math.floor(pos / 9), c = pos % 9;
    for (const v of shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9])) {
      if (isValidPlacement(grid, r, c, v)) {
        grid[r][c] = v;
        if (fill(pos + 1)) return true;
        grid[r][c] = 0;
      }
    }
    return false;
  })(0);
  return grid;
}

export function generatePuzzle(difficulty = 'medium') {
  const solution = generateFullGrid();
  const puzzle = solution.map(r => [...r]);
  const [min, max] = LEVELS[difficulty]?.clues ?? LEVELS.medium.clues;
  const target = min + Math.floor(Math.random() * (max - min + 1));

  const cells = shuffle(Array.from({ length: 81 }, (_, i) => i));
  let clues = 81;
  for (const idx of cells) {
    if (clues <= target) break;
    const r = Math.floor(idx / 9), c = idx % 9;
    const backup = puzzle[r][c];
    puzzle[r][c] = 0;
    if (countSolutions(puzzle, 2) !== 1) puzzle[r][c] = backup;
    else clues--;
  }
  return { puzzle, solution };
}