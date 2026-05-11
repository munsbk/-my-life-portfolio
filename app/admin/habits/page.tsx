"use client";

import { useEffect, useMemo, useState } from "react";

type Habit = {
  _id?: string;
  name: string;
  goal: number;
  doneDates: string[];
  startDate: string;
};

const getToday = () => new Date().toISOString().split("T")[0];

export default function HabitsPage() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [habitName, setHabitName] = useState("");
  const [goal, setGoal] = useState(30);
  const [startDate, setStartDate] = useState(getToday());
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [showCompleted, setShowCompleted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const today = getToday();

  const fetchHabits = async () => {
    try {
      setLoading(true);

      const res = await fetch("/api/habits", {
        cache: "no-store",
      });

      if (!res.ok) {
        throw new Error("Failed to fetch habits");
      }

      const data = await res.json();

      setHabits(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
      setHabits([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHabits();
  }, []);

  const completedHabits = useMemo(
    () => habits.filter((habit) => habit.doneDates.length >= habit.goal),
    [habits]
  );

  const activeHabits = useMemo(
    () => habits.filter((habit) => habit.doneDates.length < habit.goal),
    [habits]
  );

  const todayDone = activeHabits.filter((habit) =>
    habit.doneDates.includes(today)
  ).length;

  const addHabit = async () => {
    if (!habitName.trim()) return;

    try {
      setSaving(true);

      const res = await fetch("/api/habits", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: habitName,
          goal: Math.max(goal, 1),
          doneDates: [],
          startDate,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to add habit");
      }

      setHabitName("");
      setGoal(30);
      setStartDate(today);
      await fetchHabits();
    } catch (error) {
      console.error(error);
      alert("Failed to add habit.");
    } finally {
      setSaving(false);
    }
  };

  const updateHabit = async (habit: Habit) => {
    if (!habit._id) return;

    try {
      const res = await fetch("/api/habits", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(habit),
      });

      if (!res.ok) {
        throw new Error("Failed to update habit");
      }

      await fetchHabits();
    } catch (error) {
      console.error(error);
      alert("Failed to update habit.");
    }
  };

  const toggleDate = async (habit: Habit, date: string) => {
    const updatedHabit: Habit = {
      ...habit,
      doneDates: habit.doneDates.includes(date)
        ? habit.doneDates.filter((d) => d !== date)
        : [...habit.doneDates, date],
    };

    await updateHabit(updatedHabit);
  };

  const deleteHabit = async (habitId?: string) => {
    if (!habitId) return;

    try {
      const res = await fetch(`/api/habits?id=${habitId}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Failed to delete habit");
      }

      setDeleteTarget(null);
      await fetchHabits();
    } catch (error) {
      console.error(error);
      alert("Failed to delete habit.");
    }
  };

  const chartData = useMemo(() => {
    return activeHabits.map((habit) => ({
      name: habit.name,
      planned: habit.goal,
      done: habit.doneDates.length,
      percent: Math.min(
        Math.round((habit.doneDates.length / habit.goal) * 100),
        100
      ),
    }));
  }, [activeHabits]);

  const maxChartValue = Math.max(
    1,
    ...chartData.map((item) => Math.max(item.planned, item.done))
  );

  const renderHabitCard = (habit: Habit, completed = false) => {
    const progressPercent = Math.min(
      Math.round((habit.doneDates.length / habit.goal) * 100),
      100
    );

    const isDoneToday = habit.doneDates.includes(today);

    return (
      <div key={habit._id} className="rounded-[1.5rem] bg-white/5 p-5">
        <div className="flex flex-col gap-4 border-b border-white/10 pb-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="text-xl font-black">{habit.name}</h3>

            <p className="mt-2 text-sm text-gray-400">
              Goal: {habit.goal} days • Done: {habit.doneDates.length}/
              {habit.goal}
            </p>

            <p className="mt-1 text-sm text-gray-400">
              Start Date: {habit.startDate || "Not selected"}
            </p>

            <p className="mt-2 text-sm font-bold text-cyan-300">
              Progress: {progressPercent}%
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!completed && (
              <button
                type="button"
                onClick={() => toggleDate(habit, today)}
                className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wide transition ${
                  isDoneToday
                    ? "bg-green-400/15 text-green-300"
                    : "bg-white/10 text-cyan-300 hover:bg-white/20"
                }`}
              >
                {isDoneToday ? "Done Today" : "Mark Today"}
              </button>
            )}

            {completed && (
              <span className="rounded-full bg-green-400/15 px-4 py-2 text-xs font-bold uppercase tracking-wide text-green-300">
                Completed
              </span>
            )}

            {deleteTarget === habit._id ? (
              <div className="flex items-center gap-2 rounded-full border border-red-400/30 bg-red-500/10 px-3 py-2">
                <span className="text-xs font-bold text-red-300">Delete?</span>

                <button
                  type="button"
                  onClick={() => deleteHabit(habit._id)}
                  className="rounded-full bg-red-500/20 px-3 py-1 text-xs font-bold text-red-300 transition hover:bg-red-500/30"
                >
                  Yes
                </button>

                <button
                  type="button"
                  onClick={() => setDeleteTarget(null)}
                  className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-gray-300 transition hover:bg-white/20"
                >
                  No
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setDeleteTarget(habit._id || null)}
                title="More actions"
                className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-black text-gray-400 transition hover:border-red-400/40 hover:text-red-300"
              >
                ⋯
              </button>
            )}
          </div>
        </div>

        <div className="mt-4">
          <div className="h-2 w-full rounded-full bg-white/10">
            <div
              className="h-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <main className="min-h-screen bg-[#050505] px-4 py-16 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-300">
          Admin Panel
        </p>

        <h1 className="mt-4 text-4xl font-black sm:text-5xl">
          Habit Tracker
        </h1>

        <p className="mt-4 max-w-2xl text-gray-300">
          Track active habits privately from the admin panel. Data is saved in
          MongoDB.
        </p>

        <section className="mt-10 grid gap-6 lg:grid-cols-[1fr_1fr_1.2fr]">
          <div className="rounded-[2rem] border border-purple-500/30 bg-[#1d2a3d] p-7 text-center shadow-[0_0_35px_rgba(124,58,237,0.25)]">
            <h2 className="text-4xl font-black text-cyan-300">
              {activeHabits.length}
            </h2>
            <p className="mt-2 text-sm font-semibold text-gray-300">
              Active Habits
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowCompleted(!showCompleted)}
            className="rounded-[2rem] border border-purple-500/30 bg-[#1d2a3d] p-7 text-center shadow-[0_0_35px_rgba(124,58,237,0.25)] transition hover:-translate-y-1 hover:shadow-[0_0_55px_rgba(124,58,237,0.45)]"
          >
            <h2 className="text-4xl font-black text-green-300">
              {completedHabits.length}
            </h2>
            <p className="mt-2 text-sm font-semibold text-gray-300">
              Completed Habits
            </p>
            <p className="mt-2 text-xs text-cyan-300">
              Click to {showCompleted ? "hide" : "view"} list
            </p>
          </button>

          <div className="rounded-[2rem] border border-purple-500/30 bg-[#1d2a3d] p-7 text-center shadow-[0_0_35px_rgba(124,58,237,0.25)]">
            <h2 className="text-4xl font-black text-yellow-300">
              {todayDone}/{activeHabits.length}
            </h2>
            <p className="mt-2 text-sm font-semibold text-gray-300">
              Today's Active Done
            </p>
          </div>
        </section>

        <section className="mt-8 rounded-[2rem] border border-purple-500/30 bg-[#1d2a3d] p-7 shadow-[0_0_35px_rgba(124,58,237,0.25)]">
          <h2 className="text-2xl font-black">Add New Habit</h2>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <input
              value={habitName}
              onChange={(e) => setHabitName(e.target.value)}
              placeholder="Example: Wake up early"
              className="rounded-2xl border border-white/10 bg-white/10 px-5 py-4 text-white outline-none placeholder:text-gray-500 focus:border-cyan-300 md:col-span-2"
            />

            <input
              type="number"
              value={goal}
              onChange={(e) => setGoal(Number(e.target.value))}
              min={1}
              placeholder="Goal days"
              className="rounded-2xl border border-white/10 bg-white/10 px-5 py-4 text-white outline-none focus:border-cyan-300"
            />

            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="rounded-2xl border border-white/10 bg-white/10 px-5 py-4 text-white outline-none focus:border-cyan-300"
            />

            <button
              type="button"
              onClick={addHabit}
              disabled={saving}
              className="rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-4 font-black text-white shadow-lg shadow-purple-900/40 transition hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-60 md:col-span-2"
            >
              {saving ? "Adding..." : "Add Habit"}
            </button>
          </div>
        </section>

        {showCompleted && (
          <section className="mt-8 rounded-[2rem] border border-green-400/30 bg-[#1d2a3d] p-5 shadow-[0_0_35px_rgba(34,197,94,0.18)]">
            <h2 className="mb-5 text-2xl font-black text-green-300">
              Completed Habits
            </h2>

            {completedHabits.length === 0 ? (
              <p className="py-8 text-center text-gray-400">
                No completed habits yet.
              </p>
            ) : (
              <div className="space-y-5">
                {completedHabits.map((habit) => renderHabitCard(habit, true))}
              </div>
            )}
          </section>
        )}

        <section className="mt-8 rounded-[2rem] border border-purple-500/30 bg-[#1d2a3d] p-5 shadow-[0_0_35px_rgba(124,58,237,0.25)]">
          <h2 className="mb-5 text-2xl font-black">Active Habits</h2>

          {loading ? (
            <p className="py-10 text-center text-gray-400">
              Loading habits...
            </p>
          ) : activeHabits.length === 0 ? (
            <p className="py-10 text-center text-gray-400">
              No active habits. Add a new habit or check completed habits.
            </p>
          ) : (
            <div className="space-y-5">
              {activeHabits.map((habit) => renderHabitCard(habit))}
            </div>
          )}
        </section>

        <section className="mt-8 rounded-[2rem] border border-purple-500/30 bg-[#1d2a3d] p-7 shadow-[0_0_35px_rgba(124,58,237,0.25)]">
          <h2 className="text-2xl font-black">Active Habit Progress Chart</h2>

          <p className="mt-3 text-sm text-gray-300">
            Compare planned goal days with completed days for active habits.
          </p>

          <div className="mt-8 space-y-7">
            {chartData.length === 0 ? (
              <p className="text-gray-400">No active chart data yet.</p>
            ) : (
              chartData.map((item) => (
                <div key={item.name}>
                  <div className="mb-3 flex items-center justify-between gap-4">
                    <p className="font-bold text-white">{item.name}</p>
                    <p className="text-sm text-cyan-300">
                      {item.done}/{item.planned} days • {item.percent}%
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="grid grid-cols-[80px_1fr] items-center gap-3">
                      <span className="text-xs font-bold text-cyan-300">
                        Planned
                      </span>
                      <div className="h-4 rounded-full bg-white/10">
                        <div
                          className="h-4 rounded-full bg-cyan-400"
                          style={{
                            width: `${(item.planned / maxChartValue) * 100}%`,
                          }}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-[80px_1fr] items-center gap-3">
                      <span className="text-xs font-bold text-green-300">
                        Done
                      </span>
                      <div className="h-4 rounded-full bg-white/10">
                        <div
                          className="h-4 rounded-full bg-green-400"
                          style={{
                            width: `${(item.done / maxChartValue) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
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