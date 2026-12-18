const express = require("express");
const router = express.Router();
const { readRIF, readRifFromUpload } = require("./controllers_rif");

router.get("/read-rif", readRIF);                        // legado: lee de rif/
router.post("/read-rif-upload", readRifFromUpload);      // público: para login (muestra datos RIF sin auth)

module.exports = router;