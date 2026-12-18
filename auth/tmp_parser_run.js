const fs = require('fs');
const pdf = require('pdf-parse');
const src = fs.readFileSync('src/controllers_rif.js', 'utf8');
// extraer y evaluar parseRifTextoDigital
const start = src.indexOf('const parseRifTextoDigital');
const end = src.indexOf('\n};', start) + 3;
const fnCode = src.slice(start, end) + '\nmodule.exports = parseRifTextoDigital;';
fs.writeFileSync('tmp_parser_test.js', fnCode);
const parse = require('./tmp_parser_test.js');
(async () => {
  const buf = fs.readFileSync('D:/proyectos/renacer/recursos/RIF INASS ACTUALIZADO NVO FORMATO.pdf');
  const origLog = console.log; console.log = () => {};
  const { text } = await pdf(buf);
  console.log = origLog;
  console.log(JSON.stringify(parse(text), null, 2));
})();
