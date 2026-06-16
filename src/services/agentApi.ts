import type { AgentRequest, AgentResponse } from '../types';

export async function sendToAgent(
  serverUrl: string,
  bearerToken: string,
  request: AgentRequest
): Promise<AgentResponse> {
  const response = await fetch(`${serverUrl}/api/agents/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${bearerToken}`,
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    const text = await response.text().catch(() => 'Unknown error');
    throw new Error(`Server error ${response.status}: ${text}`);
  }

  return response.json();
}
