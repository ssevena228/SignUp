const { fetchExpenses, addExpenses, deleteExpenses } = require('../Controllers/ExpenseController');

const router = require('express').Router();

// add all the expenses of user on user_id
router.post('/', addExpenses);

// fetch all the expenses of user on user_id
router.get('/', fetchExpenses);

// add all the expenses of user on user_id
router.delete('/:expenseId', deleteExpenses);



module.exports = router;