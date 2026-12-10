const Menu = require("../models/Menu.js");

// ***  ADD MENU *** //
const addMenu = async (req, res) => {
  try {
    const { name, currency, price, category, description } = req.body;

    console.log('req', req)

    // const image = req.file ? `/uploads/${req.file.originalname}` : "";
    const image = req.file ? `/uploads/${req.file.filename}` : "";

    console.log("body:", req.body);
console.log("uploaded file:", req.file?.filename);
    console.log('image', image)

    const menu = await Menu.create({
      name,
      currency,
      price,
      category,
      description,
      image,
    });

    res.status(201).json({
      success: true,
      message: "Menu added successfully",
      data: menu,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// *** GET MENU *** //
const getMenu = async (req, res) => {
  try {
    const menus = await Menu.find();

    res.status(200).json({
      success: true,
      data: menus,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// *** UPDATE MENU *** //
const updateMenu = async (req, res) => {
  try {
    const { name, currency, price, category, description } = req.body;

    const updateData = {
      name,
      currency,
      price,
      category,
      description,
    };

    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    }

    const menu = await Menu.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!menu) {
  return res.status(404).json({
    success: false,
    message: "Menu not found",
  });
}

    res.status(200).json({
      success: true,
      message: "Menu updated successfully",
      data: menu,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// *** DELETE MENU *** //
const deleteMenu = async (req, res) => {
  try {
    const menu = await Menu.findByIdAndDelete(req.params.id);

  if (!menu) {
  return res.status(404).json({
    success: false,
    message: "Menu not found",
  });
}

    res.status(200).json({
      success: true,
      message: "Menu deleted successfully",
      data: menu,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addMenu, getMenu, updateMenu, deleteMenu };
