import { powerMonitor } from 'electron';

export class IdleDetector {
  private timeout: number;
  private onIdle: () => void;
  private interval: NodeJS.Timeout | null = null;
  private isRunning = false;

  constructor(timeout: number, onIdle: () => void) {
    this.timeout = timeout;
    this.onIdle = onIdle;
  }

  start(): void {
    if (this.isRunning) return;

    this.isRunning = true;
    this.interval = setInterval(() => {
      this.check();
    }, 1000);
  }

  stop(): void {
    if (!this.isRunning) return;

    this.isRunning = false;
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }

  private check(): void {
    const idleTime = powerMonitor.getSystemIdleTime() * 1000; // Convert to ms

    if (idleTime >= this.timeout) {
      this.onIdle();
      // Stop checking once idle is triggered
      // Will restart when window is hidden again
      this.stop();
    }
  }

  getIdleTime(): number {
    return powerMonitor.getSystemIdleTime() * 1000;
  }

  isIdle(): boolean {
    return this.getIdleTime() >= this.timeout;
  }

  setTimeout(timeout: number): void {
    this.timeout = timeout;
  }

  restart(): void {
    this.stop();
    this.start();
  }
}
