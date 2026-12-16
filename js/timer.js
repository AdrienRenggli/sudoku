export class Timer {
  constructor(onTick) {
    this.seconds = 0;
    this.onTick = onTick;
    this._interval = null;
  }
  start() {
    this.stop();
    this._interval = setInterval(() => {
      this.seconds++;
      this.onTick(this.format());
    }, 1000);
  }
  stop() { clearInterval(this._interval); this._interval = null; }
  reset() { this.seconds = 0; this.onTick(this.format()); }
  format() {
    const m = String(Math.floor(this.seconds / 60)).padStart(2, '0');
    const s = String(this.seconds % 60).padStart(2, '0');
    return `${m}:${s}`;
  }
}