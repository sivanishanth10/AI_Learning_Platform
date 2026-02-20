import { useState, useEffect, useRef } from "react";

// ─── Icons (inline SVG) ───────────────────────────────────────────────────────
const Icon = ({ name, size = 18, className = "" }) => {
  const icons = {
    book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></>,
    brain: <><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"/></>,
    chart: <><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></>,
    check: <><polyline points="20 6 9 17 4 12"/></>,
    chevronRight: <><polyline points="9 18 15 12 9 6"/></>,
    chevronDown: <><polyline points="6 9 12 15 18 9"/></>,
    clock: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
    code: <><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></>,
    flame: <><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 3z"/></>,
    graduation: <><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></>,
    home: <><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></>,
    inbox: <><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></>,
    logout: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></>,
    menu: <><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></>,
    message: <><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></>,
    moon: <><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></>,
    play: <><polygon points="5 3 19 12 5 21 5 3"/></>,
    search: <><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>,
    send: <><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></>,
    star: <><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></>,
    sun: <><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></>,
    trending: <><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></>,
    users: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
    warning: <><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></>,
    x: <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
    zap: <><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></>,
    award: <><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></>,
    eye: <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>,
    activity: <><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></>,
    fileText: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></>,
    arrowRight: <><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {icons[name]}
    </svg>
  );
};

// ─── Data ─────────────────────────────────────────────────────────────────────
const courses = [
  { id: 1, title: "Advanced Machine Learning", instructor: "Dr. Sarah Chen", progress: 72, modules: 12, completed: 9, color: "from-blue-500 to-indigo-600", tag: "AI & ML", rating: 4.9, enrolled: "12.4k" },
  { id: 2, title: "Full-Stack Web Development", instructor: "Prof. James Okafor", progress: 45, modules: 18, completed: 8, color: "from-violet-500 to-purple-600", tag: "Engineering", rating: 4.8, enrolled: "8.7k" },
  { id: 3, title: "Data Structures & Algorithms", instructor: "Dr. Priya Nair", progress: 88, modules: 10, completed: 9, color: "from-cyan-500 to-blue-600", tag: "CS Fundamentals", rating: 4.9, enrolled: "15.2k" },
  { id: 4, title: "Cloud Architecture & DevOps", instructor: "Alex Torres", progress: 23, modules: 15, completed: 3, color: "from-teal-500 to-emerald-600", tag: "Infrastructure", rating: 4.7, enrolled: "6.1k" },
];

const studentModules = [
  { id: 1, title: "Introduction to Neural Networks", duration: "45 min", done: true, type: "video" },
  { id: 2, title: "Backpropagation Deep Dive", duration: "60 min", done: true, type: "video" },
  { id: 3, title: "Convolutional Networks", duration: "50 min", done: true, type: "video" },
  { id: 4, title: "Transformers & Attention", duration: "70 min", done: false, type: "video", active: true },
  { id: 5, title: "Mid-Course Assessment", duration: "30 min", done: false, type: "quiz" },
  { id: 6, title: "Recurrent Neural Networks", duration: "55 min", done: false, type: "video" },
];

const atRiskStudents = [
  { name: "Marcus J.", course: "ML Advanced", risk: "high", lastSeen: "6 days ago", completion: 12 },
  { name: "Fatima K.", course: "Web Dev", risk: "medium", lastSeen: "3 days ago", completion: 28 },
  { name: "Tyler B.", course: "DSA", risk: "medium", lastSeen: "2 days ago", completion: 34 },
];

const chatHistory = [
  { role: "user", text: "Can you explain the attention mechanism in transformers?" },
  { role: "ai", text: "The attention mechanism allows the model to focus on different parts of the input sequence when processing each token. It computes a weighted sum of value vectors, where weights are determined by the compatibility between query and key vectors.\n\nThe formula is: **Attention(Q,K,V) = softmax(QKᵀ/√dk)V**\n\nThis lets the model capture long-range dependencies efficiently.", code: "import torch\nimport torch.nn as nn\n\nclass SelfAttention(nn.Module):\n    def forward(self, Q, K, V):\n        d_k = Q.size(-1)\n        scores = torch.matmul(Q, K.transpose(-2,-1)) / (d_k ** 0.5)\n        weights = torch.softmax(scores, dim=-1)\n        return torch.matmul(weights, V)", refs: ["Vaswani et al. (2017) — Attention Is All You Need", "Devlin et al. (2019) — BERT"] },
  { role: "user", text: "Can you explain that more simply?" },
  { role: "ai", text: "Think of attention like a spotlight at a concert 🎤\n\nInstead of lighting the whole stage equally, it shines brighter on the performers that matter most for what the audience (model) is paying attention to right now.\n\nEach word 'asks' all other words: 'how relevant are you to me?' The answers determine how much each word influences the final meaning.", refs: [] },
];

// ─── Components ───────────────────────────────────────────────────────────────

const ProgressBar = ({ value, color = "bg-blue-500", height = "h-2" }) => (
  <div className={`w-full bg-gray-200 dark:bg-gray-700 rounded-full ${height} overflow-hidden`}>
    <div className={`${height} rounded-full ${color} transition-all duration-700`} style={{ width: `${value}%` }} />
  </div>
);

const Badge = ({ children, variant = "blue" }) => {
  const colors = {
    blue: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
    green: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
    orange: "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300",
    red: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
    purple: "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300",
  };
  return <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${colors[variant]}`}>{children}</span>;
};

// ─── AI Chat Panel ─────────────────────────────────────────────────────────────
const AIChatPanel = ({ onClose, floating = false }) => {
  const [msgs, setMsgs] = useState(chatHistory);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  const send = () => {
    if (!input.trim()) return;
    const newMsg = { role: "user", text: input };
    setMsgs(m => [...m, newMsg]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMsgs(m => [...m, { role: "ai", text: "That's a great question! Based on the current module content, the key concept here relates to gradient flow and how information propagates backwards through the network layers. Would you like me to generate a practice question on this topic?", refs: ["Goodfellow et al. — Deep Learning Ch. 6"] }]);
    }, 1800);
  };

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, typing]);

  const containerClass = floating
    ? "fixed bottom-6 right-6 w-96 h-[560px] rounded-2xl shadow-2xl z-50 flex flex-col bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 overflow-hidden"
    : "flex flex-col h-full bg-white dark:bg-gray-900";

  return (
    <div className={containerClass}>
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center backdrop-blur-sm">
            <Icon name="brain" size={16} className="text-white" />
          </div>
          <div>
            <div className="text-white font-semibold text-sm">Aria — AI Tutor</div>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-white/70 text-xs">Context-aware · Module 4</span>
            </div>
          </div>
        </div>
        {onClose && <button onClick={onClose} className="text-white/70 hover:text-white transition-colors"><Icon name="x" size={18} /></button>}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-900/50">
        {msgs.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            {m.role === "ai" && (
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-white text-xs font-bold mr-2 mt-0.5 shrink-0">A</div>
            )}
            <div className={`max-w-[80%] ${m.role === "user" ? "bg-blue-600 text-white rounded-2xl rounded-tr-sm px-4 py-2.5" : "bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm"}`}>
              <p className={`text-sm whitespace-pre-wrap ${m.role === "ai" ? "text-gray-800 dark:text-gray-200" : "text-white"}`}>{m.text}</p>
              {m.code && (
                <div className="mt-2 bg-gray-900 rounded-lg p-3 text-xs text-green-400 font-mono overflow-x-auto">
                  <pre>{m.code}</pre>
                </div>
              )}
              {m.refs?.length > 0 && (
                <div className="mt-2 pt-2 border-t border-gray-100 dark:border-gray-700 space-y-1">
                  {m.refs.map((r, ri) => (
                    <div key={ri} className="flex items-center gap-1.5 text-xs text-blue-500 dark:text-blue-400">
                      <Icon name="fileText" size={11} />
                      <span>{r}</span>
                    </div>
                  ))}
                </div>
              )}
              {m.role === "ai" && i === msgs.length - 1 && (
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {["Simpler terms", "Practice Q", "Escalate"].map(btn => (
                    <button key={btn} className="text-xs px-2.5 py-1 rounded-full border border-blue-200 dark:border-blue-700 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors font-medium">{btn}</button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-white text-xs font-bold">A</div>
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm flex gap-1.5 items-center">
              {[0, 150, 300].map(d => <div key={d} className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: `${d}ms` }} />)}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="p-3 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
        <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 rounded-xl px-3 py-2">
          <input
            className="flex-1 bg-transparent text-sm text-gray-800 dark:text-gray-200 outline-none placeholder-gray-400"
            placeholder="Ask anything about this module..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && send()}
          />
          <button onClick={send} disabled={!input.trim()} className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center text-white hover:bg-blue-700 transition-colors disabled:opacity-40">
            <Icon name="send" size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── Auth Pages ────────────────────────────────────────────────────────────────
const RoleSelect = ({ onSelect }) => (
  <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 flex items-center justify-center p-6">
    <div className="w-full max-w-md">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center">
            <Icon name="graduation" size={20} className="text-white" />
          </div>
          <span className="text-2xl font-bold text-white tracking-tight">Academia AI</span>
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">Welcome back</h1>
        <p className="text-slate-400">Choose your portal to continue</p>
      </div>
      <div className="space-y-4">
        <button onClick={() => onSelect("student")} className="w-full group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 text-left hover:bg-white/10 hover:border-blue-500/50 transition-all duration-300">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <Icon name="book" size={24} className="text-white" />
            </div>
            <div className="flex-1">
              <div className="text-white font-bold text-lg">Student Portal</div>
              <div className="text-slate-400 text-sm">Access courses, AI tutor & assessments</div>
            </div>
            <Icon name="arrowRight" size={20} className="text-slate-500 group-hover:text-blue-400 transition-colors" />
          </div>
        </button>
        <button onClick={() => onSelect("staff")} className="w-full group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 text-left hover:bg-white/10 hover:border-violet-500/50 transition-all duration-300">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/30">
              <Icon name="users" size={24} className="text-white" />
            </div>
            <div className="flex-1">
              <div className="text-white font-bold text-lg">Staff / Admin</div>
              <div className="text-slate-400 text-sm">Analytics, course management & oversight</div>
            </div>
            <Icon name="arrowRight" size={20} className="text-slate-500 group-hover:text-violet-400 transition-colors" />
          </div>
        </button>
      </div>
    </div>
  </div>
);

const LoginForm = ({ role, onLogin, onBack }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const isStudent = role === "student";
  const accent = isStudent ? "blue" : "violet";
  const grad = isStudent ? "from-blue-500 to-cyan-500" : "from-violet-500 to-purple-600";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8 text-sm">
          <Icon name="chevronRight" className="rotate-180" size={16} />
          Back to portal select
        </button>
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${grad} flex items-center justify-center shadow-lg mb-6`}>
            <Icon name={isStudent ? "book" : "users"} size={24} className="text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-1">Sign in</h2>
          <p className="text-slate-400 text-sm mb-8">{isStudent ? "Student Portal" : "Staff & Admin Portal"}</p>

          <div className="space-y-4">
            <div>
              <label className="text-slate-300 text-sm font-medium block mb-2">Email address</label>
              <input value={email} onChange={e => setEmail(e.target.value)}
                className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all text-sm"
                placeholder={isStudent ? "student@university.edu" : "staff@university.edu"} />
            </div>
            <div>
              <label className="text-slate-300 text-sm font-medium block mb-2">Password</label>
              <input value={password} onChange={e => setPassword(e.target.value)} type="password"
                className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all text-sm"
                placeholder="••••••••••" />
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-slate-400 text-sm cursor-pointer">
                <input type="checkbox" className="rounded" />
                Remember me
              </label>
              <button className="text-blue-400 text-sm hover:text-blue-300 transition-colors">Forgot password?</button>
            </div>
            <button onClick={() => onLogin(role)}
              className={`w-full bg-gradient-to-r ${grad} text-white font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity mt-2 shadow-lg`}>
              Sign In
            </button>
          </div>
          {isStudent && (
            <p className="text-center text-slate-400 text-sm mt-6">
              New student? <span className="text-blue-400 cursor-pointer hover:text-blue-300">Create account</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── Student Dashboard ─────────────────────────────────────────────────────────
const StudentDashboard = ({ onNavigate, dark }) => {
  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-blue-700 to-violet-700 rounded-2xl p-6 shadow-lg">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-1/3 w-48 h-48 bg-white rounded-full translate-y-1/2" />
        </div>
        <div className="relative flex items-center justify-between">
          <div>
            <p className="text-blue-200 text-sm font-medium mb-1">Good morning 👋</p>
            <h1 className="text-2xl font-bold text-white">Alex Johnson</h1>
            <p className="text-blue-200 text-sm mt-1">Computer Science · Year 3</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-center bg-white/15 rounded-xl p-3 backdrop-blur-sm">
              <div className="flex items-center gap-1 text-orange-300 mb-1">
                <Icon name="flame" size={16} />
                <span className="font-bold text-lg text-white">14</span>
              </div>
              <span className="text-blue-200 text-xs">Day streak</span>
            </div>
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">AJ</div>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Enrolled Courses", value: "4", icon: "book", color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-900/30" },
          { label: "Hours This Week", value: "12.4", icon: "clock", color: "text-violet-600 dark:text-violet-400", bg: "bg-violet-50 dark:bg-violet-900/30" },
          { label: "Avg. Progress", value: "57%", icon: "trending", color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-50 dark:bg-emerald-900/30" },
          { label: "Certifications", value: "2", icon: "award", color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-50 dark:bg-amber-900/30" },
        ].map(stat => (
          <div key={stat.label} className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-4 shadow-sm">
            <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
              <Icon name={stat.icon} size={20} className={stat.color} />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Courses */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">My Courses</h2>
          <button className="text-sm text-blue-600 dark:text-blue-400 font-medium hover:underline">View all</button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {courses.map(c => (
            <div key={c.id} className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group cursor-pointer" onClick={() => onNavigate("courseView")}>
              <div className={`h-2 bg-gradient-to-r ${c.color}`} />
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <Badge variant="blue">{c.tag}</Badge>
                    <h3 className="font-bold text-gray-900 dark:text-white mt-2 text-sm leading-tight">{c.title}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{c.instructor}</p>
                  </div>
                  <div className="flex items-center gap-1 text-amber-500 text-xs font-semibold shrink-0 ml-2">
                    <Icon name="star" size={12} />
                    {c.rating}
                  </div>
                </div>
                <div className="mb-3">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs text-gray-500 dark:text-gray-400">{c.completed}/{c.modules} modules</span>
                    <span className="text-xs font-bold text-gray-900 dark:text-white">{c.progress}%</span>
                  </div>
                  <ProgressBar value={c.progress} color={`bg-gradient-to-r ${c.color}`} />
                </div>
                <button className="w-full py-2 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-semibold rounded-xl hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                  Continue Learning →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming + AI Recs */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-5 shadow-sm">
          <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Icon name="clock" size={16} className="text-orange-500" />
            Upcoming Deadlines
          </h3>
          <div className="space-y-3">
            {[
              { title: "ML Assignment #3", course: "Machine Learning", due: "Tomorrow", urgent: true },
              { title: "DSA Problem Set", course: "Data Structures", due: "Feb 25", urgent: false },
              { title: "Final Project Proposal", course: "Web Dev", due: "Mar 1", urgent: false },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${item.urgent ? "bg-red-500" : "bg-blue-400"}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-200 truncate">{item.title}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{item.course}</p>
                </div>
                <Badge variant={item.urgent ? "red" : "blue"}>{item.due}</Badge>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-violet-50 to-blue-50 dark:from-violet-900/20 dark:to-blue-900/20 border border-violet-200 dark:border-violet-700 rounded-2xl p-5">
          <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Icon name="zap" size={16} className="text-violet-600" />
            AI Recommendations
          </h3>
          <div className="space-y-3">
            {[
              "Review attention mechanisms before tomorrow's lecture",
              "Practice 3 LeetCode problems to improve your DSA score",
              "Complete the CI/CD module — only 20 min left",
            ].map((rec, i) => (
              <div key={i} className="flex items-start gap-2.5 bg-white/70 dark:bg-gray-800/70 rounded-xl p-3">
                <div className="w-5 h-5 rounded-full bg-violet-100 dark:bg-violet-900/50 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="text-violet-600 text-xs font-bold">{i + 1}</span>
                </div>
                <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed">{rec}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Course View ───────────────────────────────────────────────────────────────
const CourseView = () => {
  const [activeModule, setActiveModule] = useState(3);
  return (
    <div className="flex gap-0 h-[calc(100vh-80px)] -mx-6 -mb-6 overflow-hidden">
      {/* Sidebar modules */}
      <div className="w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 flex flex-col shrink-0">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="font-bold text-sm text-gray-900 dark:text-white">Advanced Machine Learning</h3>
          <div className="mt-2">
            <ProgressBar value={72} color="bg-gradient-to-r from-blue-500 to-indigo-600" />
            <span className="text-xs text-gray-500 dark:text-gray-400 mt-1 block">9 of 12 modules</span>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-2">
          {studentModules.map((m, i) => (
            <button key={m.id} onClick={() => setActiveModule(i)}
              className={`w-full text-left flex items-center gap-3 p-3 rounded-xl mb-1 transition-colors ${activeModule === i ? "bg-blue-50 dark:bg-blue-900/30" : "hover:bg-gray-50 dark:hover:bg-gray-800"}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${m.done ? "bg-emerald-500 text-white" : m.active ? "bg-blue-600 text-white" : "bg-gray-200 dark:bg-gray-700 text-gray-500"}`}>
                {m.done ? <Icon name="check" size={12} /> : <span className="text-xs font-bold">{i + 1}</span>}
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-xs font-medium truncate ${activeModule === i ? "text-blue-700 dark:text-blue-300" : "text-gray-700 dark:text-gray-300"}`}>{m.title}</p>
                <p className="text-xs text-gray-400">{m.duration}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden bg-gray-50 dark:bg-gray-950">
        {/* Video */}
        <div className="relative bg-gray-900 h-72 flex items-center justify-center shrink-0">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/50 to-gray-900/80" />
          <div className="relative text-center">
            <button className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors mx-auto mb-3">
              <Icon name="play" size={28} className="text-white ml-1" />
            </button>
            <p className="text-white font-semibold">Transformers & Attention Mechanisms</p>
            <p className="text-white/60 text-sm mt-1">Module 4 · 70 minutes</p>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-white/20">
            <div className="h-full bg-blue-500 w-[38%]" />
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-4 flex gap-1">
          {["Notes", "Transcript", "Resources", "Discussion"].map((tab, i) => (
            <button key={tab} className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${i === 0 ? "border-blue-600 text-blue-600 dark:text-blue-400" : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700"}`}>
              {tab}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
            <h4 className="font-bold text-gray-900 dark:text-white mb-3 text-sm">Module Notes</h4>
            <div className="text-sm text-gray-600 dark:text-gray-300 space-y-2">
              <p>• <strong>Self-Attention</strong>: Each token attends to all other tokens in the sequence</p>
              <p>• <strong>Multi-Head Attention</strong>: Multiple attention heads capture different relationship types</p>
              <p>• <strong>Positional Encoding</strong>: Adds sequential information since transformers have no inherent order</p>
            </div>
          </div>
        </div>
      </div>

      {/* AI Chat */}
      <div className="w-80 shrink-0 border-l border-gray-200 dark:border-gray-700">
        <AIChatPanel />
      </div>
    </div>
  );
};

// ─── Staff Dashboard ───────────────────────────────────────────────────────────
const StaffDashboard = () => {
  const statCards = [
    { label: "Active Students", value: "2,847", change: "+12%", icon: "users", color: "blue" },
    { label: "Completion Rate", value: "68.4%", change: "+4.2%", icon: "award", color: "emerald" },
    { label: "At-Risk Students", value: "34", change: "-6", icon: "warning", color: "orange" },
    { label: "AI Chat Sessions", value: "1,204", change: "+23%", icon: "message", color: "violet" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics Overview</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Spring 2026 · Last updated 3 minutes ago</p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {statCards.map(s => (
          <div key={s.label} className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-${s.color}-50 dark:bg-${s.color}-900/30`}>
                <Icon name={s.icon} size={20} className={`text-${s.color}-600 dark:text-${s.color}-400`} />
              </div>
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${s.change.startsWith("+") ? "text-emerald-700 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-900/30" : "text-red-700 bg-red-50 dark:text-red-400 dark:bg-red-900/30"}`}>{s.change}</span>
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{s.value}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Completion chart */}
        <div className="col-span-2 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-gray-900 dark:text-white">Course Completion Rates</h3>
            <Badge variant="blue">This Semester</Badge>
          </div>
          <div className="space-y-4">
            {courses.map(c => (
              <div key={c.id}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm text-gray-700 dark:text-gray-300 font-medium truncate flex-1 mr-4">{c.title}</span>
                  <span className="text-sm font-bold text-gray-900 dark:text-white">{c.progress}%</span>
                </div>
                <ProgressBar value={c.progress} color={`bg-gradient-to-r ${c.color}`} height="h-2.5" />
              </div>
            ))}
          </div>
        </div>

        {/* At-risk */}
        <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-5 shadow-sm">
          <h3 className="font-bold text-gray-900 dark:text-white mb-1 flex items-center gap-2">
            <Icon name="warning" size={16} className="text-orange-500" />
            At-Risk Students
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">Require immediate attention</p>
          <div className="space-y-3">
            {atRiskStudents.map((s, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-700/50">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center text-white text-xs font-bold shrink-0">{s.name[0]}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{s.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{s.course} · {s.completion}%</p>
                </div>
                <Badge variant={s.risk === "high" ? "red" : "orange"}>{s.risk}</Badge>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 py-2 text-sm text-orange-600 dark:text-orange-400 font-semibold border border-orange-200 dark:border-orange-700 rounded-xl hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-colors">
            View All (34)
          </button>
        </div>
      </div>

      {/* Engagement + AI Inbox */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-5 shadow-sm">
          <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Icon name="activity" size={16} className="text-blue-600" />
            Weekly Engagement Heatmap
          </h3>
          <div className="grid grid-cols-7 gap-1.5">
            {["M","T","W","T","F","S","S"].map((d, i) => <div key={i} className="text-center text-xs text-gray-400 pb-1">{d}</div>)}
            {Array.from({ length: 35 }, (_, i) => {
              const intensity = Math.random();
              const bg = intensity > 0.7 ? "bg-blue-600" : intensity > 0.4 ? "bg-blue-400" : intensity > 0.2 ? "bg-blue-200" : "bg-gray-100 dark:bg-gray-700";
              return <div key={i} className={`h-7 rounded-md ${bg} transition-all hover:scale-105`} title={`${Math.round(intensity * 200)} sessions`} />;
            })}
          </div>
          <div className="flex items-center gap-3 mt-3 text-xs text-gray-500 dark:text-gray-400">
            <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-sm bg-gray-100 dark:bg-gray-700" />Low</div>
            <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-sm bg-blue-300" />Mid</div>
            <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-sm bg-blue-600" />High</div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-5 shadow-sm">
          <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Icon name="inbox" size={16} className="text-violet-600" />
            Escalated Doubts Inbox
          </h3>
          <div className="space-y-3">
            {[
              { student: "Priya M.", question: "Confused about backpropagation gradients in deep networks", course: "ML Advanced", time: "10 min ago", unread: true },
              { student: "James O.", question: "Docker container networking not working with microservices setup", course: "DevOps", time: "1 hr ago", unread: true },
              { student: "Lena S.", question: "Time complexity question on dynamic programming solutions", course: "DSA", time: "3 hr ago", unread: false },
            ].map((item, i) => (
              <div key={i} className={`flex gap-3 p-3 rounded-xl cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${item.unread ? "border border-violet-200 dark:border-violet-700 bg-violet-50/50 dark:bg-violet-900/10" : ""}`}>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-400 to-purple-600 flex items-center justify-center text-white text-xs font-bold shrink-0">{item.student[0]}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">{item.student}</span>
                    <span className="text-xs text-gray-400">{item.time}</span>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 truncate mt-0.5">{item.question}</p>
                  <Badge variant="purple">{item.course}</Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Sidebar ───────────────────────────────────────────────────────────────────
const Sidebar = ({ role, activePage, onNavigate, dark, setDark, onLogout }) => {
  const studentNav = [
    { id: "dashboard", label: "Dashboard", icon: "home" },
    { id: "courses", label: "My Courses", icon: "book" },
    { id: "courseView", label: "Course Viewer", icon: "play" },
    { id: "certifications", label: "Certifications", icon: "award" },
    { id: "settings", label: "Settings", icon: "settings" },
  ];
  const staffNav = [
    { id: "staffDashboard", label: "Overview", icon: "chart" },
    { id: "students", label: "Students", icon: "users" },
    { id: "courses", label: "Courses", icon: "book" },
    { id: "escalations", label: "Escalations", icon: "inbox" },
    { id: "audit", label: "Audit Log", icon: "fileText" },
    { id: "settings", label: "Settings", icon: "settings" },
  ];
  const nav = role === "student" ? studentNav : staffNav;
  const accentColor = role === "student" ? "blue" : "violet";

  return (
    <div className="w-56 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col shrink-0">
      <div className="p-5 border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
            <Icon name="graduation" size={16} className="text-white" />
          </div>
          <span className="font-bold text-gray-900 dark:text-white text-sm">Academia AI</span>
        </div>
      </div>

      <nav className="flex-1 p-3">
        <div className="space-y-0.5">
          {nav.map(item => (
            <button key={item.id} onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${activePage === item.id ? `bg-${accentColor}-50 dark:bg-${accentColor}-900/30 text-${accentColor}-700 dark:text-${accentColor}-300` : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white"}`}>
              <Icon name={item.icon} size={16} />
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      <div className="p-3 border-t border-gray-100 dark:border-gray-800 space-y-1">
        <button onClick={() => setDark(!dark)} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white transition-colors">
          <Icon name={dark ? "sun" : "moon"} size={16} />
          {dark ? "Light Mode" : "Dark Mode"}
        </button>
        <button onClick={onLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-red-600 dark:hover:text-red-400 transition-colors">
          <Icon name="logout" size={16} />
          Sign Out
        </button>
      </div>
    </div>
  );
};

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("roleSelect"); // roleSelect | login | app
  const [role, setRole] = useState(null);
  const [activePage, setActivePage] = useState("dashboard");
  const [dark, setDark] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  const handleRoleSelect = (r) => { setRole(r); setScreen("login"); };
  const handleLogin = (r) => {
    setScreen("app");
    setActivePage(r === "student" ? "dashboard" : "staffDashboard");
  };
  const handleLogout = () => { setScreen("roleSelect"); setRole(null); setChatOpen(false); };

  useEffect(() => {
    if (dark) { document.documentElement.classList.add("dark"); }
    else { document.documentElement.classList.remove("dark"); }
  }, [dark]);

  const renderPage = () => {
    if (activePage === "dashboard") return <StudentDashboard onNavigate={setActivePage} dark={dark} />;
    if (activePage === "courseView") return <CourseView />;
    if (activePage === "staffDashboard") return <StaffDashboard />;
    return (
      <div className="flex items-center justify-center h-64 text-gray-400 dark:text-gray-500">
        <div className="text-center">
          <Icon name="book" size={48} className="mx-auto mb-4 opacity-30" />
          <p className="text-lg font-medium capitalize">{activePage}</p>
          <p className="text-sm mt-1 opacity-60">This section is under construction</p>
        </div>
      </div>
    );
  };

  if (screen === "roleSelect") return <RoleSelect onSelect={handleRoleSelect} />;
  if (screen === "login") return <LoginForm role={role} onLogin={handleLogin} onBack={() => setScreen("roleSelect")} />;

  return (
    <div className={`flex h-screen overflow-hidden bg-gray-50 dark:bg-gray-950 font-sans`}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');
        * { font-family: 'DM Sans', sans-serif; }
        .font-mono, code, pre { font-family: 'JetBrains Mono', monospace !important; }
        .dark { color-scheme: dark; }
        ::-webkit-scrollbar { width: 4px; } 
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 4px; }
        .dark ::-webkit-scrollbar-thumb { background: #374151; }
      `}</style>

      <Sidebar role={role} activePage={activePage} onNavigate={setActivePage} dark={dark} setDark={setDark} onLogout={handleLogout} />

      <main className="flex-1 overflow-y-auto">
        {/* Top bar */}
        <div className="sticky top-0 z-10 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800 px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3 bg-gray-100 dark:bg-gray-800 rounded-xl px-3 py-2 w-64">
            <Icon name="search" size={16} className="text-gray-400" />
            <input className="bg-transparent text-sm text-gray-700 dark:text-gray-300 outline-none placeholder-gray-400 flex-1" placeholder="Search courses, topics..." />
          </div>
          <div className="flex items-center gap-3">
            {role === "student" && (
              <button onClick={() => setChatOpen(!chatOpen)}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity shadow-md shadow-blue-500/20">
                <Icon name="brain" size={16} />
                Ask Aria
              </button>
            )}
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-white font-bold text-sm cursor-pointer">
              {role === "student" ? "AJ" : "SA"}
            </div>
          </div>
        </div>

        {activePage === "courseView"
          ? <div>{renderPage()}</div>
          : <div className="p-6">{renderPage()}</div>
        }
      </main>

      {chatOpen && role === "student" && (
        <AIChatPanel floating onClose={() => setChatOpen(false)} />
      )}
    </div>
  );
}
