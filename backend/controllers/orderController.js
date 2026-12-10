const mongoose = require("mongoose");
const Menu = require("../models/Menu.js");
const Order = require("../models/Order.js");
const { randomInt } = require("node:crypto");

// TABLES
const VALID_TABLES = new Set(
  Array.from({ length: 10 }, (_, index) => String(index + 1).padStart(2, "0")),
);

// ORDER STATUS
const ORDER_STATUSES = new Set(["placed", "completed", "cancelled"]);

// PAYMENT STATUS
const PAYMENT_STATUSES = new Set(["paid", "unpaid"]);

// VALIDATE TABLE
function validateTable(tableNumber) {
  return typeof tableNumber === "string" && VALID_TABLES.has(tableNumber);
}

// BUILD ORDER ITEMS
async function buildOrderItems(requestedItems) {
  if (!Array.isArray(requestedItems) || requestedItems.length === 0) {
    throw new Error("Add at least one item to the order");
  }

  const ids = requestedItems.map((item) => item.menuId);

  if (requestedItems.some((item) => !mongoose.isValidObjectId(item.menuId))) {
    throw new Error("Each item needs a valid menuId");
  }

  if (new Set(ids.map(String)).size !== ids.length) {
    throw new Error("Send each menu item once with its total quantity");
  }

  const menuItems = await Menu.find({ _id: { $in: ids } });
  const menuById = new Map(menuItems.map((item) => [String(item._id), item]));

  if (menuItems.length !== ids.length) {
    throw new Error("One or more menu items no longer exist");
  }

  const currencies = new Set(menuItems.map((item) => item.currency));

  if (currencies.size !== 1) {
    throw new Error("All items in an order must use the same currency");
  }

  const items = requestedItems.map(({ menuId, quantity }) => {
    const menuItem = menuById.get(String(menuId));
    const unitPrice = Number(menuItem.price);
    const numericQuantity = Number(quantity);

    if (!Number.isInteger(numericQuantity) || numericQuantity < 1) {
      throw new Error(`Enter a valid quantity for ${menuItem.name}`);
    }

    return {
      menuId: menuItem._id,
      name: menuItem.name,
      quantity: numericQuantity,
      unitPrice,
      subtotal: unitPrice * numericQuantity,
    };
  });

  return {
    items,
    currency: menuItems[0].currency,
    total: items.reduce((sum, item) => sum + item.subtotal, 0),
  };
}

async function createOrderWithCode(orderData) {
  for (let attempt = 0; attempt < 5; attempt++) {
    const orderCode = String(randomInt(100000, 1000000));

    try {
      return await Order.create({
        ...orderData,
        orderCode,
      });
    } catch (error) {
      // If the six digit code is already used, generate another one.
      if (error.code !== 11000) {
        throw error;
      }
    }
  }

  throw new Error("Could not generate an order code. Please try again.");
}

// CREATE ORDER API - POST
const addOrder = async (req, res) => {
  try {
    const { table_number, items } = req.body;

    if (!validateTable(table_number)) {
      return res.status(400).json({
        success: false,
        message: "table number must be between 01 to 10",
      });
    }

    const calculated = await buildOrderItems(items);

    const order = await createOrderWithCode({
  table_number,
  ...calculated,
});

    return res.status(201).json({
      success: true,
      message: "Order placed successfully",
      data: order,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// GET ORDER - GET API
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: orders,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// GET ORDER BY ID
const getOrder = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order ID",
      });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    return res.status(200).json({ success: true, data: order });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE ORDER
const updateOrder = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order ID",
      });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    const { table_number, items, order_status, payment_status } = req.body;

    if (table_number !== undefined) {
      if (!validateTable(table_number)) {
        throw new Error("table_number must be between 01 and 10");
      }
      order.table_number = table_number;
    }

    if (items !== undefined) {
      const calculated = await buildOrderItems(items);
      order.items = calculated.items;
      order.currency = calculated.currency;
      order.total = calculated.total;
    }

    if (order_status !== undefined) {
      if (!ORDER_STATUSES.has(order_status)) {
        throw new Error("Invalid order_status");
      }
      order.order_status = order_status;
    }

    if (payment_status !== undefined) {
      if (!PAYMENT_STATUSES.has(payment_status)) {
        throw new Error("Invalid payment_status");
      }
      order.payment_status = payment_status;
    }

    await order.save();

    return res.status(200).json({
      success: true,
      message: "Order updated successfully",
      data: order,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE ORDER
const deleteOrder = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order ID",
      });
    }

    const order = await Order.findByIdAndDelete(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Order deleted successfully",
      data: order,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { addOrder, getOrders, getOrder, updateOrder, deleteOrder };
