const express = require("express");
const router = express.Router();
const {addExpense , getExpense, updateExpense } = require("../controllers/expenseController.js");

router.post("/", addExpense);

router.get("/", getExpense)

router.put("/update/:id", updateExpense)

module.exports = router;