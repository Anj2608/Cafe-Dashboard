const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const connectDB = require('./config/db.js');
const expenseRoutes = require("./routes/expenseRoutes.js");
const menuRoutes = require("./routes/menuRoutes.js");
const orderRoutes = require("./routes/orderRoutes.js")

dotenv.config();

connectDB();

const app = express();

app.use(cors());

app.use(express.json());

// app.use((err, req, res, next) => {
//   if (err instanceof multer.MulterError) {
//     console.error(err.code, err.field);
//     return res.status(400).json({ error: err.message, field: err.field });
//   }
//   next(err);
// });

// uploads folder - PUBLIC
// app.use("/uploads", express.static("uploads"));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));


// expense routes
app.use("/api/expenses", expenseRoutes);
// menu routes
app.use("/api/menu", menuRoutes);
// order routes
app.use("/api/order", orderRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT , ()=>{
    console.log(`Server running on PORT ${PORT}`);
})