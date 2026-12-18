const parseRifTextoDigital = (text) => {
  const out = { comprobante: '', rif: '', nombre: '', domicilioFiscal: '', fechaInscripcion: '', fechaUltimaActualizacion: '', fechaVencimiento: '', serial: '' };
  if (!text) return out;
  const norm = text.replace(/\r/g, '').replace(/\s+/g, ' ').trim();
  const up = norm.toUpperCase();

  // RIF: G200042478 (a veces con guiones)
  const mRif = up.match(/\b([JVGEPC])\s*-?\s*(\d{8})\s*-?\s*(\d)\b/);
  if (mRif) out.rif = `${mRif[1]}-${mRif[2]}${mRif[3]}`;

  // Nombre: va entre el RIF y "Fecha de inscripción" (o "Unidad de adscripción")
  if (mRif) {
    const idxRif = up.indexOf(mRif[0]);
    const afterRif = up.slice(idxRif + mRif[0].length);
    const mNombre = afterRif.match(/^\s*(.*?)(?=\s+FECHA\s+DE\s+INSCRIPCI|$)/);
    if (mNombre) {
      out.nombre = mNombre[1]
        .replace(/[^A-ZÁÉÍÓÚÑÜ0-9&.,\-\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    }
  }

  // Domicilio fiscal: entre "Domicilio fiscal" y el siguiente bloque conocido
  const mDom = up.match(/DOMICILIO\s+FISCAL\s+(.*?)(?=\s+(?:ECONOM[IÍ]A|FIRMA\s+AUTORIZADA|CONDICI[OÓ]N|ESTE\s+COMPROBANTE|\d{9,12}-[A-Z]|SERVICIO\s+NACIONAL)|$)/);
  if (mDom) {
    out.domicilioFiscal = mDom[1]
      .replace(/[^A-ZÁÉÍÓÚÑÜ0-9&.,#/\-\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Fecha de inscripción
  const mInsc = up.match(/FECHA\s+DE\s+INSCRIPCI[OÓ]N\s+(\d{2}\/\d{2}\/\d{4})/);
  if (mInsc) out.fechaInscripcion = mInsc[1];

  // Última actualización
  const mAct = up.match(/(?:Ú?LTIMA\s+)?ACTUALIZACI[OÓ]N\s+(\d{2}\/\d{2}\/\d{4})/);
  if (mAct) out.fechaUltimaActualizacion = mAct[1];

  // Fecha de vencimiento (si existe)
  const mVen = up.match(/VENCIMIENTO\s*:?\s*(\d{2}\/\d{2}\/\d{4})/);
  if (mVen) out.fechaVencimiento = mVen[1];

  // Comprobante (Nro. del comprobante de RIF)
  const mComp = up.match(/COMPROBANTE\s+DE\s+RIF[\s\S]*?NRO\.?\s*:?\s*([A-Z0-9]{8,})/);
  if (mComp) out.comprobante = mComp[1];

  // Serial: 5200042478-IRX
  const mSerial = up.match(/\b(\d{9,12})-([A-Z][A-Z0-9]{1,5})\b/);
  if (mSerial) out.serial = `${mSerial[1]}-${mSerial[2]}`;

  return out;
};
module.exports = parseRifTextoDigital;