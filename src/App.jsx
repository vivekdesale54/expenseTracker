import { useState } from "react";

import "./App.css";
function App() {
  // Core expenses
  const [expenses, setExpenses] = useState([]);
  // Second expenses
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState(0);
  const [category, setCategory] = useState("");
  const [date, setDate] = useState(""); // ✅ string, not number

  // Filtered expenses
  const [filtered, setFiltered] = useState("All");

  const expenseSecond = () => {
    if (!description.trim() || amount <= 0) return;

    const newExpenseObj = {
      id: Date.now(),
      description,
      amount,
      category,
      date, // already a string from <input type="date">
    };

    setExpenses([...expenses, newExpenseObj]);

    // reset
    setDescription("");
    setAmount(0);
    setCategory("");
    setDate(""); // ✅ reset to empty string
  };

  // Delete Expenses
  const deleteExpense = (id) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  };

  return (
    <div className="bg-gradient-to-b from-zinc-600 to-sky-500 h-screen w-screen">
      <div className="flex flex-col items-center mb-5">
        <h1 className="text-4xl mt-5 mb-5 text-white">Expense Tracker</h1>

        <input
          className="border hover:bg-neutral-400 mb-5"
          value={description}
          placeholder="Description"
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          className="border hover:bg-neutral-400 mb-5"
          placeholder="Amount"
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
        />
        <input
          className="border hover:bg-neutral-400 mb-5"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <input
          className="border hover:bg-neutral-400 mb-5"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <button
          className="border px-4 py-2 hover:bg-amber-200"
          onClick={expenseSecond}
        >
          Add expense
        </button>

        {/* List expenses */}
        <ul>
          {expenses.map((expense) => (
            <li key={expense.id}>
              {expense.description} - {expense.amount} ({expense.category}) on{" "}
              {expense.date}
              <button
                onClick={() => deleteExpense(expense.id)} // ✅ fixed
                className="ml-2 border px-2 hover:bg-blue-400"
              >
                ❌
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
export default App;
