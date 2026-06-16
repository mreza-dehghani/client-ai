export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  loading?: boolean;
  error?: string;
}

export interface ChatState {
  messages: Message[];
  loading: boolean;
  error: string | null;
}

export interface SettingsState {
  serverUrl: string;
}

export interface AuthState {
  token: string | null;
  username: string | null;
  loading: boolean;
  error: string | null;
}

export interface AuthResponse {
  token: string;
  username: string;
}

export interface AgentRequest {
  message: string;
  history?: { role: string; content: string }[];
}

export interface AgentResponse {
  response: string;
}
