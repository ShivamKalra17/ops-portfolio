import { getLocalMockCopilotReply } from '../data/copilotMockData';
import type { CopilotMode, CopilotReplyPayload } from '../types/portfolio';

const COPILOT_ENDPOINT = '/api/opscopilot';

/**
 * Decoupled client service for OpsCopilot.
 *
 * Calls the Node.js Express endpoint (/api/opscopilot) so future Gemini API
 * credentials stay strictly server-side. Falls back to local mock responses
 * only if the backend route is unreachable (e.g. static-only hosting).
 */
export async function sendOpsCopilotMessage(
  mode: CopilotMode,
  message: string
): Promise<CopilotReplyPayload & { via: 'backend-mock' | 'local-mock' }> {
  try {
    const response = await fetch(COPILOT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode, message }),
    });

    if (!response.ok) {
      throw new Error(`Endpoint returned status ${response.status}`);
    }

    const data = (await response.json()) as CopilotReplyPayload;
    return {
      mode: data.mode === 'troubleshooter' ? 'troubleshooter' : 'portfolio',
      reply: data.reply,
      references: Array.isArray(data.references) ? data.references : [],
      source: 'mock',
      via: 'backend-mock',
    };
  } catch {
    await new Promise((resolve) => setTimeout(resolve, 260));
    const local = getLocalMockCopilotReply(mode, message);
    return {
      ...local,
      via: 'local-mock',
    };
  }
}
