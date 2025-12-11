import express from 'express';
import { addExpense, getExpenses, getAnalytics, deleteExpense } from '../controllers/expenseController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(authMiddleware);

router.post('/', addExpense);
router.get('/', getExpenses);
router.get('/analytics', getAnalytics);
router.delete('/:id', deleteExpense);

export default router;