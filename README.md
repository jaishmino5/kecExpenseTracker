# 💰 Expense Tracker App

A full-stack MERN (MongoDB, Express, React, Node.js) application to track daily expenses and view analytics.

## 🚀 Getting Started

Follow these instructions to set up the project on your local machine.

### Prerequisites
* **Node.js** installed
* **MongoDB** installed locally OR a MongoDB Atlas account

---

## 1️⃣ Backend Setup

The backend handles the API and database connections.

### 1. Create the Environment File
Navigate to the `backend` folder and create a new file named `.env`.
Add the following configuration inside it:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/expense-tracker
JWT_SECRET=your_super_secret_key_change_this
```

> **Note:** If you are using MongoDB Atlas (Cloud), replace the `MONGO_URI` with your connection string.

### 2. Install Dependencies
Open your terminal in the `backend` directory:
```bash
cd backend
npm install
```

### 3. Start the Server
Run the development server:
```bash
npm run dev
```

You should see: `Server running on port 5000` and `MongoDB Connected`.

---

## 2️⃣ Frontend Setup

Leave the backend terminal running and open a new terminal window for the frontend.

### 1. Navigate and Install
Go to the `frontend` directory and install the required libraries:
```bash
cd frontend
npm install
```

### 2. Start the Application
Launch the React app:
```bash
npm start
```

The app will automatically open in your browser at `http://localhost:3000`.

---

## 🛠️ Built With

* **MongoDB** - Database
* **Express.js** - Backend Framework
* **React** - Frontend Library
* **Node.js** - Runtime Environment
* **JWT** - Authentication

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Contact

For questions or support, please open an issue in the repository.
