const express = require('express');
const router = express.Router();
const {
  getExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
  getMonthlyReport
} = require('../controllers/expenseController');

const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getExpenses)
  .post(protect, createExpense);

router.route('/report/monthly')
  .get(protect, getMonthlyReport);

router.route('/:id')
  .put(protect, updateExpense)
  .delete(protect, deleteExpense);

module.exports = router;
