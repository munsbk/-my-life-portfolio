"use client";

import { useEffect, useMemo, useState } from "react";

type Transaction = {
  _id?: string;
  title: string;
  amount: number;
  type: "income" | "expense";
  category: string;
  date: string;
};

const FALLBACK_KRW_TO_BDT = 0.083;

const expenseCategories = [
  "Rent / Housing",
  "Utilities",
  "Internet / Mobile",
  "Groceries",
  "Dining Out",
  "Snacks / Coffee",
  "Public Transport",
  "Fuel",
  "Ride / Taxi",
  "Shopping",
  "Entertainment",
  "Subscriptions",
  "Medicine",
  "Doctor / Hospital",
  "Fitness / Gym",
  "Books",
  "Courses",
  "Software / Tools",
  "Office Expenses",
  "Equipment",
  "Family Support",
  "Gifts / Donations",
  "Other",
];

const incomeCategories = [
  "Salary",
  "Freelance",
  "Business",
  "Investment Return",
  "Gift / Bonus",
  "Other",
];

const colors = [
  "#22d3ee",
  "#a78bfa",
  "#facc15",
  "#fb7185",
  "#4ade80",
  "#60a5fa",
  "#f97316",
  "#c084fc",
];

const colorClasses = [
  "bg-cyan-300",
  "bg-purple-300",
  "bg-yellow-300",
  "bg-rose-300",
  "bg-green-300",
  "bg-blue-300",
  "bg-orange-300",
  "bg-fuchsia-300",
];

const getToday = () => new Date().toISOString().split("T")[0];
const getCurrentMonth = () => new Date().toISOString().slice(0, 7);

const formatKRW = (amount: number) =>
  `₩${Math.round(amount).toLocaleString()}`;

const formatBDT = (amount: number, rate: number) =>
  `৳${(amount * rate).toLocaleString(undefined, {
    maximumFractionDigits: 2,
  })}`;

export default function FinancePage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"income" | "expense">("expense");
  const [category, setCategory] = useState(expenseCategories[0]);
  const [customCategory, setCustomCategory] = useState("");
  const [date, setDate] = useState(getToday());
  const [monthlyBudget, setMonthlyBudget] = useState("0");
  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonth());
  const [krwToBdt, setKrwToBdt] = useState(FALLBACK_KRW_TO_BDT);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [budgetSaving, setBudgetSaving] = useState(false);

  const today = getToday();

  const selectedCategories =
    type === "expense" ? expenseCategories : incomeCategories;

  const fetchFinanceData = async () => {
    try {
      setLoading(true);

      const res = await fetch("/api/finance", {
        cache: "no-store",
      });

      if (!res.ok) {
        throw new Error("Failed to fetch finance data");
      }

      const data = await res.json();

      setTransactions(Array.isArray(data.transactions) ? data.transactions : []);
      setMonthlyBudget(data.monthlyBudget || "0");
    } catch (error) {
      console.error(error);
      setTransactions([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFinanceData();
  }, []);

  useEffect(() => {
    const fetchRate = async () => {
      try {
        const res = await fetch(
          "https://api.frankfurter.dev/v1/latest?base=KRW&symbols=BDT"
        );

        const data = await res.json();

        if (data?.rates?.BDT) {
          setKrwToBdt(data.rates.BDT);
        }
      } catch {
        setKrwToBdt(FALLBACK_KRW_TO_BDT);
      }
    };

    fetchRate();
  }, []);

  const todayTransactions = transactions.filter((item) => item.date === today);

  const monthTransactions = transactions.filter((item) =>
    item.date?.startsWith(selectedMonth)
  );

  const todayIncome = todayTransactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const todayExpense = todayTransactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const monthIncome = monthTransactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const monthExpense = monthTransactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const budgetLeft = Number(monthlyBudget || 0) - monthExpense;

  const addTransaction = async () => {
    if (!title.trim() || !amount) return;

    const finalCategory =
      category === "Other" ? customCategory.trim() || "Other" : category;

    try {
      setSaving(true);

      const res = await fetch("/api/finance", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          amount: Number(amount),
          type,
          category: finalCategory,
          date,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to save transaction");
      }

      setTitle("");
      setAmount("");
      setType("expense");
      setCategory(expenseCategories[0]);
      setCustomCategory("");
      setDate(today);

      await fetchFinanceData();
    } catch (error) {
      console.error(error);
      alert("Failed to save transaction.");
    } finally {
      setSaving(false);
    }
  };

  const saveMonthlyBudget = async (value: string) => {
    try {
      setBudgetSaving(true);

      const res = await fetch("/api/finance", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ monthlyBudget: value }),
      });

      if (!res.ok) {
        throw new Error("Failed to update monthly budget");
      }
    } catch (error) {
      console.error(error);
      alert("Failed to update monthly budget.");
    } finally {
      setBudgetSaving(false);
    }
  };

  const deleteTransaction = async (id?: string) => {
    if (!id) return;

    try {
      const res = await fetch(`/api/finance?id=${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Failed to delete transaction");
      }

      setDeleteTarget(null);
      await fetchFinanceData();
    } catch (error) {
      console.error(error);
      alert("Failed to delete transaction.");
    }
  };

  const expenseCategoryBreakdown = useMemo(() => {
    const data: Record<string, number> = {};

    monthTransactions
      .filter((item) => item.type === "expense")
      .forEach((item) => {
        data[item.category] = (data[item.category] || 0) + Number(item.amount);
      });

    return Object.entries(data).sort((a, b) => b[1] - a[1]);
  }, [monthTransactions]);

  const incomeCategoryBreakdown = useMemo(() => {
    const data: Record<string, number> = {};

    monthTransactions
      .filter((item) => item.type === "income")
      .forEach((item) => {
        data[item.category] = (data[item.category] || 0) + Number(item.amount);
      });

    return Object.entries(data).sort((a, b) => b[1] - a[1]);
  }, [monthTransactions]);

  const dailyBreakdown = useMemo(() => {
    const data: Record<string, { income: number; expense: number }> = {};

    monthTransactions.forEach((item) => {
      const day = item.date?.split("-")[2] || "00";

      if (!data[day]) data[day] = { income: 0, expense: 0 };
      data[day][item.type] += Number(item.amount || 0);
    });

    return Object.entries(data).sort(([a], [b]) => Number(a) - Number(b));
  }, [monthTransactions]);

  const maxDailyValue = Math.max(
    1,
    ...dailyBreakdown.map(([, data]) => Math.max(data.income, data.expense))
  );

  const exportMonthlyCSV = () => {
    const rows = [
      ["Date", "Type", "Title", "Category", "Amount KRW", "Approx BDT"],
      ...monthTransactions.map((item) => [
        item.date,
        item.type,
        item.title,
        item.category,
        item.amount,
        (item.amount * krwToBdt).toFixed(2),
      ]),
    ];

    const csvContent = rows.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `finance-${selectedMonth}.csv`;
    link.click();

    URL.revokeObjectURL(url);
  };

  const PieChartCard = ({
    title,
    data,
    emptyText,
    accent,
  }: {
    title: string;
    data: [string, number][];
    emptyText: string;
    accent: "income" | "expense";
  }) => {
    const total = data.reduce((sum, [, value]) => sum + value, 0);

    return (
      <div className="rounded-[2rem] border border-purple-500/30 bg-[#1d2a3d] p-7 shadow-[0_0_35px_rgba(124,58,237,0.25)]">
        <h2 className="text-2xl font-black">{title}</h2>

        {data.length === 0 ? (
          <p className="mt-6 text-gray-400">{emptyText}</p>
        ) : (
          <>
            <div
              className="mx-auto mt-8 h-60 w-60 rounded-full"
              style={{
                background: `conic-gradient(${data
                  .map(([_, value], index) => {
                    const start =
                      data
                        .slice(0, index)
                        .reduce((sum, [, v]) => sum + v, 0) / total;

                    const end =
                      data
                        .slice(0, index + 1)
                        .reduce((sum, [, v]) => sum + v, 0) / total;

                    return `${colors[index % colors.length]} ${
                      start * 100
                    }% ${end * 100}%`;
                  })
                  .join(", ")})`,
              }}
            />

            <div className="mt-8 space-y-3">
              {data.map(([name, value], index) => {
                const percent = Math.round((value / total) * 100);

                return (
                  <div
                    key={name}
                    className="flex items-center justify-between gap-4 rounded-2xl bg-white/5 p-4"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`h-3 w-3 rounded-full ${
                          colorClasses[index % colorClasses.length]
                        }`}
                      />

                      <p className="font-bold">{name}</p>
                    </div>

                    <div className="text-right">
                      <p
                        className={`font-black ${
                          accent === "income"
                            ? "text-green-300"
                            : "text-red-300"
                        }`}
                      >
                        {formatKRW(value)}
                      </p>

                      <p className="text-xs text-gray-400">
                        {percent}% • ≈ {formatBDT(value, krwToBdt)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    );
  };

  const summaryCards = [
    ["Today Income", todayIncome, "text-green-300"],
    ["Today Expense", todayExpense, "text-red-300"],
    ["Month Income", monthIncome, "text-cyan-300"],
    ["Month Expense", monthExpense, "text-yellow-300"],
    [
      "Budget Left",
      budgetLeft,
      budgetLeft >= 0 ? "text-green-300" : "text-red-300",
    ],
  ] as const;

  return (
    <main className="min-h-screen bg-[#050505] px-4 py-16 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-300">
          Admin Panel
        </p>

        <h1 className="mt-4 text-4xl font-black sm:text-5xl">
          Finance Tracker
        </h1>

        <p className="mt-4 max-w-2xl text-gray-300">
          Track daily income and expenses in Korean Won, with approximate BDT
          conversion and category analytics.
        </p>

        <p className="mt-3 text-sm text-gray-400">
          Live rate: 1 KRW ≈ ৳{krwToBdt.toFixed(4)}
        </p>

        {loading && (
          <p className="mt-6 rounded-2xl border border-cyan-300/30 bg-cyan-300/10 px-5 py-3 text-sm font-semibold text-cyan-300">
            Loading finance data...
          </p>
        )}

        {/* SUMMARY */}
        <section className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {summaryCards.map(([label, value, color]) => (
            <div
              key={label}
              className="rounded-[2rem] border border-purple-500/30 bg-[#1d2a3d] p-6 text-center shadow-[0_0_35px_rgba(124,58,237,0.25)]"
            >
              <h2 className={`text-3xl font-black ${color}`}>
                {formatKRW(Number(value))}
              </h2>

              <p className="mt-1 text-xs text-gray-400">
                ≈ {formatBDT(Number(value), krwToBdt)}
              </p>

              <p className="mt-2 text-sm font-semibold text-gray-300">
                {label}
              </p>
            </div>
          ))}
        </section>

        {/* ADD TRANSACTION */}
        <section className="mt-8 rounded-[2rem] border border-purple-500/30 bg-[#1d2a3d] p-7 shadow-[0_0_35px_rgba(124,58,237,0.25)]">
          <h2 className="text-2xl font-black">Add Income / Expense</h2>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Title"
              className="rounded-2xl border border-white/10 bg-white/10 px-5 py-4 outline-none focus:border-cyan-300 lg:col-span-2"
            />

            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Amount in KRW"
              className="rounded-2xl border border-white/10 bg-white/10 px-5 py-4 outline-none focus:border-cyan-300"
            />

            <select
              value={type}
              onChange={(e) => {
                const nextType = e.target.value as "income" | "expense";
                setType(nextType);
                setCategory(
                  nextType === "expense"
                    ? expenseCategories[0]
                    : incomeCategories[0]
                );
                setCustomCategory("");
              }}
              className="rounded-2xl border border-white/10 bg-[#334155] px-5 py-4 outline-none focus:border-cyan-300"
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-2xl border border-white/10 bg-[#334155] px-5 py-4 outline-none focus:border-cyan-300"
            >
              {selectedCategories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="rounded-2xl border border-white/10 bg-white/10 px-5 py-4 outline-none focus:border-cyan-300"
            />

            {category === "Other" && (
              <input
                value={customCategory}
                onChange={(e) => setCustomCategory(e.target.value)}
                placeholder="Custom category"
                className="rounded-2xl border border-white/10 bg-white/10 px-5 py-4 outline-none focus:border-cyan-300 lg:col-span-6"
              />
            )}

            <button
              type="button"
              onClick={addTransaction}
              disabled={saving}
              className="rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-4 font-black shadow-lg shadow-purple-900/40 transition hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-60 lg:col-span-6"
            >
              {saving ? "Adding..." : "Add Transaction"}
            </button>
          </div>
        </section>

        {/* BUDGET + EXPORT */}
        <section className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-purple-500/30 bg-[#1d2a3d] p-7 shadow-[0_0_35px_rgba(124,58,237,0.25)]">
            <h2 className="text-2xl font-black">Monthly Budget</h2>

            <input
              type="number"
              value={monthlyBudget}
              onChange={(e) => setMonthlyBudget(e.target.value)}
              onBlur={(e) => saveMonthlyBudget(e.target.value)}
              placeholder="Monthly budget in KRW"
              className="mt-5 w-full rounded-2xl border border-white/10 bg-white/10 px-5 py-4 outline-none focus:border-cyan-300"
            />

            <p className="mt-3 text-sm text-gray-400">
              Budget: {formatKRW(Number(monthlyBudget || 0))} ≈{" "}
              {formatBDT(Number(monthlyBudget || 0), krwToBdt)}
            </p>

            <p className="mt-2 text-xs text-cyan-300">
              {budgetSaving ? "Saving budget..." : "Budget saves after leaving the input."}
            </p>
          </div>

          <div className="rounded-[2rem] border border-purple-500/30 bg-[#1d2a3d] p-7 shadow-[0_0_35px_rgba(124,58,237,0.25)]">
            <h2 className="text-2xl font-black">Export Monthly Data</h2>

            <div className="mt-5 flex gap-4">
              <input
                type="month"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-white/10 px-5 py-4 outline-none focus:border-cyan-300"
              />

              <button
                type="button"
                onClick={exportMonthlyCSV}
                className="rounded-2xl bg-cyan-300 px-6 py-4 font-black text-black transition hover:bg-cyan-200"
              >
                Export
              </button>
            </div>
          </div>
        </section>

        {/* PIE CHARTS */}
        <section className="mt-8 grid gap-6 lg:grid-cols-2">
          <PieChartCard
            title="Expense Pie by Category"
            data={expenseCategoryBreakdown}
            emptyText="No expense category data yet."
            accent="expense"
          />

          <PieChartCard
            title="Income Pie by Category"
            data={incomeCategoryBreakdown}
            emptyText="No income category data yet."
            accent="income"
          />
        </section>

        {/* MONTHLY BREAKDOWN */}
        <section className="mt-8 rounded-[2rem] border border-purple-500/30 bg-[#1d2a3d] p-7 shadow-[0_0_35px_rgba(124,58,237,0.25)]">
          <h2 className="text-2xl font-black">Monthly Spending Breakdown</h2>

          <p className="mt-3 text-sm text-gray-300">
            Daily income vs expense for the selected month.
          </p>

          <div className="mt-8 space-y-6">
            {dailyBreakdown.length === 0 ? (
              <p className="text-gray-400">No monthly data yet.</p>
            ) : (
              dailyBreakdown.map(([day, data]) => (
                <div key={day}>
                  <p className="mb-2 font-bold text-white">Day {day}</p>

                  <div className="space-y-2">
                    <div className="grid grid-cols-[80px_1fr_110px] items-center gap-3">
                      <span className="text-xs font-bold text-green-300">
                        Income
                      </span>

                      <div className="h-4 rounded-full bg-white/10">
                        <div
                          className="h-4 rounded-full bg-green-400"
                          style={{
                            width: `${(data.income / maxDailyValue) * 100}%`,
                          }}
                        />
                      </div>

                      <p className="text-right text-xs text-gray-400">
                        {formatKRW(data.income)}
                      </p>
                    </div>

                    <div className="grid grid-cols-[80px_1fr_110px] items-center gap-3">
                      <span className="text-xs font-bold text-red-300">
                        Expense
                      </span>

                      <div className="h-4 rounded-full bg-white/10">
                        <div
                          className="h-4 rounded-full bg-red-400"
                          style={{
                            width: `${(data.expense / maxDailyValue) * 100}%`,
                          }}
                        />
                      </div>

                      <p className="text-right text-xs text-gray-400">
                        {formatKRW(data.expense)}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* TODAY TRANSACTION LIST ONLY */}
        <section className="mt-8 rounded-[2rem] border border-purple-500/30 bg-[#1d2a3d] p-7 shadow-[0_0_35px_rgba(124,58,237,0.25)]">
          <h2 className="text-2xl font-black">Today's Logs</h2>

          <p className="mt-3 text-sm text-gray-300">
            This list shows only today's income and expense logs.
          </p>

          <div className="mt-6 space-y-4">
            {todayTransactions.length === 0 ? (
              <p className="text-gray-400">No logs added today.</p>
            ) : (
              todayTransactions.map((item) => (
                <div
                  key={item._id || item.title}
                  className="flex flex-col gap-4 rounded-2xl bg-white/5 p-5 md:flex-row md:items-center md:justify-between"
                >
                  <div>
                    <h3 className="font-black">{item.title}</h3>

                    <p className="mt-1 text-sm text-gray-400">
                      {item.date} • {item.category} • {item.type}
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p
                        className={`text-lg font-black ${
                          item.type === "income"
                            ? "text-green-300"
                            : "text-red-300"
                        }`}
                      >
                        {item.type === "income" ? "+" : "-"}
                        {formatKRW(item.amount)}
                      </p>

                      <p className="text-xs text-gray-400">
                        ≈ {formatBDT(item.amount, krwToBdt)}
                      </p>
                    </div>

                    {deleteTarget === item._id ? (
                      <div className="flex items-center gap-2 rounded-full border border-red-400/30 bg-red-500/10 px-3 py-2">
                        <span className="text-xs font-bold text-red-300">
                          Delete?
                        </span>

                        <button
                          type="button"
                          onClick={() => deleteTransaction(item._id)}
                          className="rounded-full bg-red-500/20 px-3 py-1 text-xs font-bold text-red-300 hover:bg-red-500/30"
                        >
                          Yes
                        </button>

                        <button
                          type="button"
                          onClick={() => setDeleteTarget(null)}
                          className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-gray-300 hover:bg-white/20"
                        >
                          No
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(item._id || null)}
                        title="More actions"
                        className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-black text-gray-400 transition hover:border-red-400/40 hover:text-red-300"
                      >
                        ⋯
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </main>
  );
}