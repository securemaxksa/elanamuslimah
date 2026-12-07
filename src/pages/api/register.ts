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

    // Honeypot spam trap
    if (cleanText(body.website_url)) {
      return jsonResponse({ ok: true });
    }

    const programType = cleanText(body.program_type, 32) || 'course';
    const programSlug = cleanText(body.program_slug, 140);
    const programTitle = cleanText(body.program_title, 200) || programSlug;
    const fullName = cleanText(body.full_name, 140);
    const email = cleanText(body.email, 160).toLowerCase();
    const phone = cleanText(body.phone, 40);
    const ageGroup = cleanText(body.age_group, 60);
    const cityCountry = cleanText(body.city_country, 120);
    const preferredTrack = cleanText(body.preferred_track, 120);
    const notes = cleanText(body.notes, 600);

    if (!fullName || !email || !phone || !programSlug) {
      return jsonResponse(
        { ok: false, error: 'Please complete all required fields (program, name, email, phone).' },
        400
      );
    }

    if (!isValidEmail(email)) {
      return jsonResponse({ ok: false, error: 'Please enter a valid email address.' }, 400);
    }

    const env = ((locals as { runtime?: { env?: RuntimeEnv } })?.runtime?.env || {}) as RuntimeEnv;

    if (env.DB) {
      await env.DB.prepare(
        `INSERT INTO registrations (
          program_type, program_slug, program_title, full_name, email, phone,
          age_group, city_country, preferred_track, notes
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
        .bind(
          programType,
          programSlug,
          programTitle,
          fullName,
          email,
          phone,
          ageGroup,
          cityCountry,
          preferredTrack,
          notes
        )
        .run();
    } else {
      console.warn('[Register API] D1 DB binding not configured; skipping database insert.');
    }

    await dispatchNotifications(env, 'registration', {
      program_type: programType,
      program_slug: programSlug,
      program_title: programTitle,
      full_name: fullName,
      email,
      phone,
      age_group: ageGroup,
      city_country: cityCountry,
      preferred_track: preferredTrack,
      notes,
    });

    return jsonResponse({ ok: true });
  } catch (err) {
    console.error('[Register API] Error:', err);
    return jsonResponse({ ok: false, error: 'Server error while saving registration.' }, 500);
  }
};
