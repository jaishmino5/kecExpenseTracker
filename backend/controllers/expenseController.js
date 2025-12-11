import Expense from '../models/Expense.js';  

export const addExpense = async (req, res) => {
  try {
    const { date, category, amount, note } = req.body;
    const expense = new Expense({
      user: req.user.userId,
      date,
      category,
      amount,
      note
    });
    await expense.save();
    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getExpenses = async (req, res) => {
  try {
    const { startDate, endDate, category } = req.query;
    let filter = { user: req.user.userId };

    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) filter.date.$lte = new Date(endDate);
    }

    if (category) filter.category = category;

    const expenses = await Expense.find(filter).sort({ date: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getAnalytics = async (req, res) => {
  try {
    const expenses = await Expense.find({ user: req.user.userId });

    const totalSpend = expenses.reduce((sum, exp) => sum + exp.amount, 0);

    const categoryWise = expenses.reduce((acc, exp) => {
      acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
      return acc;
    }, {});

    res.json({ totalSpend, categoryWise });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const deleteExpense = async (req, res) => {
  try {
    await Expense.findByIdAndDelete(req.params.id);
    res.json({ message: 'Expense deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};