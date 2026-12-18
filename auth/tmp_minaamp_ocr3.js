const fs = require("fs");
const { createWorker } = require("tesseract.js");
const renderPdfPage = async (pdfBuffer, pageNumber = 1, scale = 2) => {
  const { getDocument } = await import("pdfjs-dist/legacy/build/pdf.mjs");
  const { createCanvas } = require("@napi-rs/canvas");
  const doc = await getDocument({ data: new Uint8Array(pdfBuffer), verbosity: 0 }).promise;
  const page = await doc.getPage(pageNumber);
  const viewport = page.getViewport({ scale });
  const canvas = createCanvas(Math.ceil(viewport.width), Math.ceil(viewport.height));
  const ctx = canvas.getContext("2d");
  await page.render({ canvasContext: ctx, viewport }).promise;
  const png = await canvas.encode("png");
  page.cleanup(); await doc.destroy();
  return png;
};
(async () => {
  const buf = fs.readFileSync("D:/proyectos/renacer/recursos/RIF MINAAMP ACTUALIZADO NVO FORMATO.pdf");
  const png = await renderPdfPage(buf, 1, 3);
  const worker = await createWorker("spa", 1, { logger: () => {} });
  const { data: { text } } = await worker.recognize(png);
  await worker.terminate();
  fs.writeFileSync("tmp_minaamp_ocr3.txt", text, "utf8");
  console.log("LEN", text.length);
  console.log(text);
})();
