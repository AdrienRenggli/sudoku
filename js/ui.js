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

    // Chiffres : sélection du chiffre actif ("chiffre puis case")
    this.numBtns = [...document.querySelectorAll('.num')];
    this.numBtns.forEach(btn =>
      btn.addEventListener('click', () => handlers.pickDigit(+btn.dataset.value)));
    this.eraseBtn.addEventListener('click', () => handlers.erase());
    document.getElementById('btn-undo').addEventListener('click', handlers.undo);
    document.getElementById('btn-new').addEventListener('click', handlers.newGame);
    document.getElementById('btn-restart').addEventListener('click', handlers.restart);
    document.getElementById('btn-solve').addEventListener('click', handlers.solve);
    this.modeBtn.addEventListener('click', () => handlers.toggleMode());

    // Correction en temps réel : désactivée par défaut
    this.liveCheck = false;
    const checkEl = document.getElementById('check-live');
    checkEl.checked = false;
    checkEl.addEventListener('change', () => {
      this.liveCheck = checkEl.checked;
      handlers.setLiveCheck(this.liveCheck);
    });

    document.addEventListener('keydown', e => {
      if (e.key >= '1' && e.key <= '9') handlers.pickDigit(+e.key);
      else if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0' || e.key === 'Escape') handlers.erase();
      else if (e.key === 'Enter' || e.key === ' ') handlers.confirmCell();
      else if (e.key.toLowerCase() === 'n') handlers.toggleMode();
      else if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)) handlers.arrow(e.key);
    });

    // Sélecteur de difficulté "entouré à la main"
    this.difficulty = 'medium';
    document.querySelectorAll('.diff-option').forEach(btn =>
      btn.addEventListener('click', () => {
        document.querySelectorAll('.diff-option').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        this.difficulty = btn.dataset.value;
        handlers.newGame();
      }));
  }

  toggleModeLabel(mode) {
    const icon = this.modeBtn.querySelector('.mode-icon');
    const label = this.modeBtn.querySelector('.mode-label');
    if (mode === 'note') {
      icon.textContent = '✏️';
      label.textContent = 'possibilités';
      this.modeBtn.classList.add('note-mode');
    } else {
      icon.textContent = '🖊️';
      label.textContent = 'valeur certaine';
      this.modeBtn.classList.remove('note-mode');
    }
  }

  // Met en surbrillance le chiffre actif sur le pavé
  renderActiveDigit(digit) {
    this.numBtns.forEach(btn =>
      btn.classList.toggle('active-digit', +btn.dataset.value === digit));
  }

  setEraserActive(active) {
    this.eraserActive = active;
    this.eraseBtn.classList.toggle('active-eraser', active);
  }

  render(board) {
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        const cell = this.cells[r * 9 + c];
        const v = board.values[r][c];
        cell.textContent = v !== 0 ? v : '';
        cell.classList.toggle('given', board.isGiven(r, c));
        cell.classList.toggle('error', this.liveCheck && !board.isGiven(r, c) && board.conflicts(r, c));
        cell.classList.toggle('wrong', this.liveCheck && !board.isGiven(r, c) && v !== 0 && !board.isCorrect(r, c));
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