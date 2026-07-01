import React from "react";
import { useState, useEffect } from "react";
import { FaXmark } from "react-icons/fa6";
import { IoWalletOutline } from "react-icons/io5";
import { IoCalendarOutline } from "react-icons/io5";
import { IoTrendingUpOutline } from "react-icons/io5";
import { IoReceiptOutline } from "react-icons/io5";
import { FaPen, FaTrash } from "react-icons/fa6";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Pie,
  PieChart,
  Cell,
} from "recharts";

function ExpansesTracker() {
  const [active, setactive] = useState(false);

  const [date, setDate] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");


  const [editingId, setEditingId] = useState(null);

  
  const [expenses, setExpenses] = useState(() => {
    try {
      const saved = localStorage.getItem("expenses");
      return saved ? JSON.parse(saved) : [];
    } catch (err) {
      console.error("Failed to load expenses from localStorage:", err);
      return [];
    }
  });

 
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const resetForm = () => {
    setDate("");
    setAmount("");
    setCategory("");
    setDescription("");
    setEditingId(null);
  };

  const handleAddExpense = (e) => {
    e.preventDefault();

    if (!date || !amount || !category) return;

    if (editingId) {
     
      setExpenses(
        expenses.map((exp) =>
          exp.id === editingId
            ? {
                ...exp,
                date: date,
                amount: Number(amount),
                category: category,
                description: description,
              }
            : exp,
        ),
      );
    } else {
      
      const newExpense = {
        id: Date.now(),
        date: date,
        amount: Number(amount),
        category: category,
        description: description,
      };
      setExpenses([...expenses, newExpense]);
    }

    resetForm();
    setactive(false);
  };

  const handleEditExpense = (exp) => {
    setDate(exp.date);
    setAmount(exp.amount);
    setCategory(exp.category);
    setDescription(exp.description);
    setEditingId(exp.id);
    setactive(true);
  };

  const handleDeleteExpense = (id) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
    
    if (editingId === id) {
      resetForm();
      setactive(false);
    }
  };

  const colors = ["#4F46E5", "#8B5CF6", "#EC4899", "#F59E0B", "#10B981"];

  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);

  const categoryTotals = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {});

  const topCategory =
    Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A";
  const topCategoryAmount = categoryTotals[topCategory] || 0;

  const averagePerExpense =
    expenses.length > 0 ? totalSpent / expenses.length : 0;

  const currentMonth = new Date().toISOString().slice(0, 7); // "2026-06"

  const currentMonthExpenses = expenses.filter((e) =>
    e.date.startsWith(currentMonth),
  );
  const monthlySpent = currentMonthExpenses.reduce(
    (sum, e) => sum + e.amount,
    0,
  );

  
  const monthlyTotals = expenses.reduce((acc, e) => {
    if (!e.date) return acc;
    const monthLabel = new Date(e.date).toLocaleString("default", {
      month: "short",
      year: "2-digit",
    });
    acc[monthLabel] = (acc[monthLabel] || 0) + e.amount;
    return acc;
  }, {});
  const barData = Object.entries(monthlyTotals).map(([name, value]) => ({
    name,
    value,
  }));

  const pieData = Object.entries(categoryTotals).map(([name, value]) => ({
    name,
    value,
  }));

 
  const sortedExpenses = [...expenses].sort((a, b) => b.id - a.id);

  const categoryColors = {
    Food: "bg-red-100 text-red-700",
    Travel: "bg-blue-100 text-blue-700",
    Shopping: "bg-purple-100 text-purple-700",
    Entertainment: "bg-yellow-100 text-yellow-700",
    Bills: "bg-emerald-100 text-emerald-700",
  };

  return (
    <section className="bg-[#F9FAFB] w-full overflow-x-hidden">
      <header className="w-full max-w-[1000px] mx-auto px-5">
        <div className="dashboard">
          <div className="section-dash flex justify-between items-center">
            <div className="left py-3">
              <h1 className="text-2xl font-bold">Dashboard</h1>
              <p className="text-gray-500">
                Your financial overview at a glance
              </p>
            </div>
            <div className="right py-2.5 text-sm bg-[#4F39F6] hover:bg-[#2d17d3] text-white rounded-xl font-semibold cursor-pointer">
              <button
                className="px-10 py-0.5"
                onClick={() => {
                  if (active) {
                    resetForm();
                  }
                  setactive(!active);
                }}
              >
                {`${active ? "X Close" : "+ Add Expense"}`}
              </button>
            </div>
          </div>

          <div
            className={`expense-box bg-white shadow-sm rounded-2xl border-1 border-gray-300 p-4 mt-4 ${active ? `block` : `hidden`}`}
          >
            <div className="btn flex items-center justify-between px-5 py-2 ">
              <div className="left">
                <h3 className="text-lg font-semibold">
                  {editingId ? "Edit Expense" : "Add Expense"}
                </h3>
              </div>
              <div className="right text-gray-500 cursor-pointer">
                <FaXmark
                  onClick={() => {
                    resetForm();
                    setactive(false);
                  }}
                />
              </div>
            </div>

            <div className="form ">
              <form
                className="grid grid-cols-2 gap-2 px-5"
                onSubmit={handleAddExpense}
              >
                {/* Date */}
                <div>
                  <label
                    htmlFor="date"
                    className="block px-1 font-semibold text-slate-800 mb-1"
                  >
                    Date
                  </label>
                  <input
                    type="date"
                    onChange={(e) => setDate(e.target.value)}
                    value={date}
                    id="date"
                    className="w-full px-2 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F39F6] bg-gray-100"
                  />
                </div>

               
                <div>
                  <label htmlFor="amount" className="block text-slate-800 mb-1">
                    Amount ($)
                  </label>
                  <input
                    type="number"
                    id="amount"
                    onChange={(e) => setAmount(e.target.value)}
                    value={amount}
                    className="w-full px-2 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F39F6] bg-gray-100"
                  />
                </div>

               
                <div>
                  <label
                    htmlFor="category"
                    className="block text-slate-800 mb-1"
                  >
                    Category
                  </label>
                  <select
                    id="category"
                    onChange={(e) => setCategory(e.target.value)}
                    value={category}
                    className="w-full px-2 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4F39F6] bg-gray-100"
                  >
                    <option value="" disabled>
                      Select category
                    </option>
                    <option value="Food">Food</option>
                    <option value="Travel">Travel</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Bills">Bills</option>
                  </select>
                </div>

              
                <div>
                  <label
                    htmlFor="description"
                    className="block text-slate-800 mb-1"
                  >
                    Description
                  </label>
                  <input
                    type="text"
                    onChange={(e) => setDescription(e.target.value)}
                    value={description}
                    id="description"
                    placeholder="What did you spend on?"
                    className="w-full px-2 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4F39F6] bg-gray-100"
                  />
                </div>

                
                <div className="flex items-center gap-8 mt-4 col-span-2">
                  <button
                    type="submit"
                    className="px-6 py-2 bg-[#4F39F6] hover:bg-[#3925d8] text-white rounded-lg transition"
                  >
                    {editingId ? "Update Expense" : "+ Add Expense"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      resetForm();
                      setactive(false);
                    }}
                    className="text-gray-600 px-3 py-1.5 hover:bg-gray-300 hover:shadow-2xl rounded-lg hover:text-black"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 py-6">
            
            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex flex-col gap-2">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center">
                <IoWalletOutline className="text-xl text-indigo-600" />
              </div>
              <h6 className="text-gray-500 text-xs font-semibold tracking-wide uppercase">
                Total Spent
              </h6>
              <h3 className="font-bold text-xl">${totalSpent.toFixed(2)}</h3>
              <p className="text-gray-500 text-sm">
                Across {expenses.length} transactions
              </p>
            </div>

            
            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex flex-col gap-2">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
                <IoCalendarOutline className="text-xl text-emerald-600" />
              </div>
              <h6 className="text-gray-500 text-xs font-semibold tracking-wide uppercase">
                This Month
              </h6>
              <h3 className="font-bold text-xl">${monthlySpent.toFixed(2)}</h3>
              <p className="text-gray-500 text-sm">
                {currentMonthExpenses.length} expenses
              </p>
            </div>

           
            <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm flex flex-col gap-2">
              <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center">
                <IoTrendingUpOutline className="text-xl text-orange-600" />
              </div>
              <h6 className="text-gray-500 text-xs font-semibold tracking-wide uppercase">
                Top Category
              </h6>
              <span className="inline-block bg-purple-100 text-purple-700 font-semibold px-3 py-1 rounded-full text-sm w-fit">
                {topCategory}
              </span>
              <p className="text-gray-500 text-sm">
                ${topCategoryAmount.toFixed(2)}
              </p>
            </div>

            
            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex flex-col gap-2">
              <div className="w-10 h-10 rounded-xl bg-pink-100 flex items-center justify-center">
                <IoReceiptOutline className="text-xl text-pink-600" />
              </div>
              <h6 className="text-gray-500 text-xs font-semibold tracking-wide uppercase">
                Avg Per Expense
              </h6>
              <h3 className="font-bold text-xl">
                ${averagePerExpense.toFixed(2)}
              </h3>
              <p className="text-gray-500 text-sm">Per transaction</p>
            </div>
          </div>

          <div className="chart flex sm:flex-col md:flex-row gap-4 py-5">
            
            <div className="bg-white p-4 rounded-xl shadow-sm md:w-[500px]">
              <BarChart width={450} height={250} data={barData}>
                <XAxis dataKey="name" style={{ fontSize: "10px" }} />
                <YAxis style={{ fontSize: "12px" }} />
                <Tooltip />
                <Bar dataKey="value" fill="#86efac" />
              </BarChart>
            </div>

       
            <div className="flex justify-center bg-white p-4 rounded-xl shadow-sm md:w-[450px]">
              <PieChart width={400} height={250}>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  dataKey="value"
                  outerRadius={100}
                  innerRadius={60}
                >
                  {pieData.map((item, index) => (
                    <Cell key={index} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </div>
          </div>

         
          <div className="expense-list bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-8">
            <h3 className="text-lg font-semibold mb-4">Recent Expenses</h3>

            {sortedExpenses.length === 0 ? (
              <p className="text-gray-500 text-sm py-6 text-center">
                Koi expense abhi tak add nahi hua hai.
              </p>
            ) : (
              <div className="flex flex-col gap-2">
                {sortedExpenses.map((exp) => (
                  <div
                    key={exp.id}
                    className="flex items-center justify-between gap-3 border border-gray-100 rounded-xl px-4 py-3 hover:bg-gray-50 transition"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ${
                          categoryColors[exp.category] ||
                          "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {exp.category}
                      </span>
                      <div className="min-w-0">
                        <p className="font-medium text-slate-800 truncate">
                          {exp.description || "No description"}
                        </p>
                        <p className="text-gray-400 text-xs">{exp.date}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 flex-shrink-0">
                      <span className="font-semibold text-slate-800">
                        ${exp.amount.toFixed(2)}
                      </span>
                      <button
                        onClick={() => handleEditExpense(exp)}
                        className="text-gray-500 hover:text-[#4F39F6] cursor-pointer"
                        title="Edit"
                      >
                        <FaPen size={14} />
                      </button>
                      <button
                        onClick={() => handleDeleteExpense(exp.id)}
                        className="text-gray-500 hover:text-red-500 cursor-pointer"
                        title="Delete"
                      >
                        <FaTrash size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>
    </section>
  );
}

export default ExpansesTracker;
