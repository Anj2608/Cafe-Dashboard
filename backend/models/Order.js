const mongoose = require("mongoose");
const { validate } = require("./Menu");

const orderItemSchema = new mongoose.Schema(
    {
        menuId : {
            type : mongoose.Schema.Types.ObjectId,
            ref:"Menu",
            required:true,
        },
        name :{
            type : String,
            required : true
        },
        quantity : {
            type :Number,
            required:true,
            min:1
        },
        unitPrice : {
            type: Number,
            required:true,
            min:0
        },
        subtotal : {
            type : Number,
            required : true,
            min:0
        }
    },
    {_id:false}
)

const orderSchema = new mongoose.Schema(
    {
        table_number:{
            type : String,
            required: true,
            enum : ["01","02","03","04","05","06","07","08","09","10"],
        },
        items : {
            type : [orderItemSchema],
            validate : {
                validator : (items) => items.length > 0,
                message : "order must contain at least one item",
            },
        },
        currency : {
            type : String, 
            required : true
        },
        total : {
            type : Number,
            required : true,
            min:0
        },
        order_status : {
            type: String,
            enum : ["placed", "completed", "cancelled"],
            default:"placed"
        },
        payment_status : {
            type : String,
            enum : ["paid" , "unpaid"],
            default : "unpaid"
        },
        orderCode: {
  type: String,
  unique: true,
  sparse: true,
},
    },
    {timestamps : true}
)

module.exports = mongoose.model("Order", orderSchema);