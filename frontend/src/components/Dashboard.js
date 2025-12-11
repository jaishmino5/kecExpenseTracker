import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import API from '../api/axios';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [expenses, setExpenses] = useState([]);
  const [analytics, setAnalytics] = useState({ totalSpend: 0, categoryWise: {} });
  const [formData, setFormData] = useState({ date: '', category: '', amount: '', note: '' });
  const [filters, setFilters] = useState({ startDate: '', endDate: '', category: '' });

  useEffect(() => {
    fetchExpenses();
    fetchAnalytics();
  }, [filters]);

  const fetchExpenses = async () => {
    try {
      const params = {};
      if (filters.startDate) params.startDate = filters.startDate;
      if (filters.endDate) params.endDate = filters.endDate;
      if (filters.category) params.category = filters.category;
      
      const { data } = await API.get('/expenses', { params });
      setExpenses(data);
    } catch (error) {
      console.error('Error fetching expenses:', error);
    }
  };

  const fetchAnalytics = async () => {
    try {
      const { data } = await API.get('/expenses/analytics');
      setAnalytics(data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/expenses', formData);
      setFormData({ date: '', category: '', amount: '', note: '' });
      fetchExpenses();
      fetchAnalytics();
    } catch (error) {
      console.error('Error adding expense:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/expenses/${id}`);
      fetchExpenses();
      fetchAnalytics();
    } catch (error) {
      console.error('Error deleting expense:', error);
    }
  };

  const chartData = Object.entries(analytics.categoryWise).map(([name, value]) => ({
    name,
    amount: value
  }));

  return (
    <div className="dashboard">
      <header>
        <h1>Expense Tracker</h1>
        <div>
          <span>Welcome, {user?.name}</span>
          <button onClick={logout}>Logout</button>
        </div>
      </header>

      {/* Add Expense Form */}
      <section className="add-expense">
        <h2>Add Expense</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            required
          />
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            required
          >
            <option value="">Select Category</option>
            <option value="Food">Food</option>
            <option value="Transport">Transport</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Shopping">Shopping</option>
            <option value="Bills">Bills</option>
            <option value="Other">Other</option>
          </select>
          <input
            type="number"
            placeholder="Amount"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Note (optional)"
            value={formData.note}
            onChange={(e) => setFormData({ ...formData, note: e.target.value })}
          />
          <button type="submit">Add Expense</button>
        </form>
      </section>

      {/* Analytics */}
      <section className="analytics">
        <h2>Analytics</h2>
        <div className="total-spend">
          <h3>Total Spend: ₹{analytics.totalSpend.toFixed(2)}</h3>
        </div>
        {chartData.length > 0 && (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="amount" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        )}
      </section>

      {/* Filters */}
      <section className="filters">
        <h2>Filter Expenses</h2>
        <div className="filter-group">
          <input
            type="date"
            placeholder="Start Date"
            value={filters.startDate}
            onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
          />
          <input
            type="date"
            placeholder="End Date"
            value={filters.endDate}
            onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
          />
          <select
            value={filters.category}
            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
          >
            <option value="">All Categories</option>
            <option value="Food">Food</option>
            <option value="Transport">Transport</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Shopping">Shopping</option>
            <option value="Bills">Bills</option>
            <option value="Other">Other</option>
          </select>
          <button onClick={() => setFilters({ startDate: '', endDate: '', category: '' })}>
            Clear Filters
          </button>
        </div>
      </section>

      {/* Expense List */}
      <section className="expense-list">
        <h2>All Expenses</h2>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Note</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((expense) => (
              <tr key={expense._id}>
                <td>{new Date(expense.date).toLocaleDateString()}</td>
                <td>{expense.category}</td>
                <td>₹{expense.amount}</td>
                <td>{expense.note}</td>
                <td>
                  <button onClick={() => handleDelete(expense._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default Dashboard;