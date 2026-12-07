export interface RuntimeEnv {
  DB?: D1Database;
  GOOGLE_SHEETS_WEBHOOK_URL?: string;
  RESEND_API_KEY?: string;
  NOTIFICATION_FROM_EMAIL?: string;
  NOTIFICATION_ADMIN_EMAIL?: string;
  ADMIN_EXPORT_KEY?: string;
}

export function cleanText(value: unknown, maxLen = 500): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Optionally forwards submissions to a Google Apps Script webhook (for Google Sheets)
 * and sends a confirmation/admin email via Resend when configured. Never blocks primary DB save.
 */
export async function dispatchNotifications(
  env: RuntimeEnv,
  kind: 'registration' | 'enquiry',
  payload: Record<string, string>
): Promise<void> {
  const tasks: Promise<unknown>[] = [];

  if (env.GOOGLE_SHEETS_WEBHOOK_URL) {
    tasks.push(
      fetch(env.GOOGLE_SHEETS_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind, submittedAt: new Date().toISOString(), ...payload }),
      }).catch((err) => console.warn('[Sheets Webhook] Failed:', err))
    );
  }

  if (env.RESEND_API_KEY && env.NOTIFICATION_FROM_EMAIL) {
    const toList = [payload.email];
    if (env.NOTIFICATION_ADMIN_EMAIL) {
      toList.push(env.NOTIFICATION_ADMIN_EMAIL);
    }
    const subject =
      kind === 'registration'
        ? `Registration Received: ${payload.program_title || 'Élana Muslimah'}`
        : `New Enquiry: ${payload.subject || 'Website Contact'}`;

    const summaryLines = Object.entries(payload)
      .filter(([, v]) => Boolean(v))
      .map(([k, v]) => `${k}: ${v}`)
      .join('\n');

    tasks.push(
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: env.NOTIFICATION_FROM_EMAIL,
          to: toList,
          subject,
          text: `Assalamu alaikum wa rahmatullahi wa barakaatuhu,\n\nThank you for reaching out to Élana Muslimah.\n\nDetails:\n${summaryLines}\n\nWarm regards,\nÉlana Muslimah Team`,
        }),
      }).catch((err) => console.warn('[Resend] Failed:', err))
    );
  }

  await Promise.allSettled(tasks);
}

export function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
