import React, { useEffect, useMemo, useState } from "react";
import { api } from "../lib/api";
import { clearToken, getUser } from "../lib/auth";
import Button from "../components/Button";
import Input from "../components/Input";
import Textarea from "../components/Textarea";
import Toast from "../components/Toast";
import DoubtCard from "../components/DoubtCard";
import { LogOut, Plus, Search, Sparkles, BarChart3 } from "lucide-react";

function GlassBG(){
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full bg-indigo-600/30 blur-3xl" />
      <div className="absolute top-40 -right-24 h-[360px] w-[360px] rounded-full bg-fuchsia-600/20 blur-3xl" />
      <div className="absolute -bottom-40 left-1/3 h-[480px] w-[480px] rounded-full bg-cyan-500/20 blur-3xl" />
    </div>
  )
}

function Modal({ open, title, children, onClose }){
  if(!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative w-full max-w-2xl rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-glass overflow-hidden">
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <div className="text-lg font-semibold">{title}</div>
          <button onClick={onClose} className="text-slate-300 hover:text-white">✕</button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  )
}

export default function Dashboard(){
  const user = getUser();
  const isTeacher = user?.role === "teacher";
  const isStudent = user?.role === "student";

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const [toast, setToast] = useState(null);
  const notify = (title, message="") => {
    setToast({ title, message });
    setTimeout(() => setToast(null), 3200);
  };

  const [search, setSearch] = useState("");
  const filtered = useMemo(() => {
    if(!search.trim()) return items;
    const q = search.toLowerCase();
    return items.filter(d =>
      d.title.toLowerCase().includes(q) ||
      d.description.toLowerCase().includes(q) ||
      d.subject.toLowerCase().includes(q) ||
      d.status.toLowerCase().includes(q)
    );
  }, [items, search]);

  const stats = useMemo(() => {
    const total = items.length;
    const answered = items.filter(x => x.status === "answered").length;
    const open = total - answered;
    return { total, open, answered };
  }, [items]);

  const fetchItems = async () => {
    try{
      setLoading(true);
      const res = await api.get("/doubts");
      setItems(res.data);
    }catch(err){
      notify("Error", err?.response?.data?.message || err.message);
    }finally{
      setLoading(false);
    }
  };

  useEffect(() => { fetchItems(); }, []);

  const logout = async () => {
    try{ await api.post("/auth/logout", {}); }catch{}
    clearToken();
    window.location.href = "/login";
  };

  // Student create doubt
  const [openForm, setOpenForm] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    subject: "DSA",
    isAnonymous: false
  });

  const postDoubt = async (e) => {
    e.preventDefault();
    try{
      await api.post("/doubts", form);
      notify("Posted", "Doubt posted successfully. AI hint added.");
      setOpenForm(false);
      setForm({ title:"", description:"", subject:"DSA", isAnonymous:false });
      fetchItems();
    }catch(err){
      notify("Error", err?.response?.data?.message || err.message);
    }
  };

  // Teacher actions
  const markAnswered = async (item) => {
    try{
      await api.put(`/doubts/${item._id}/status`, { status: "answered" });
      notify("Updated", "Marked as answered.");
      fetchItems();
    }catch(err){
      notify("Error", err?.response?.data?.message || err.message);
    }
  };

  const deleteResolved = async (item) => {
    if(!confirm("Delete this resolved doubt?")) return;
    try{
      await api.delete(`/doubts/${item._id}`);
      notify("Deleted", "Doubt deleted.");
      fetchItems();
    }catch(err){
      notify("Error", err?.response?.data?.message || err.message);
    }
  };

  return (
    <div className="min-h-screen">
      <GlassBG />

      <div className="relative max-w-6xl mx-auto px-4 py-10">
        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-glass p-6 md:p-8">
          <div className="flex items-start justify-between gap-4 flex-col md:flex-row">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-sm text-slate-200">
                <Sparkles size={16} />
                Classroom Doubt Management
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold mt-3 tracking-tight">
                Doubt Portal + AI Hints
              </h1>
              <p className="text-slate-300 mt-2">
                Logged in as <span className="font-semibold">{user?.name}</span> ({user?.role})
              </p>
            </div>

            <div className="flex gap-2">
              {isStudent ? <Button onClick={() => setOpenForm(true)}><Plus size={18}/> Post Doubt</Button> : null}
              <Button variant="secondary" onClick={logout}><LogOut size={18}/> Logout</Button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="md:col-span-2">
              <div className="relative">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search doubts by title/subject/status..."
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/40 pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500/60"
                />
              </div>
            </div>
            {isTeacher ? (
              <div className="rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 flex items-center gap-2">
                <BarChart3 size={18} className="text-indigo-300" />
                <span className="text-sm text-slate-200">Total: {stats.total} • Open: {stats.open} • Answered: {stats.answered}</span>
              </div>
            ) : (
              <div className="rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 text-sm text-slate-200">
                Post doubts anytime (AI gives hints instantly).
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 grid gap-4">
          {loading ? <div className="text-slate-300">Loading…</div> : null}
          {filtered.length === 0 ? <div className="text-slate-400">No doubts yet.</div> : null}

          {filtered.map(item => (
            <DoubtCard
              key={item._id}
              item={item}
              isTeacher={isTeacher}
              onMarkAnswered={markAnswered}
              onDelete={deleteResolved}
            />
          ))}
        </div>

        <div className="text-center text-xs text-slate-500 mt-10">
          RBAC: Student posts doubts. Teacher answers & clears resolved doubts.
        </div>
      </div>

      {/* student modal */}
      <Modal open={openForm} title="Post Doubt (Student)" onClose={() => setOpenForm(false)}>
        <form onSubmit={postDoubt} className="grid gap-4">
          <Input label="Title" required value={form.title} onChange={(e)=>setForm(f=>({...f,title:e.target.value}))} />
          <Textarea label="Description" required value={form.description} onChange={(e)=>setForm(f=>({...f,description:e.target.value}))} />
          <label className="block">
            <div className="text-sm text-slate-300 mb-1">Subject</div>
            <select
              value={form.subject}
              onChange={(e)=>setForm(f=>({...f,subject:e.target.value}))}
              className="w-full rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500/60"
            >
              <option>DSA</option>
              <option>DBMS</option>
              <option>OS</option>
              <option>CN</option>
              <option>Java</option>
              <option>Python</option>
            </select>
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-200">
            <input type="checkbox" checked={form.isAnonymous} onChange={(e)=>setForm(f=>({...f,isAnonymous:e.target.checked}))} className="accent-indigo-500" />
            Post anonymously
          </label>

          <div className="flex justify-end gap-2 mt-2">
            <Button type="button" variant="secondary" onClick={()=>setOpenForm(false)}>Cancel</Button>
            <Button type="submit">Submit</Button>
          </div>
        </form>
      </Modal>

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
