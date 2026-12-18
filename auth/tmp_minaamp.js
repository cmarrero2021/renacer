const fs = require("fs");
const pdf = require("pdf-parse");
const Jimp = require("jimp");
const { createWorker } = require("tesseract.js");

const buf = fs.readFileSync("D:/proyectos/renacer/recursos/RIF MINAAMP ACTUALIZADO NVO FORMATO.pdf");

(async () => {
  // PDF digital: texto directo
  const { text: textDirecto } = await pdf(buf);
  console.log("TEXTO DIRECTO (pdf-parse): length =", textDirecto.length);
  console.log("First 300 chars:", textDirecto.substring(0, 300));
  
  // Render a page a 2x para OCR
  const { getDocument } = await import("pdfjs-dist/legacy/build/pdf.mjs");
  const doc = await getDocument({ data: new Uint8Array(buf), verbosity: 0 }).promise;
  const page = await doc.getPage(1);
  const viewport = page.getViewport({ scale: 2 });
  const canvas = document.createElement("canvas");
  canvas.width = viewport.width;
  canvas.height = viewport.height;
  const ctx = canvas.getContext("2d");
  await page.render({ canvasContext: ctx, viewport }).promise;
  
  const imgBuffer = canvas.toBuffer("image/png");
  const img = await Jimp.read(imgBuffer);
  console.log("IMG:", img ? "OK" : "FAIL", "w=", img?.bitmap?.width, "h=", img?.bitmap?.height);
  
  // OCR
  const worker = await createWorker("spa", 1, { logger: () => {} });
  const { data: { text } } = await worker.recognize(img.getDataBuffer(Jimp.MIME_PNG));
  await worker.terminate();
  console.log("OCR length:", text.length);
  console.log("First 500 chars:", text.substring(0, 500));
})();
