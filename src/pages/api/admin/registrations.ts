import type { APIRoute } from 'astro';
import { jsonResponse, type RuntimeEnv } from '../../../lib/notifications';

export const prerender = false;

function csvEscape(val: unknown): string {
  const raw = val == null ? '' : String(val);
  // Mitigate CSV formula injection in Excel/Sheets
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${safe.replace(/"/g, '""')}"`;
}

export const GET: APIRoute = async ({ request, url, locals }) => {
  const env = ((locals as { runtime?: { env?: RuntimeEnv } })?.runtime?.env || {}) as RuntimeEnv;
  const expectedKey = env.ADMIN_EXPORT_KEY;
  const providedKey = request.headers.get('x-admin-key') || '';

  if (!expectedKey || providedKey !== expectedKey) {
    return jsonResponse({ ok: false, error: 'Unauthorized' }, 401);
  }

  if (!env.DB) {
    return jsonResponse({ ok: false, error: 'D1 database binding (DB) not configured.' }, 503);
  }

  const { results } = await env.DB.prepare(
    `SELECT id, created_at, program_type, program_title, full_name, email, phone, age_group, city_country, preferred_track, notes, status
     FROM registrations
     ORDER BY created_at DESC`
  ).all();

  if (url.searchParams.get('format') === 'csv') {
    const headers = [
      'id',
      'created_at',
      'program_type',
      'program_title',
      'full_name',
      'email',
      'phone',
      'age_group',
      'city_country',
      'preferred_track',
      'notes',
      'status',
    ];
    const lines = [
      headers.join(','),
      ...(results || []).map((row: Record<string, unknown>) =>
        headers.map((h) => csvEscape(row[h])).join(',')
      ),
    ];
    return new Response(lines.join('\r\n'), {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="elana-registrations.csv"',
      },
    });
  }

  return jsonResponse({ ok: true, count: results?.length || 0, registrations: results || [] });
};
