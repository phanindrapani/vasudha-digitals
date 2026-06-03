const express = require("express");

const router = express.Router();

const {
  getTVCategory,
  addTVCategory,
} = require(
  "../controllers/tvController"
);

/* GET */

router.get(
  "/",
  getTVCategory
);

/* POST */

router.post(
  "/",
  addTVCategory
);

module.exports = router;