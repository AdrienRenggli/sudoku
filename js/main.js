// Point d'entrée : câblage générateur / board / ui / timer
import { generatePuzzle } from './generator.js';
import { Board } from './board.js';
import { UI } from './ui.js';
import { Timer } from './timer.js';

let board = null;

function checkSolved() {
  if (board.isSolved()) {
    timer.stop();
    ui.setStatus(`🎉 Bravo ! Résolu en ${timer.format()}.`, true);
  }
}

function afterMove() {
  ui.render(board);
  checkSolved();
}

const timer = new Timer(t => ui.setTimer(t));
const ui = new UI({
  // Clic sur une case : écrit le chiffre actif ou efface (bascule)
  cellClick: (row, col) => {
    const current = board.values[row][col];
    if (board.selectedDigit && !board.isGiven(row, col)) {
      // même chiffre que la case : on efface, sinon on écrit
      if (current === board.selectedDigit) board.setCell(0, row, col);
      else board.setCell(board.selectedDigit, row, col);
    }
    board.select(row, col);
    afterMove();
  },
  // Chiffre choisi sur le pavé : reste actif jusqu'à désélection
  pickDigit: digit => {
    const active = board.pickDigit(digit);
    ui.renderActiveDigit(active);
    if (active) ui.setEraserActive(false);
    // appliquer tout de suite à la case sélectionnée, si elle est libre
    if (active && board.selected && !board.isGiven(board.selected.row, board.selected.col)) {
      board.setCell(active, board.selected.row, board.selected.col);
    }
    afterMove();
  },
  erase: () => {
    if (board.selected) {
      board.setCell(0, board.selected.row, board.selected.col);
    }
    board.selectedDigit = 0;
    ui.renderActiveDigit(0);
    ui.setEraserActive(!ui.eraserActive); // rouge = mode gomme actif
    afterMove();
  },
  confirmCell: () => { // Entrée / Espace au clavier
    if (!board.selected) return;
    const { row, col } = board.selected;
    if (board.selectedDigit === 0) return;
    if (board.values[row][col] === board.selectedDigit) board.setCell(0, row, col);
    else board.setCell(board.selectedDigit, row, col);
    afterMove();
  },
  undo: () => { board.undo(); ui.render(board); },  toggleMode: () => {
    board.mode = board.mode === 'value' ? 'note' : 'value';
    ui.toggleModeLabel(board.mode);
  },
  setLiveCheck: enabled => {
    board.liveCheck = enabled;
    ui.render(board);
    if (enabled) checkSolved();
  },
  arrow: key => {
    if (!board.selected) return board.select(0, 0);
    let { row, col } = board.selected;
    if (key === 'ArrowUp') row = Math.max(0, row - 1);
    if (key === 'ArrowDown') row = Math.min(8, row + 1);
    if (key === 'ArrowLeft') col = Math.max(0, col - 1);
    if (key === 'ArrowRight') col = Math.min(8, col + 1);
    board.select(row, col);
    ui.render(board);
  },
  restart: () => {
    board.reset();
    board.selectedDigit = 0;
    ui.renderActiveDigit(0);
    ui.setEraserActive(false);
    timer.reset(); timer.start();
    ui.setStatus('Grille réinitialisée.');
    ui.render(board);
  },
  solve: () => {
    board.revealSolution();
    timer.stop();
    ui.setStatus('Solution affichée.');
    ui.render(board);
  },
  newGame: () => startGame(ui.difficulty),
});

function startGame(difficulty) {
  const { puzzle, solution } = generatePuzzle(difficulty);
  board = new Board(puzzle, solution);
  timer.reset(); timer.start();
  ui.toggleModeLabel(board.mode);
  ui.renderActiveDigit(0);
  ui.setEraserActive(false);
  ui.setStatus(`Nouvelle grille (${difficulty}). Bonne chance !`);
  ui.render(board);
}

startGame('medium');