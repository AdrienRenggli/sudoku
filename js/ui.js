// Rendu et interactions DOM
export class UI {
  constructor(handlers) {
    this.boardEl = document.getElementById('board');
    this.timerEl = document.getElementById('timer');
    this.statusEl = document.getElementById('status');
    this.modeBtn = document.getElementById('toggle-mode');
    this.eraseBtn = document.getElementById('btn-erase');
    this.handlers = handlers;
    this.cells = [];
    this.eraserActive = false;

    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        const cell = document.createElement('div');
        cell.className = 'cell';
        cell.dataset.row = r;
        cell.dataset.col = c;
        cell.addEventListener('click', () => handlers.cellClick(r, c));
        this.boardEl.appendChild(cell);
        this.cells.push(cell);
      }
    }

    document.querySelectorAll('.num').forEach(btn =>
      btn.addEventListener('click', () => handlers.pickDigit(+btn.dataset.value)));
    this.eraseBtn.addEventListener('click', () => handlers.erase());
    document.getElementById('btn-undo').addEventListener('click', handlers.undo);
    document.getElementById('btn-new').addEventListener('click', handlers.newGame);
    document.getElementById('btn-restart').addEventListener('click', handlers.restart);
    document.getElementById('btn-solve').addEventListener('click', handlers.solve);
    this.modeBtn.addEventListener('click', () => handlers.toggleMode());

    document.getElementById('check-live').addEventListener('change', e => {
      handlers.setLiveCheck(e.target.checked);
    });

    document.addEventListener('keydown', e => {
      if (e.key >= '1' && e.key <= '9') handlers.pickDigit(+e.key);
      else if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') handlers.keyboardErase();
      else if (e.key === 'Escape') handlers.escape();
      else if (e.key.toLowerCase() === 'n') handlers.toggleMode();
      else if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)) handlers.arrow(e.key);
    });

    this.difficulty = 'medium';
    document.querySelectorAll('.diff-option').forEach(btn =>
      btn.addEventListener('click', () => {
        document.querySelectorAll('.diff-option').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        this.difficulty = btn.dataset.value;
        handlers.newGame();
      }));
  }

  setEraserActive(active) {
    this.eraserActive = active;
    this.eraseBtn.classList.toggle('active-eraser', active);
  }

  renderActiveDigit(digit) {
    document.querySelectorAll('.num').forEach(btn =>
      btn.classList.toggle('active-digit', +btn.dataset.value === digit));
  }

  toggleModeLabel(mode) {
    this.modeBtn.querySelector('.mode-label').textContent = mode === 'note' ? 'possibilités' : 'valeur';
    this.modeBtn.classList.toggle('note-mode', mode === 'note');
  }

  render(board) {
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        const cell = this.cells[r * 9 + c];
        const v = board.values[r][c];
        cell.textContent = v !== 0 ? v : '';
        cell.classList.toggle('given', board.isGiven(r, c));
        cell.classList.toggle('error', board.liveCheck && !board.isGiven(r, c) && board.conflicts(r, c));
        cell.classList.toggle('wrong', board.liveCheck && !board.isGiven(r, c) && v !== 0 && !board.isCorrect(r, c));
        const notes = board.notes[r][c];
        cell.classList.toggle('notes', v === 0 && notes.size > 0);
        if (v === 0 && notes.size > 0) {
          cell.innerHTML = '<span class="notes-grid">' +
            [1,2,3,4,5,6,7,8,9].map(n => `<i>${notes.has(n) ? n : ''}</i>`).join('') + '</span>';
        }
        const sel = board.selected;
        cell.classList.toggle('selected', sel?.row === r && sel?.col === c);
        cell.classList.toggle('peer', sel && (sel.row === r || sel.col === c ||
          (Math.floor(sel.row/3) === Math.floor(r/3) && Math.floor(sel.col/3) === Math.floor(c/3))));
      }
    }
  }

  setStatus(msg, ok = false) {
    this.statusEl.textContent = msg;
    this.statusEl.classList.toggle('ok', ok);
  }

  setTimer(text) { this.timerEl.textContent = text; }
}