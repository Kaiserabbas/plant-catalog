const fs = require('fs');
const path = require('path');
const xlsx = require('xlsx');
const workbookPath = path.join(__dirname, '..', 'public', 'plants-list.xlsx');
const outputSrcPath = path.join(__dirname, '..', 'src', 'data', 'plants.json');
const outputPublicPath = path.join(__dirname, '..', 'public', 'plants.json');
const workbook = xlsx.readFile(workbookPath);
const sheet = workbook.Sheets['Master List'];
if (!sheet) {
  throw new Error('Master List sheet not found in workbook');
}
const rows = xlsx.utils.sheet_to_json(sheet, { header: 1, defval: '' });
const dataRows = rows.slice(4);
const plants = dataRows
  .map((row, rowIndex) => {
    const category = row[0]?.toString().trim() || '';
    const sectionRef = row[1]?.toString().trim() || '';
    const id = Number(row[2]) || rowIndex + 1;
    const scientificName = row[3]?.toString().trim() || '';
    const commonName = row[4]?.toString().trim() || '';
    const arabicName = row[5]?.toString().trim() || '';
    const family = row[6]?.toString().trim() || '';
    return {
      id,
      scientificName,
      commonName,
      arabicName,
      family,
      category,
      sectionRef,
      sun: '',
      water: '',
      soil: '',
      image: '',
      description: '',
      tags: []
    };
  })
  .filter((plant) => plant.scientificName && plant.commonName);
const categories = Array.from(new Set(plants.map((plant) => plant.category).filter(Boolean))).sort();
const json = {
  plants,
  categories,
  count: plants.length
};
fs.writeFileSync(outputSrcPath, JSON.stringify(json, null, 2), 'utf-8');
fs.writeFileSync(outputPublicPath, JSON.stringify(json, null, 2), 'utf-8');
console.log('Wrote', plants.length, 'plants to', outputSrcPath, 'and', outputPublicPath);
console.log('Categories:', categories.length);
