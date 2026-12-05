const Excel = require('exceljs');

const specifications = {
  ids: 'Eine IDS ist möglich für IFC-Klassen mit Anforderungen an Attribute und Properties (Vorhandensein oder exakter Text-/Booleanwert). Verwende am Ende [[DATEI]] auf eigener Zeile, danach reines JSON: {"kind":"ids","title":"…","version":"IFC4","rules":[{"name":"…","entity":"IFCWALL","requirements":[{"kind":"property","set":"Pset_WallCommon","name":"LoadBearing"},{"kind":"attribute","name":"Name","value":"Beispiel"}]}]}. Erlaubte IFC-Versionen: IFC2X3, IFC4, IFC4X3_ADD2. Ermittle die Version aus dem gewählten Modell oder frage nach. value nur bei einer expliziten Anforderung, nie aus einem beobachteten Beispiel ableiten. Frage nach, wenn eine erforderliche Zuordnung unklar ist. Unterstützt sind keine geometrischen Prüfungen, numerischen Grenzwerte oder komplexen Filter. Erkläre Grenzen, statt eine Anforderung wegzulassen.',
  xlsx: 'Gib eine filterbare Excel-Tabelle aus. Verwende am Ende [[DATEI]] auf eigener Zeile, danach reines JSON: {"kind":"xlsx","title":"…","columns":["Bauteilgruppe","IFC-Klasse","Klassifizierungsname","Bedingung","Eigenschaft oder Materialzuordnung","Verwendung im Regelsatz","Prüfstatus"],"rows":[["…"]],"projectMappings":[["…"]]}. projectMappings ist optional und verwendet dieselben Spalten. Eine Zeile je Regel. Markiere unbestätigte Zuordnungen als „Im IFC-Modell prüfen“. Gib vor der Markierung eine kurze, eigenständig verständliche Übersicht mit den wichtigsten Klassifikationsgruppen. Gib das JSON ohne Markdown-Codeblock aus.'
};

function requestedFormat(text, history) {
  const request = /^(?:ja\b|bitte weiter|mach das)/i.test(text.trim())
    ? (history.filter(message => message.role === 'user').at(-1)?.text ?? '') + ' ' + text
    : text;
  if (/klassifikationsstruktur/i.test(request) ||
      (/\b(?:excel|xlsx)\b/i.test(request) && !/^wie\b/i.test(request.trim()))) return 'xlsx';
  if (/\bids\b/i.test(request) && /erstell|generier|export|speicher|download|schreib/i.test(request)) return 'ids';
}

function string(value, max = 250) {
  if (typeof value !== 'string' || !value.trim() || value.length > max || /[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(value)) {
    throw new Error('Ein erforderlicher Dateiwert fehlt oder ist ungültig.');
  }
  return value.trim();
}

function entries(value, min, max) {
  if (!Array.isArray(value) || value.length < min || value.length > max) throw new Error('Ungültige Anzahl von Dateieinträgen.');
  return value;
}

function xml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[char]);
}

const simple = (tag, value) => `<${tag}><simpleValue>${xml(value)}</simpleValue></${tag}>`;

function idsDocument(data, title, models) {
  if (!['IFC2X3', 'IFC4', 'IFC4X3_ADD2'].includes(data.version)) throw new Error('Die IFC-Version für die IDS ist unklar.');
  if (models.length && !models.some(model => model.schema === data.version)) {
    throw new Error('Die IDS-Version passt zu keiner ausgewählten IFC.');
  }
  const specs = entries(data.rules, 1, 50).map(rule => {
    const entity = string(rule.entity).toUpperCase();
    if (!/^IFC[A-Z0-9]+$/.test(entity) || typeof require('web-ifc')[entity] !== 'number') throw new Error('Unbekannte IFC-Klasse.');
    const requirements = entries(rule.requirements, 1, 30).map(req => {
      const tag = req.kind;
      if (tag !== 'attribute' && tag !== 'property') throw new Error('Nicht unterstützte IDS-Anforderung.');
      const name = string(req.name);
      const value = req.value === undefined ? '' : simple('value', typeof req.value === 'boolean' ? req.value : string(req.value));
      const dataType = tag === 'property' && typeof req.value === 'boolean' ? ' dataType="IFCBOOLEAN"' : '';
      const key = tag === 'property' ? simple('propertySet', string(req.set)) + simple('baseName', name) : simple('name', name);
      return `<${tag} cardinality="required"${dataType}>${key}${value}</${tag}>`;
    }).join('');
    return `<specification name="${xml(string(rule.name))}" ifcVersion="${data.version}"><applicability minOccurs="0" maxOccurs="unbounded"><entity>${simple('name', entity)}</entity></applicability><requirements>${requirements}</requirements></specification>`;
  }).join('\n');
  return Buffer.from(`<?xml version="1.0" encoding="UTF-8"?>\n<ids xmlns="http://standards.buildingsmart.org/IDS" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://standards.buildingsmart.org/IDS http://standards.buildingsmart.org/IDS/1.0/ids.xsd"><info><title>${xml(title)}</title></info><specifications>\n${specs}\n</specifications></ids>\n`);
}

async function workbookDocument(data) {
  const workbook = new Excel.Workbook();
  const columns = entries(data.columns, 1, 20).map(value => string(value, 80));
  function addSheet(name, rows) {
    const sheet = workbook.addWorksheet(name, { views: [{ state: 'frozen', ySplit: 1 }] });
    sheet.columns = columns.map(header => ({ header, width: Math.max(19, Math.min(42, header.length + 3)) }));
    for (const row of entries(rows, 1, 500)) {
      sheet.addRow(entries(row, columns.length, columns.length).map(value => value === '' || value == null ? '' : string(String(value), 2000)));
    }
    sheet.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: columns.length } };
    sheet.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } };
    sheet.getRow(1).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF00203A' } };
    sheet.eachRow(row => { row.alignment = { vertical: 'top', wrapText: true }; });
  }
  addSheet('Übersicht', data.rows);
  if (data.projectMappings?.length) addSheet('Projektzuordnungen', data.projectMappings);
  return Buffer.from(await workbook.xlsx.writeBuffer());
}

async function buildFile(format, json, models = []) {
  const payload = json.trim();
  const fenced = /^`{3}(?:json)?[ \t]*\r?\n([\s\S]*?)\r?\n[ \t]*`{3}$/i.exec(payload);
  const data = JSON.parse(fenced?.[1] ?? payload);
  if (!data || data.kind !== format) throw new Error('Unerwartetes Dateiformat.');
  const title = string(data.title, 120);
  const stem = title.normalize('NFKC').replace(/[^\p{L}\p{N}_-]+/gu, '_').replace(/^_+|_+$/g, '') || 'Co-Libri';
  const buffer = format === 'ids' ? idsDocument(data, title, models) : await workbookDocument(data);
  return { name: stem + '.' + format, buffer };
}

module.exports = { requestedFormat, specifications, buildFile };
