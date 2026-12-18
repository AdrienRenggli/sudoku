// Point d'entrée : câblage générateur / board / ui / timer
import { generatePuzzle } from './generator.js';
import { Board } from './board.js';
import { UI } from './ui.js';
import { Timer } from './timer.js';

let board = null;

const timer = new Timer(t => ui.setTimer(t));
const ui = new UI({
  select: (r, c) => { board.select(r, c); ui.render(board); },
  setCell: v => {
    board.setCell(v);
    ui.render(board);
    if (board.isSolved()) {
      timer.stop();
      ui.setStatus(`🎉 Bravo ! Résolu en ${timer.format()}.`, true);
    }
  },
  undo: () => { board.undo(); ui.render(board); },
  toggleMode: () => {
    board.mode = board.mode === 'value' ? 'note' : 'value';
    ui.toggleModeLabel(board.mode);
  },
  setLiveCheck: enabled => {
    board.liveCheck = enabled;
    ui.render(board);
    if (enabled && board.isSolved()) {
      timer.stop();
      ui.setStatus(`🎉 Bravo ! Résolu en ${timer.format()}.`, true);
    }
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
  ui.setStatus(`Nouvelle grille (${difficulty}). Bonne chance !`);
  ui.render(board);
}

startGame('medium');