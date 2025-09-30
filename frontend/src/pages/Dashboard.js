import { useEffect, useState, useCallback } from "react";
import api from "../lib/api";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ title: "", description: "" });
  const [q, setQ] = useState("");
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [loadingTasks, setLoadingTasks] = useState(true);
  const navigate = useNavigate();

  const fetchProfile = useCallback(async () => {
    try {
      setLoadingProfile(true);
      const res = await api.get("/api/profile");
      setProfile(res.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingProfile(false);
    }
  }, []);

  const fetchTasks = useCallback(async () => {
    try {
      setLoadingTasks(true);
      const res = await api.get("/api/tasks", { params: { q } });
      setTasks(res.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingTasks(false);
    }
  }, [q]);

  useEffect(() => {
    fetchProfile();
    fetchTasks();
  }, [fetchProfile, fetchTasks]);

  async function addTask(e) {
    e.preventDefault();
    try {
      const res = await api.post("/api/tasks", form);
      setTasks([res.data, ...tasks]);
      setForm({ title: "", description: "" });
    } catch (e) {
      console.error(e);
    }
  }

  async function deleteTask(id) {
    try {
      await api.delete(`/api/tasks/${id}`);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (e) {
      console.error(e);
    }
  }

  async function updateStatus(id, status) {
    try {
      const res = await api.put(`/api/tasks/${id}`, { status });
      setTasks((prev) => prev.map((t) => (t.id === id ? res.data : t)));
    } catch (e) {
      console.error(e);
    }
  }

  function logout() {
    Cookies.remove("token");
    navigate("/login");
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-slate-50 to-white overflow-hidden">
      <div className="pointer-events-none absolute inset-0 ">
        <div className="w-full h-full  bg-gradient-to-tl from-zinc-500 via-stone-600 to-zinc-900  " />
      </div>
      <div className="relative max-w-5xl mx-auto p-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <div className="text-xs uppercase tracking-widest text-slate-100">Your workspace</div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-300 to-slate-600">Dashboard</h1>
          </div>
          <div className="flex items-center gap-3">
            {loadingProfile ? (
              <div className="w-8 h-8 rounded-full bg-slate-200 animate-pulse" />
            ) : (
              <div className="w-9 h-9 rounded-full bg-slate-600 text-white flex items-center justify-center text-sm font-semibold">
                {profile?.name ? profile.name.split(" ").map(n => n[0]).slice(0,2).join("") : "U"}
              </div>
            )}
            <div className="hidden sm:block text-md text-slate-400">{profile?.name}</div>
            <button
              onClick={logout}
              className="inline-flex items-center gap-2 bg-rose-400 hover:bg-rose-600 text-white px-3 py-2 rounded-lg shadow-sm"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Add Task */}
        <form onSubmit={addTask} className="space-y-3 mb-8 bg-transparent  border rounded-xl p-4 shadow-sm">
          <div className="grid gap-3 md:grid-cols-2">
            <input
              type="text"
              placeholder="Task title"
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-transparent text-slate-100"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
            <select
              className="w-full p-3 border rounded-lg bg-transparent text-slate-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={form.status || "todo"}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              <option value="todo" className="bg-stone-600 text-slate-50">todo</option>
              <option value="in-progress" className="bg-stone-600 text-slate-50">in-progress</option>
              <option value="done" className="bg-stone-600 text-slate-50">done</option>
            </select>
          </div>
          <textarea
            placeholder="Description"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-transparent text-slate-100"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows={3}
          />
          <div className="flex items-center justify-end">
            <button className="inline-flex items-center gap-2 bg-stone-700 hover:bg-stone-900 text-white px-5 py-2.5 rounded-lg shadow-sm">
              Add Task
            </button>
          </div>
        </form>

        {/* Welcome */}
        <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-xl md:text-2xl font-semibold  bg-clip-text text-transparent bg-gradient-to-r from-slate-300 to-slate-600">Welcome{profile?.name ? `, ${profile.name}` : ""}</h2>
            <p className="text-slate-100">Track and manage your tasks efficiently</p>
          </div>
        </div>

      {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="rounded-xl border p-5 bg-transparent shadow-sm hover:shadow-md transition-shadow">
            <div className="text-sm text-slate-50">Total</div>
            <div className="text-2xl font-bold text-slate-400">{tasks.length}</div>
          </div>
          <div className="rounded-xl border p-5 bg-transparent shadow-sm hover:shadow-md transition-shadow">
            <div className="text-sm text-slate-50">In Progress</div>
            <div className="text-2xl font-bold text-slate-400">{tasks.filter(t => t.status === 'in-progress').length}</div>
          </div>
          <div className="rounded-xl border p-5 bg-transparent shadow-sm hover:shadow-md transition-shadow">
            <div className="text-sm text-slate-50">Done</div>
            <div className="text-2xl font-bold text-slate-400">{tasks.filter(t => t.status === 'done').length}</div>
          </div>
        </div>

      {/* Search */}
        <div className="mb-8 flex gap-2">
          <input
            type="text"
            placeholder="Search tasks..."
            className="flex-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-transparent text-slate-50"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                fetchTasks();
              }
            }}
          />
          {q && (
            <button
              onClick={() => { setQ(""); }}
              className="bg-transparent  text-slate-700 px-4 py-2 rounded-lg border"
            >
              Clear
            </button>
          )}
          <button
            onClick={() => fetchTasks()}
            className="bg-stone-600 hover:bg-black text-white px-4 py-2 rounded-lg"
          >
            Search
          </button>
        </div>

      {/* Task List */}
        {loadingTasks ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="border rounded-xl p-5 bg-transparent shadow-sm animate-pulse h-32" />
            ))}
          </div>
        ) : tasks.length === 0 ? (
          <div className="border rounded-xl p-10 text-center text-slate-300 bg-transparent">No tasks found. Create one above.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tasks.map((t) => (
              <div
                key={t.id}
                className={`border rounded-xl p-5 bg-transparent flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow ${
                  t.status === 'done' ? 'border-green-200' : t.status === 'in-progress' ? 'border-yellow-200' : 'border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="font-semibold text-lg text-slate-900">{t.title}</h2>
                    <p className="text-sm text-slate-600">{t.description}</p>
                  </div>
                  <span
                    className={`text-xs px-2 py-1 rounded-full h-fit ${
                      t.status === 'done' ? 'bg-green-100 text-green-700' :
                      t.status === 'in-progress' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {t.status}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={t.status}
                    onChange={(e) => updateStatus(t.id, e.target.value)}
                    className="p-2 border rounded-lg bg-transparent text-slate-50"
                  >
                    <option value="todo" className="bg-stone-600 text-slate-50">todo</option>
                    <option value="in-progress" className="bg-stone-600 text-slate-50">in-progress</option>
                    <option value="done" className="bg-stone-600 text-slate-50">done</option>
                  </select>
                  <button
                    onClick={() => deleteTask(t.id)}
                    className="ml-auto bg-rose-300 hover:bg-rose-600 text-white px-3 py-2 rounded-lg"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
