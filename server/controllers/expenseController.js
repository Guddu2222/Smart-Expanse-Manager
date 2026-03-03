const Expense = require('../models/Expense');

// @desc    Get all expenses/incomes (with filtering)
// @route   GET /api/expenses
// @access  Private
const getExpenses = async (req, res) => {
  try {
    const { type, category, startDate, endDate, sort } = req.query;
    
    // Build query
    let query = { userId: req.user.id };

    if (type) query.type = type;
    if (category) query.category = category;
    
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    // Sort definition (default to newest first)
    const sortDef = sort === 'oldest' ? { date: 1 } : { date: -1 };

    const expenses = await Expense.find(query).sort(sortDef);

    res.status(200).json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new expense or income
// @route   POST /api/expenses
// @access  Private
const createExpense = async (req, res) => {
  try {
    const { title, amount, category, type, date, notes } = req.body;

    const expense = await Expense.create({
      userId: req.user.id,
      title,
      amount,
      category,
      type,
      date: date || Date.now(),
      notes
    });

    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update expense
// @route   PUT /api/expenses/:id
// @access  Private
const updateExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      return res.status(404).json({ message: 'Expense not found' });
    }

    // Make sure the logged in user matches the expense user OR is an owner
    if (expense.userId.toString() !== req.user.id && req.user.role !== 'owner') {
      return res.status(401).json({ message: 'User not authorized to update this expense' });
    }

    const updatedExpense = await Expense.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json(updatedExpense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete expense
// @route   DELETE /api/expenses/:id
// @access  Private
const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      return res.status(404).json({ message: 'Expense not found' });
    }

    // Make sure user owns the expense or is an owner
    if (expense.userId.toString() !== req.user.id && req.user.role !== 'owner') {
      return res.status(401).json({ message: 'User not authorized to delete this expense' });
    }

    await expense.remove();

    res.status(200).json({ id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get monthly report aggregation
// @route   GET /api/expenses/report/monthly
// @access  Private
const getMonthlyReport = async (req, res) => {
  try {
    const currentYear = new Date().getFullYear();
    const { year = currentYear } = req.query;

    const pipeline = [
      {
        $match: {
          userId: req.user._id, // match current user
          date: {
            $gte: new Date(`${year}-01-01`),
            $lte: new Date(`${year}-12-31`)
          }
        }
      },
      {
        $group: {
          _id: {
            month: { $month: "$date" },
            type: "$type"
          },
          totalAmount: { $sum: "$amount" }
        }
      },
      {
        $sort: { "_id.month": 1 }
      }
    ];

    const report = await Expense.aggregate(pipeline);
    
    // Format the response to be chart-friendly
    const formattedData = Array.from({ length: 12 }, (_, i) => ({
      month: i + 1,
      income: 0,
      expense: 0
    }));

    report.forEach(item => {
      const monthIndex = item._id.month - 1;
      if (item._id.type === 'income') {
        formattedData[monthIndex].income = item.totalAmount;
      } else if (item._id.type === 'expense') {
        formattedData[monthIndex].expense = item.totalAmount;
      }
    });

    res.status(200).json(formattedData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
  getMonthlyReport
};
