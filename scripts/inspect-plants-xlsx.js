const fs = require('fs');
const path = require('path');
const xlsx = require('xlsx');
const workbookPath = path.join(__dirname, '..', 'public', 'plants-list.xlsx');
if (!fs.existsSync(workbookPath)) {
  console.error('Workbook not found:', workbookPath);
  process.exit(1);
}
const workbook = xlsx.readFile(workbookPath);
const sheetName = workbook.SheetNames[0];
const sheet = workbook.Sheets[sheetName];
const rows = xlsx.utils.sheet_to_json(sheet, { defval: '' });
console.log('Workbook:', workbookPath);
console.log('Sheet:', sheetName);
console.log('Rows:', rows.length);
if (rows.length > 0) {
  console.log('Columns:', Object.keys(rows[0]));
  console.log('Sample rows:', JSON.stringify(rows.slice(0, 5), null, 2));
}
