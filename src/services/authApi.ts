import type { AuthResponse } from '../types';

export async function register(
  serverUrl: string,
  username: string,
  password: string
): Promise<AuthResponse> {
  const response = await fetch(`${serverUrl}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    const text = await response.text().catch(() => 'Unknown error');
    throw new Error(`Register failed ${response.status}: ${text}`);
  }

  return response.json();
}

export async function login(
  serverUrl: string,
  username: string,
  password: string
): Promise<AuthResponse> {
  const response = await fetch(`${serverUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    const text = await response.text().catch(() => 'Unknown error');
    throw new Error(`Login failed ${response.status}: ${text}`);
  }

  return response.json();
}
