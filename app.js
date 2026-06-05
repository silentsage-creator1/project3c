
require("dotenv").config()

const express = require('express');

const app = express();

app.use(express.json()); // Parse JSON bodies

let expenses = [
    {id :1, amount:'$300', category: 'food', date :'21/03/2019'},
    {id :2, amount:'$350', category: 'clothes', date :'28/03/2019'},
    {id :3, amount:'$2000', category: 'rent', date :'29/03/2019'},
    {id :4, amount:'$400', category: 'car maintainance', date :'01/03/2019'},
    {id :5, amount:'$700', category: 'house maintainance', date :'01/04/2019'},
    {id :6, amount:'$800', category: 'shopping', date :'21/05/2019'},
    {id :7, amount:'$300', category: 'Government bills', date :'30/10/2019'},
]

// GET All – Read
app.get('/expenses', (req, res,next) =>{
    res.status(200).json(expenses);// Send array as JSON
    next();
})

app.get('/expenses/list-category', (req,res)=>{
    const newCategory = expenses.map(expenses => expenses.category);
    res.status(200).json(newCategory)
})

app.get('/expenses/:category',(req,res,next)=>{
    const category = expenses.find((e) => e.category.toLowerCase() === req.params.category.toLowerCase())
    if(!category) return res.status(404).json({message: 'category not found'});
    res.status(200).json(category)
    next();
})

// POST New – Create
app.post('/expenses',(req, res) =>{
    const newExpenses = {id:expenses.length + 1, ...req.body}// Auto-ID
    expenses.push(newExpenses);
    res.status(201).json(newExpenses);// Echo back
})

// PATCH Update – Partial
app.patch('/expenses/:id',(req,res) =>{
    const expense = expenses.find((e)=> e.id === parseInt(req.params.id));
    if(!expense) return res.status(404).json({message: 'expense not found'});
    Object.assign(expense, req.body);
    res.status(200).json(expense);
})

// DELETE Remove
app.delete('/expenses/:id', (req,res) =>{
    const id = parseInt(req.params.id);
    const initialLength = expenses.length;
    expenses = expenses.filter((e) => e.id !== id);// Array.filter() – non-destructive
    if(expenses.length === initialLength)
        return res.status(404).json({error: 'Not found'});
    res.status(200).json({message: 'Expense deleted successfully'});
});

app.use((err, req, res, next) => {
    res.status(500).json({error: 'Server error!'})
})

const PORT = process.env.PORT || 3000

app.listen(PORT, () =>{
    console.log(`Server is listening on port ${PORT}`)
})
