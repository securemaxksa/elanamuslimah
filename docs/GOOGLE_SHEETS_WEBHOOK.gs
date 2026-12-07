/**
 * Optional: Paste this into Google Sheets -> Extensions -> Apps Script
 * Deploy as Web App (Execute as: Me, Who has access: Anyone)
 * Paste the Web App URL into Cloudflare Pages env var: GOOGLE_SHEETS_WEBHOOK_URL
 */
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      'Timestamp',
      'Type',
      'Program',
      'Name',
      'Email',
      'Phone / WhatsApp',
      'Age Group',
      'City / Country',
      'Preferred Track',
      'Notes / Message'
    ]);
  }

  sheet.appendRow([
    data.submittedAt || new Date().toISOString(),
    data.kind || data.program_type || '',
    data.program_title || data.subject || '',
    data.full_name || '',
    data.email || '',
    data.phone || '',
    data.age_group || '',
    data.city_country || '',
    data.preferred_track || '',
    data.notes || data.message || ''
  ]);

  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
