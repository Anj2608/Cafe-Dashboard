const express = require("express");
const router = express.Router();
const {addOrder , getOrders, getOrder, updateOrder, deleteOrder, confirmDemoPayment} = require("../controllers/orderController.js");

router.post("/", addOrder);
router.get("/",getOrders);
router.get("/:id", getOrder);
router.put("/:id",updateOrder );
router.delete("/:id", deleteOrder );
router.put("/:id/demo-payment", confirmDemoPayment);

module.exports = router;