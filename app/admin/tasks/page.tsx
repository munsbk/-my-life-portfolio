"use client";

import { useEffect, useMemo, useState } from "react";

type TargetType = "daily" | "weekly" | "monthly" | "yearly";
type Difficulty = "easy" | "medium" | "hard" | "boss";
type Priority = "low" | "medium" | "high" | "urgent";
type Status = "not-started" | "in-progress" | "completed" | "paused";

type Task = {
  _id?: string;
  title: string;
  category: string;
  targetType: TargetType;
  difficulty: Difficulty;
  priority: Priority;
  status: Status;
  xp: number;
  progress: number;
  dueDate: string;
  notes: string;
  createdAt?: string;
};

const difficultyXP: Record<Difficulty, number> = {
  easy: 10,
  medium: 25,
  hard: 50,
  boss: 100,
};

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Study");
  const [targetType, setTargetType] = useState<TargetType>("daily");
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");
  const [priority, setPriority] = useState<Priority>("medium");
  const [dueDate, setDueDate] = useState("");
  const [notes, setNotes] = useState("");
  const [reflection, setReflection] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const fetchTasks = async () => {
    try {
      setLoading(true);

      const res = await fetch("/api/tasks", {
        cache: "no-store",
      });

      if (!res.ok) {
        throw new Error("Failed to fetch tasks");
      }

      const data = await res.json();

      setTasks(Array.isArray(data.tasks) ? data.tasks : []);
      setReflection(data.reflection || "");
    } catch (error) {
      console.error(error);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!title.trim()) return;

    try {
      setSaving(true);

      const res = await fetch("/api/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          category,
          targetType,
          difficulty,
          priority,
          status: "not-started",
          xp: difficultyXP[difficulty],
          progress: 0,
          dueDate,
          notes,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to create task");
      }

      setTitle("");
      setDueDate("");
      setNotes("");

      await fetchTasks();
    } catch (error) {
      console.error(error);
      alert("Failed to create task.");
    } finally {
      setSaving(false);
    }
  };

  const updateTask = async (task: Task) => {
    if (!task._id) return;

    try {
      const res = await fetch("/api/tasks", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(task),
      });

      if (!res.ok) {
        throw new Error("Failed to update task");
      }

      await fetchTasks();
    } catch (error) {
      console.error(error);
      alert("Failed to update task.");
    }
  };

  const deleteTask = async (id?: string) => {
    if (!id) return;

    try {
      const res = await fetch(`/api/tasks?id=${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Failed to delete task");
      }

      await fetchTasks();
    } catch (error) {
      console.error(error);
      alert("Failed to delete task.");
    }
  };

  const updateStatus = async (task: Task, status: Status) => {
    await updateTask({
      ...task,
      status,
      progress: status === "completed" ? 100 : task.progress,
    });
  };

  const updateProgress = async (task: Task, progress: number) => {
    await updateTask({
      ...task,
      progress,
      status: progress === 100 ? "completed" : "in-progress",
    });
  };

  const saveReflection = async (value: string) => {
    try {
      await fetch("/api/tasks", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: "daily_reflection",
          reflection: value,
        }),
      });
    } catch (error) {
      console.error(error);
    }
  };

  const dailyTasks = tasks.filter((task) => task.targetType === "daily");
  const weeklyTasks = tasks.filter((task) => task.targetType === "weekly");
  const monthlyTasks = tasks.filter((task) => task.targetType === "monthly");
  const yearlyTasks = tasks.filter((task) => task.targetType === "yearly");

  const completedTasks = tasks.filter((task) => task.status === "completed");

  const completedDaily = dailyTasks.filter(
    (task) => task.status === "completed"
  ).length;

  const completedWeekly = weeklyTasks.filter(
    (task) => task.status === "completed"
  ).length;

  const completedMonthly = monthlyTasks.filter(
    (task) => task.status === "completed"
  ).length;

  const completedYearly = yearlyTasks.filter(
    (task) => task.status === "completed"
  ).length;

  const totalXP = completedTasks.reduce(
    (sum, task) => sum + Number(task.xp || 0),
    0
  );

  const level = Math.floor(totalXP / 100) + 1;
  const levelProgress = totalXP % 100;

  const progress = (list: Task[]) => {
    if (list.length === 0) return 0;

    return Math.round(
      (list.filter((task) => task.status === "completed").length /
        list.length) *
        100
    );
  };

  const todayFocus = useMemo(() => {
    return [...tasks]
      .filter((task) => task.status !== "completed")
      .sort((a, b) => {
        const priorityOrder: Record<Priority, number> = {
          urgent: 4,
          high: 3,
          medium: 2,
          low: 1,
        };

        return priorityOrder[b.priority] - priorityOrder[a.priority];
      })
      .slice(0, 3);
  }, [tasks]);

  const renderTasks = (list: Task[]) => {
    if (list.length === 0) {
      return <p className="text-sm text-gray-400">No quests added yet.</p>;
    }

    return (
      <div className="space-y-4">
        {list.map((task) => (
          <div
            key={task._id}
            className="rounded-2xl border border-gray-800 bg-gray-950 p-5"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <p
                  className={`text-lg font-semibold ${
                    task.status === "completed"
                      ? "text-gray-500 line-through"
                      : "text-white"
                  }`}
                >
                  {task.title}
                </p>

                <div className="mt-3 flex flex-wrap gap-2 text-sm">
                  <span className="rounded-full bg-gray-800 px-3 py-1 text-gray-300">
                    {task.category}
                  </span>

                  <span className="rounded-full bg-gray-800 px-3 py-1 text-gray-300">
                    {task.difficulty}
                  </span>

                  <span className="rounded-full bg-gray-800 px-3 py-1 text-gray-300">
                    Priority: {task.priority}
                  </span>

                  <span className="rounded-full bg-white px-3 py-1 text-black">
                    {task.xp} XP
                  </span>
                </div>

                {task.dueDate && (
                  <p className="mt-3 text-sm text-gray-400">
                    Due: {task.dueDate}
                  </p>
                )}

                {task.notes && (
                  <p className="mt-2 text-sm text-gray-400">
                    Note: {task.notes}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => deleteTask(task._id)}
                className="rounded-xl bg-red-500 px-4 py-2 text-sm font-medium text-white"
              >
                Delete
              </button>
            </div>

            <div className="mt-5">
              <div className="mb-2 flex justify-between text-sm text-gray-400">
                <span>Progress</span>
                <span>{task.progress ?? 0}%</span>
              </div>

              <input
                type="range"
                min="0"
                max="100"
                value={task.progress ?? 0}
                onChange={(e) => updateProgress(task, Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div className="mt-4">
              <select
                value={task.status ?? "not-started"}
                onChange={(e) =>
                  updateStatus(task, e.target.value as Status)
                }
                className="rounded-xl border border-gray-700 bg-black px-4 py-2 text-sm"
              >
                <option value="not-started">Not Started</option>
                <option value="in-progress">In Progress</option>
                <option value="paused">Paused</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <main className="min-h-screen bg-black px-6 py-12 text-white">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-5xl font-black">Life Quest Dashboard</h1>

        <p className="mt-4 max-w-2xl text-lg text-gray-400">
          Build your life like a game: daily quests, weekly missions, monthly
          goals, and yearly campaigns.
        </p>

        {loading && (
          <p className="mt-6 rounded-2xl border border-cyan-300/30 bg-cyan-300/10 px-5 py-3 text-sm font-semibold text-cyan-300">
            Loading tasks...
          </p>
        )}

        <div className="mt-10 grid gap-4 md:grid-cols-6">
          <StatCard label="Total XP" value={totalXP} />
          <StatCard label="Level" value={level} />
          <StatCard label="Daily Done" value={`${completedDaily}/${dailyTasks.length}`} />
          <StatCard label="Weekly Done" value={`${completedWeekly}/${weeklyTasks.length}`} />
          <StatCard label="Monthly Done" value={`${completedMonthly}/${monthlyTasks.length}`} />
          <StatCard label="Yearly Done" value={`${completedYearly}/${yearlyTasks.length}`} />
        </div>

        <div className="mt-6 rounded-3xl border border-gray-800 bg-gray-950 p-6">
          <p className="text-sm text-gray-400">Next Level Progress</p>

          <div className="mt-4 h-4 overflow-hidden rounded-full bg-gray-800">
            <div
              className="h-full rounded-full bg-white"
              style={{ width: `${levelProgress}%` }}
            />
          </div>

          <p className="mt-3 text-sm text-gray-400">{levelProgress}/100 XP</p>
        </div>

        <section className="mt-10 rounded-3xl border border-yellow-700 bg-yellow-950/30 p-6">
          <h2 className="text-3xl font-bold">Today's Focus</h2>

          <div className="mt-5 space-y-3">
            {todayFocus.length === 0 ? (
              <p className="text-gray-400">No active focus tasks.</p>
            ) : (
              todayFocus.map((task, index) => (
                <div
                  key={task._id}
                  className="rounded-2xl border border-yellow-700/50 bg-black p-4"
                >
                  <p className="font-semibold">
                    {index + 1}. {task.title}
                  </p>

                  <p className="mt-1 text-sm text-gray-400">
                    {task.category} · {task.priority} priority · {task.xp} XP
                  </p>
                </div>
              ))
            )}
          </div>
        </section>

        <div className="mt-10 rounded-3xl border border-gray-800 bg-gray-950 p-6">
          <h2 className="text-3xl font-bold">Add New Quest</h2>

          <div className="mt-6 grid gap-4 md:grid-cols-5">
            <input
              type="text"
              placeholder="Enter your quest..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="rounded-2xl border border-gray-700 bg-black px-4 py-3 outline-none focus:border-white md:col-span-2"
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-2xl border border-gray-700 bg-black px-4 py-3"
            >
              <option>Study</option>
              <option>Coding</option>
              <option>Health</option>
              <option>Career</option>
              <option>Personal</option>
              <option>Spiritual</option>
            </select>

            <select
              value={targetType}
              onChange={(e) => setTargetType(e.target.value as TargetType)}
              className="rounded-2xl border border-gray-700 bg-black px-4 py-3"
            >
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
              <option value="yearly">Yearly</option>
            </select>

            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as Difficulty)}
              className="rounded-2xl border border-gray-700 bg-black px-4 py-3"
            >
              <option value="easy">Easy - 10 XP</option>
              <option value="medium">Medium - 25 XP</option>
              <option value="hard">Hard - 50 XP</option>
              <option value="boss">Boss - 100 XP</option>
            </select>

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
              className="rounded-2xl border border-gray-700 bg-black px-4 py-3"
            >
              <option value="low">Low Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="high">High Priority</option>
              <option value="urgent">Urgent Priority</option>
            </select>

            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="rounded-2xl border border-gray-700 bg-black px-4 py-3"
            />

            <textarea
              placeholder="Add notes..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="rounded-2xl border border-gray-700 bg-black px-4 py-3 outline-none focus:border-white md:col-span-4"
            />
          </div>

          <button
            type="button"
            onClick={addTask}
            disabled={saving}
            className="mt-6 rounded-2xl bg-white px-6 py-3 font-bold text-black disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? "Adding..." : "Add Quest"}
          </button>
        </div>

        <TaskSection title="Daily Quests" progressValue={progress(dailyTasks)}>
          {renderTasks(dailyTasks)}
        </TaskSection>

        <TaskSection title="Weekly Missions" progressValue={progress(weeklyTasks)}>
          {renderTasks(weeklyTasks)}
        </TaskSection>

        <TaskSection title="Monthly Missions" progressValue={progress(monthlyTasks)}>
          {renderTasks(monthlyTasks)}
        </TaskSection>

        <TaskSection title="Yearly Campaigns" progressValue={progress(yearlyTasks)}>
          {renderTasks(yearlyTasks)}
        </TaskSection>

        <section className="mt-10 rounded-3xl border border-gray-800 bg-gray-950 p-6">
          <h2 className="text-3xl font-bold">Daily Reflection</h2>

          <textarea
            value={reflection}
            onChange={(e) => setReflection(e.target.value)}
            onBlur={(e) => saveReflection(e.target.value)}
            placeholder="What went well today? What blocked you? What will you improve tomorrow?"
            className="mt-5 min-h-36 w-full rounded-2xl border border-gray-700 bg-black px-4 py-3 outline-none focus:border-white"
          />
        </section>
      </div>
    </main>
  );
}

function StatCard({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="rounded-3xl border border-gray-800 bg-gray-950 p-5">
      <p className="text-sm text-gray-400">{label}</p>
      <h2 className="mt-2 text-3xl font-black">{value}</h2>
    </div>
  );
}

function TaskSection({
  title,
  progressValue,
  children,
}: {
  title: string;
  progressValue: number;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-10 rounded-3xl border border-gray-800 bg-gray-900 p-6">
      <div className="mb-6 flex justify-between">
        <h2 className="text-3xl font-bold">{title}</h2>
        <p className="text-gray-400">Progress: {progressValue}%</p>
      </div>

      {children}
    </section>
  );
}