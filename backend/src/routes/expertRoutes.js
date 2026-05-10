const express = require("express");
const { getExperts, getExpert } = require("../controllers/expertController");
const validateRequest = require("../middlewares/validateRequest");
const { getExpertsQuerySchema, expertIdParamSchema } = require("../utils/validators");

const router = express.Router();

router.get("/", validateRequest(getExpertsQuerySchema, "query"), getExperts);
router.get("/:id", validateRequest(expertIdParamSchema, "params"), getExpert);

module.exports = router;
