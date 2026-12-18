const fs = require("fs");
const Jimp = require("jimp");
const { createWorker } = require("tesseract.js");
const jimpRead = (b) => (Jimp.Jimp && typeof Jimp.Jimp.read === "function" ? Jimp.Jimp.read(b) : Jimp.read(b));
const JIMP_MIME_PNG = (Jimp.JimpMime && Jimp.JimpMime.png) || Jimp.MIME_PNG || "image/png";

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
  const png = await renderPdfPage(buf, 1, 2);
  const img = await jimpRead(png);
  console.log("IMG", img.bitmap.width, "x", img.bitmap.height);
  const worker = await createWorker("spa", 1, { logger: () => {} });
  const buf2 = await img.getBufferAsync(JIMP_MIME_PNG);
  const { data: { text } } = await worker.recognize(buf2);
  await worker.terminate();
  fs.writeFileSync("tmp_minaamp_ocr.txt", text, "utf8");
  console.log("LEN", text.length);
  console.log("----");
  console.log(text);
})();
