import React from "react";
import { CheckCircle2, HelpCircle, Sparkles, Trash2 } from "lucide-react";

function Pill({ children, variant="default" }){
  const styles = {
    default: "bg-white/10 text-slate-100 border border-white/10",
    open: "bg-amber-500/15 text-amber-200 border border-amber-500/30",
    answered: "bg-emerald-500/15 text-emerald-200 border border-emerald-500/30",
  };
  return <span className={"px-2 py-1 rounded-full text-xs "+styles[variant]}>{children}</span>
}

export default function DoubtCard({ item, isTeacher=false, onMarkAnswered, onDelete }){
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-glass p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-lg font-bold">{item.title}</div>
          <div className="text-xs text-slate-400 mt-1">
            Subject: {item.subject} • {new Date(item.createdAt).toLocaleString()} • Posted by {item.isAnonymous ? "Anonymous" : (item.createdBy?.name || "Student")}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {item.status === "open" ? (
            <Pill variant="open"><span className="inline-flex items-center gap-1"><HelpCircle size={14}/> Open</span></Pill>
          ) : (
            <Pill variant="answered"><span className="inline-flex items-center gap-1"><CheckCircle2 size={14}/> Answered</span></Pill>
          )}
        </div>
      </div>

      <div className="mt-4 text-sm text-slate-200 whitespace-pre-wrap">{item.description}</div>

      {item.aiHint ? (
        <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/40 p-4">
          <div className="text-xs text-slate-400 inline-flex items-center gap-1"><Sparkles size={14}/> AI Suggested Hint</div>
          <div className="text-sm mt-1 text-slate-200 whitespace-pre-wrap">{item.aiHint}</div>
        </div>
      ) : null}

      {isTeacher ? (
        <div className="mt-4 flex flex-wrap gap-2 justify-end">
          {item.status !== "answered" ? (
            <button onClick={() => onMarkAnswered?.(item)} className="px-4 py-2 rounded-2xl bg-indigo-500 hover:bg-indigo-400 font-semibold inline-flex items-center gap-2">
              <CheckCircle2 size={16}/> Mark Answered
            </button>
          ) : null}
          {item.status === "answered" ? (
            <button onClick={() => onDelete?.(item)} className="px-4 py-2 rounded-2xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/30 font-semibold text-rose-100 inline-flex items-center gap-2">
              <Trash2 size={16}/> Delete
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
