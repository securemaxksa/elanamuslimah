import type { APIRoute } from 'astro';
import {
  cleanText,
  dispatchNotifications,
  isValidEmail,
  jsonResponse,
  type RuntimeEnv,
} from '../../lib/notifications';

export const prerender = false;

export const POST: APIRoute = async ({ request, locals }) => {
  try {
    const body = (await request.json()) as Record<string, unknown>;

    if (cleanText(body.website_url)) {
      return jsonResponse({ ok: true });
    }

    const fullName = cleanText(body.full_name, 140);
    const email = cleanText(body.email, 160).toLowerCase();
    const phone = cleanText(body.phone, 40);
    const subject = cleanText(body.subject, 200);
    const message = cleanText(body.message, 2000);

    if (!fullName || !email || !subject || !message) {
      return jsonResponse({ ok: false, error: 'Please fill in all required fields.' }, 400);
    }

    if (!isValidEmail(email)) {
      return jsonResponse({ ok: false, error: 'Please enter a valid email address.' }, 400);
    }

    const env = ((locals as { runtime?: { env?: RuntimeEnv } })?.runtime?.env || {}) as RuntimeEnv;

    if (env.DB) {
      await env.DB.prepare(
        `INSERT INTO enquiries (full_name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)`
      )
        .bind(fullName, email, phone, subject, message)
        .run();
    }

    await dispatchNotifications(env, 'enquiry', {
      full_name: fullName,
      email,
      phone,
      subject,
      message,
    });

    return jsonResponse({ ok: true });
  } catch (err) {
    console.error('[Enquiry API] Error:', err);
    return jsonResponse({ ok: false, error: 'Unable to save enquiry right now.' }, 500);
  }
};
