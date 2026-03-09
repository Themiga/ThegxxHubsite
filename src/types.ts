export type ScriptStatus = 'undetected' | 'detected' | 'maintenance';
export type ScriptType = 'free' | 'paid' | 'premium';
export type ExecutorStatus = 'working' | 'patched' | 'updating';

export interface Script {
  id: number;
  name: string;
  code: string;
  gameName: string;
  gameLink: string;
  status: ScriptStatus;
  features: string;
  executors: string[];
  type: ScriptType;
  icon: string;
  description: string;
  likes: number;
  dislikes: number;
  createdAt: string;
}

export interface Executor {
  id: number;
  name: string;
  description: string;
  unc: number;
  status: ExecutorStatus;
  downloadLink: string;
  icon: string;
}
