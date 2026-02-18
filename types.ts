
export interface LogEntry {
  id: string;
  timestamp: string;
  type: 'success' | 'warning' | 'error';
  message: string;
  target: string;
}

export interface Stats {
  sent: number;
  failed: number;
  activeThreads: number;
  speed: number; // requests per minute
}

export enum BombState {
  IDLE = 'IDLE',
  RUNNING = 'RUNNING',
  STOPPED = 'STOPPED',
  COOLDOWN = 'COOLDOWN'
}
