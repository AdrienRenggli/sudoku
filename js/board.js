// État du jeu : grille, historique (undo), sélection, mode notes, correction
import { isValidPlacement, solveGrid } from './solver.js';

export class Board {
  constructor(puzzle, solution) {
    this.given = puzzle.map(r => [...r]);
    this.values = puzzle.map(r => [...r]);
    this.notes = Array.from({ length: 9 }, () => Array.from({ length: 9 }, () => new Set()));
    this.solution = solution;
    this.history = [];
    this.selected = null;
    this.selectedDigit = 0;  // chiffre "au stylo" en attente
    this.mode = 'note';      // 'note' | 'value'
    this.liveCheck = false;  // correction en temps réel, désactivée par défaut
  }

  select(row, col) { this.selected = { row, col }; }

  isGiven(row, col) { return this.given[row][col] !== 0; }

  // Choisit / désélectionne le chiffre actif du pavé
  pickDigit(digit) {
    this.selectedDigit = this.selectedDigit === digit ? 0 : digit;
    return this.selectedDigit;
  }

  setCell(value, row = this.selected?.row, col = this.selected?.col) {
    if (row === undefined || col === undefined || this.isGiven(row, col)) return false;
    const snap = { row, col, prevValue: this.values[row][col], prevNotes: [...this.notes[row][col]] };

    if (this.mode === 'note' && value !== 0) {
      this.notes[row][col].has(value)
        ? this.notes[row][col].delete(value)
        : this.notes[row][col].add(value);
      this.history.push(snap);
      return true;
    }
    this.values[row][col] = value;
    if (value !== 0) this.notes[row][col].clear();
    this.history.push(snap);
    return true;
  }

  undo() {
    const snap = this.history.pop();
    if (!snap) return false;
    this.values[snap.row][snap.col] = snap.prevValue;
    this.notes[snap.row][snap.col] = new Set(snap.prevNotes);
    return true;
  }

  isCorrect(row, col) {
    return this.values[row][col] === this.solution[row][col];
  }

  isSolved() {
    for (let r = 0; r < 9; r++)
      for (let c = 0; c < 9; c++)
        if (this.values[r][c] !== this.solution[r][c]) return false;
    return true;
  }

  revealSolution() {
    this.values = solveGrid(this.values);
    this.history = [];
  }

  reset() {
    this.values = this.given.map(r => [...r]);
    this.notes = Array.from({ length: 9 }, () => Array.from({ length: 9 }, () => new Set()));
    this.history = [];
  }

  conflicts(row, col) {
    const v = this.values[row][col];
    if (v === 0) return false;
    return !isValidPlacement(this.values, row, col, v);
  }
}