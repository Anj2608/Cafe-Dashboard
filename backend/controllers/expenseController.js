const Expense = require("../models/Expense.js");

// // ADD EXPENSE
const addExpense = async(req,res) => {
    try{

        const {name, amount, category, date} = req.body;

        const expense = await Expense.create({
            name, amount, category, date
        })

        res.status(201).json(expense);

    }catch(error){
        res.status(500).json({message : error.message});
    }
}

// GET ALL EXPENSE
const getExpense = async(req,res) =>{
    try{
        const expenses = await Expense.find().sort({createdAt:-1});
        res.status(200).json(expenses);


    }catch(error){
        res.status(500).json({message: error.message});
    }
}


// UPDATE EXPENSE
const updateExpense = async(req,res) =>{
    try{
        const expense = await Expense.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new:true,
                runValidators:true,
            }
        );

        if(!expense){
            return res.status(400).json({message:"expense not found"})
        }

        res.status(200).json(expense);

    }catch(error){
        res.status(500).json({message : error.message})
    }
}







module.exports = {addExpense, getExpense, updateExpense}