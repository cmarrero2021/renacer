const fs = require('fs');
const pdf = require('pdf-parse');
(async () => {
  for (const f of ['RIF INASS ACTUALIZADO NVO FORMATO.pdf','RIF MINAAMP ACTUALIZADO NVO FORMATO.pdf']) {
    const buf = fs.readFileSync('D:/proyectos/renacer/recursos/' + f);
    const { text } = await pdf(buf);
    console.log('===== ' + f + ' | chars=' + text.length + ' =====');
    console.log(text.slice(0, 1500));
    console.log('===== FIN =====\n');
  }
})();
