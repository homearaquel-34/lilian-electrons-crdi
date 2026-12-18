/**
 * ============================================================================
 * LILIAN ELECTRON'S CRDI — FREE GOOGLE SHEETS + DRIVE PARTS SHOP BACKEND ($0)
 * ============================================================================
 * Paste this entire file into Google Sheets → Extensions → Apps Script,
 * set your OWNER_PIN below, and Deploy → New Deployment → Web App
 * (Execute as: Me, Who has access: Anyone).
 */

const SHEET_NAME = 'Parts';
const DRIVE_FOLDER_NAME = 'Lilian-CRDI-Parts-Photos';
const OWNER_PIN = 'CHANGE_TO_YOUR_SECRET_PIN'; // Set your real PIN inside Apps Script only (never commit it to GitHub)

const HEADERS = [
  'id',
  'code',
  'name',
  'category',
  'compatibility',
  'condition',
  'availability',
  'priceLabel',
  'notes',
  'image',
];

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
  } else if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
  }
  return sheet;
}

function getOrCreatePhotoFolder_() {
  const folders = DriveApp.getFoldersByName(DRIVE_FOLDER_NAME);
  const folder = folders.hasNext()
    ? folders.next()
    : DriveApp.createFolder(DRIVE_FOLDER_NAME);
  folder.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  return folder;
}

function saveBase64PhotoToDrive_(base64DataUrl, partId) {
  const match = /^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/.exec(base64DataUrl || '');
  if (!match) return null;
  const mimeType = match[1];
  const bytes = Utilities.base64Decode(match[2]);
  const ext = mimeType.indexOf('png') !== -1 ? 'png' : 'jpg';
  const blob = Utilities.newBlob(bytes, mimeType, partId + '-' + Date.now() + '.' + ext);
  const folder = getOrCreatePhotoFolder_();
  const file = folder.createFile(blob);
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  return 'https://drive.google.com/thumbnail?id=' + file.getId() + '&sz=w1000';
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doGet() {
  const sheet = getOrCreateSheet_();
  const values = sheet.getDataRange().getValues();
  if (values.length <= 1) {
    return jsonResponse_({ ok: true, parts: [] });
  }
  const headers = values[0];
  const parts = [];
  for (let i = 1; i < values.length; i++) {
    const row = values[i];
    if (!row[0] && !row[2]) continue;
    const item = {};
    for (let c = 0; c < headers.length; c++) {
      item[headers[c]] = row[c] !== '' ? String(row[c]) : '';
    }
    item.image = item.image || null;
    parts.push(item);
  }
  return jsonResponse_({ ok: true, parts: parts });
}

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents || '{}');
    if (String(payload.pin || '') !== OWNER_PIN) {
      return jsonResponse_({ ok: false, error: 'Invalid Owner PIN.' });
    }

    if (payload.action === 'verify') {
      return jsonResponse_({ ok: true });
    }

    const sheet = getOrCreateSheet_();
    const values = sheet.getDataRange().getValues();

    if (payload.action === 'delete') {
      const targetId = String(payload.id || '');
      for (let i = 1; i < values.length; i++) {
        if (String(values[i][0]) === targetId) {
          sheet.deleteRow(i + 1);
          return jsonResponse_({ ok: true });
        }
      }
      return jsonResponse_({ ok: true });
    }

    if (payload.action === 'upsert' && payload.part) {
      const p = payload.part;
      let imageUrl = p.image || '';
      if (payload.photoBase64) {
        const uploaded = saveBase64PhotoToDrive_(payload.photoBase64, p.id);
        if (uploaded) imageUrl = uploaded;
      }

      const rowData = [
        p.id || '',
        p.code || '',
        p.name || '',
        p.category || 'CRDI Injectors',
        p.compatibility || '',
        p.condition || 'Brand New',
        p.availability || 'In Stock',
        p.priceLabel || 'Message for Price',
        p.notes || '',
        imageUrl,
      ];

      for (let i = 1; i < values.length; i++) {
        if (String(values[i][0]) === String(p.id)) {
          sheet.getRange(i + 1, 1, 1, rowData.length).setValues([rowData]);
          return jsonResponse_({ ok: true, imageUrl: imageUrl || null });
        }
      }

      sheet.appendRow(rowData);
      return jsonResponse_({ ok: true, imageUrl: imageUrl || null });
    }

    return jsonResponse_({ ok: false, error: 'Unknown action.' });
  } catch (err) {
    return jsonResponse_({ ok: false, error: String(err) });
  }
}
