import type { ContactResponsePayload, ContactSubmission } from '../types/portfolio';

const CONTACT_ENDPOINT = '/api/contact';

export async function submitContactInquiry(
  payload: ContactSubmission
): Promise<ContactResponsePayload> {
  const response = await fetch(CONTACT_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = (await response.json()) as Partial<ContactResponsePayload> & { error?: string };

  if (!response.ok) {
    throw new Error(data.error || 'Unable to submit message right now. Please try again.');
  }

  return {
    ok: Boolean(data.ok),
    referenceId: data.referenceId || 'MSG-LOCAL',
    receivedTopic: data.receivedTopic || payload.topic,
    note:
      data.note ||
      'Validated locally. Connect a mail provider inside server.ts to deliver externally.',
  };
}
