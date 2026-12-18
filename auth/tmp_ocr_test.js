const fs = require('fs');
const { createWorker } = require('tesseract.js');

const extraerJpeg = (buf) => {
  let start = -1, end = -1;
  for (let i = 0; i < buf.length - 3; i++) {
    if (buf[i] === 0xFF && buf[i + 1] === 0xD8 && buf[i + 2] === 0xFF) { start = i; break; }
  }
  if (start < 0) return null;
  for (let i = start + 2; i < buf.length - 1; i++) {
    if (buf[i] === 0xFF && buf[i + 1] === 0xD9) { end = i + 2; break; }
  }
  if (end <= start) return null;
  return buf.slice(start, end);
};

(async () => {
  const pdf = fs.readFileSync('D:/proyectos/renacer/recursos/RIF MINAAMP ACTUALIZADO NVO FORMATO.pdf');
  const jpg = extraerJpeg(pdf);
  if (!jpg) { console.log('NO_JPEG'); return; }
  fs.writeFileSync('C:/Users/User/AppData/Local/Temp/opencode/minaamp_test.jpg', jpg);
  console.log('JPEG bytes:', jpg.length);

  const worker = await createWorker('spa', 1, { logger: () => {} });
  const { data: { text } } = await worker.recognize(jpg);
  await worker.terminate();

  fs.writeFileSync('C:/Users/User/AppData/Local/Temp/opencode/minaamp_ocr.txt', text, 'utf8');
  console.log('=== OCR LENGTH:', text.length, '===');
  console.log(text);
  console.log('=== FIN OCR ===');
})();
