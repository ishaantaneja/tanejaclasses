/**
 * Taneja Classes lead capture: Google Apps Script web app.
 * Paste this whole file into Extensions > Apps Script of your leads Google Sheet ("Taneja Classes Leads"; older setups may still call it "Math Wrath Leads"),
 * then Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
 * See setup/SETUP.md for the click-by-click steps.
 */
var SHEET_NAME = 'Leads';
var COLUMNS = [
  'received_at', 'timestamp', 'type', 'name', 'grade', 'whatsapp', 'city', 'source',
  'score', 'weak_topics', 'message', 'page', 'landing_page',
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'referrer'
];

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(COLUMNS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, COLUMNS.length).setFontWeight('bold');
  }
  return sh;
}

// Stops a value like "=HYPERLINK(...)" or "+91..." being treated as a formula.
function clean_(v) {
  v = String(v == null ? '' : v).slice(0, 1000);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function doPost(e) {
  var p = (e && e.parameter) || {};
  if (p.website) return ContentService.createTextOutput('ok'); // spam trap field
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sh = getSheet_();
    var row = COLUMNS.map(function (c) {
      return c === 'received_at' ? new Date() : clean_(p[c]);
    });
    sh.appendRow(row);
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput('ok');
}

// Visiting the web app URL in a browser shows this, so you can check the deployment works.
function doGet() {
  getSheet_();
  return ContentService.createTextOutput('Taneja Classes leads endpoint is running.');
}
