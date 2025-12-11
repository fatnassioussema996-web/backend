const express = require("express");
const router = express.Router();

const { processTopup } = require("../controllers/topup.controller");

// middleware auth — example:
// const requireAuth = require("../middleware/auth");

// router.post("/route-example", processTopup);
router.post("/topup", processTopup);

module.exports = router;
