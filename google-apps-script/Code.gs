/**
 * Harshal Deore Portfolio — enquiry collector
 *
 * 1. Run setup() once from the Apps Script editor and authorize it.
 * 2. Deploy as a Web app: Execute as Me; access: Anyone.
 * 3. Copy the Web app URL into contact.html as CONTACT_ENDPOINT.
 */

const CONFIG = {
  spreadsheetName: 'Harshal Deore - Website Enquiries',
  sheetName: 'Enquiries',
  headers: [
    'Submitted At',
    'Full Name',
    'Email',
    'Business / Company',
    'Project Type',
    'Estimated Budget',
    'Project Timeline',
    'Project Message',
    'Source'
  ]
};

/** Creates the private spreadsheet and stores its ID in Script Properties. */
function setup() {
  const properties = PropertiesService.getScriptProperties();
  let spreadsheetId = properties.getProperty('SPREADSHEET_ID');
  let spreadsheet;

  if (spreadsheetId) {
    spreadsheet = SpreadsheetApp.openById(spreadsheetId);
  } else {
    spreadsheet = SpreadsheetApp.create(CONFIG.spreadsheetName);
    spreadsheetId = spreadsheet.getId();
    properties.setProperty('SPREADSHEET_ID', spreadsheetId);
  }

  let sheet = spreadsheet.getSheetByName(CONFIG.sheetName);
  if (!sheet) sheet = spreadsheet.getSheets()[0].setName(CONFIG.sheetName);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(CONFIG.headers);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, CONFIG.headers.length).setFontWeight('bold');
    sheet.autoResizeColumns(1, CONFIG.headers.length);
  }

  Logger.log('Enquiry spreadsheet: ' + spreadsheet.getUrl());
  return spreadsheet.getUrl();
}

/** Receives a form POST and appends one enquiry row. */
function doPost(e) {
  try {
    const data = (e && e.parameter) ? e.parameter : {};
    const name = clean_(data.name, 120);
    const email = clean_(data.email, 254);
    const projectType = clean_(data.projectType, 100);
    const message = clean_(data.message, 5000);

    if (!name || !email || !projectType || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json_({ success: false, error: 'Please provide valid required fields.' });
    }

    // Honeypot: real visitors leave this hidden field blank.
    if (clean_(data.website, 200)) {
      return json_({ success: true });
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const id = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
      if (!id) throw new Error('Run setup() before accepting enquiries.');

      const sheet = SpreadsheetApp.openById(id).getSheetByName(CONFIG.sheetName);
      sheet.appendRow([
        new Date(),
        name,
        email,
        clean_(data.business, 200),
        projectType,
        clean_(data.budget, 100),
        clean_(data.timeline, 100),
        message,
        'Portfolio website'
      ]);
    } finally {
      lock.releaseLock();
    }

    return json_({ success: true });
  } catch (error) {
    console.error(error);
    return json_({ success: false, error: 'Unable to save enquiry.' });
  }
}

function doGet() {
  return json_({ service: 'Harshal Deore enquiry collector', status: 'ready' });
}

function clean_(value, maxLength) {
  return String(value || '').trim().replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').slice(0, maxLength);
}

function json_(value) {
  return ContentService
    .createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
