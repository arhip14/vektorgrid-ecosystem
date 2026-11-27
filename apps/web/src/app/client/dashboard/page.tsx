"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LanguageSwitcher, useLanguage } from "../../../components/language-provider";

const LEAD_STATUSES = ["NEW", "CONTACTED", "QUALIFIED", "DISCOVERY", "PROPOSAL_SENT", "NEGOTIATION", "CONTRACT_SIGNED", "PROJECT_CREATED", "LOST"] as const;
const PROJECT_STATUSES = ["PLANNING", "ACTIVE", "ON_HOLD", "COMPLETED", "CANCELLED"] as const;
const INVOICE_STATUSES = ["DRAFT", "ISSUED", "SENT", "PARTIALLY_PAID", "PAID", "OVERDUE", "CANCELLED"] as const;
const TASK_STATUSES = ["BACKLOG", "TODO", "IN_PROGRESS", "IN_REVIEW", "TESTING", "BLOCKED", "DONE", "CANCELLED"] as const;
const BUG_STATUSES = ["NEW", "ASSIGNED", "IN_PROGRESS", "FIXED", "READY_FOR_RETEST", "VERIFIED", "CLOSED", "REOPENED"] as const;
const PRIORITIES = ["P0_IMMEDIATE", "P1_HIGH", "P2_MEDIUM", "P3_LOW"] as const;
const SEVERITIES = ["BLOCKER", "CRITICAL", "MAJOR", "MINOR", "TRIVIAL"] as const;

type TabKey = "leads" | "projects" | "tasks" | "bugs" | "invoices" | "time" | "hr" | "documents" | "knowledge" | "chat";

const DASH_TEXT = {
  en: {
    home: "← VEKTORGRID HOME",
    title: "VektorGrid Enterprise Ecosystem",
    search: "Global Search (leads, tasks, wiki...)",
    newReq: "+ New Request",
    signOut: "Sign Out",
    verifying: "Verifying session...",
    kpi: { rev: "Total Revenue (Paid)", out: "Outstanding:", proj: "Active Projects", conv: "CRM Conversion:", tasks: "Open Tasks / Time", entries: "Time Entries:", bugs: "QA Open Bugs", crit: "Critical/Blocker:" },
    tabs: { leads: "CRM Leads", projects: "Projects", tasks: "Tasks", bugs: "QA Bugs", invoices: "Finance", time: "Time Tracker", hr: "HR & Careers", documents: "Documents", knowledge: "CMS / Wiki", chat: "Chat" },
    actions: { del: "Delete", toProj: "→ Project", inv: "+ Invoice", add: "+ Add", bug: "+ Report Bug", start: "▶ Start Timer", stop: "■ Stop", send: "Send" },
  },
  uk: {
    home: "← НА ГОЛОВНУ VEKTORGRID",
    title: "Корпоративна екосистема VektorGrid",
    search: "Глобальний пошук (ліди, задачі, wiki...)",
    newReq: "+ Нова заявка",
    signOut: "Вийти",
    verifying: "Перевірка сесії...",
    kpi: { rev: "Загальний дохід (Оплачено)", out: "Очікує оплати:", proj: "Активні проєкти", conv: "Конверсія CRM:", tasks: "Відкриті задачі / Час", entries: "Записи часу:", bugs: "Відкриті баги QA", crit: "Критичні / Блокери:" },
    tabs: { leads: "CRM Ліди", projects: "Проєкти", tasks: "Задачі", bugs: "QA Баги", invoices: "Фінанси", time: "Трекер часу", hr: "HR та Кар'єра", documents: "Документи", knowledge: "CMS / Wiki", chat: "Чат" },
    actions: { del: "Видалити", toProj: "→ У проєкт", inv: "+ Інвойс", add: "+ Додати", bug: "+ Баг-репорт", start: "▶ Старт таймера", stop: "■ Стоп", send: "Надіслати" },
  },
} as const;

export default function ClientDashboardPage() {
  const { lang } = useLanguage();
  const t = DASH_TEXT[lang];
  const router = useRouter();
  const [tab, setTab] = useState<TabKey>("leads");
  const [user, setUser] = useState<any>(null);
  const [analytics, setAnalytics] = useState<any>(null);
  const [leads, setLeads] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [tasks, setTasks] = useState<any[]>([]);
  const [bugs, setBugs] = useState<any[]>([]);
  const [invoices, setInvoices] = useState<any[]>([]);
  const [timeEntries, setTimeEntries] = useState<any[]>([]);
  const [employees, setEmployees] = useState<any[]>([]);
  const [vacancies, setVacancies] = useState<any[]>([]);
  const [documents, setDocuments] = useState<any[]>([]);
  const [articles, setArticles] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  async function refreshAll() {
    const endpoints = ["analytics/summary", "leads", "projects", "tasks", "bugs", "invoices", "time-entries", "hr/employees", "hr/vacancies", "documents", "knowledge", "messages"];
    const responses = await Promise.all(endpoints.map((ep) => fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"}/api/v1/${ep}`, { credentials: "include" })));
    const jsons = await Promise.all(responses.map((r) => (r.ok ? r.json() : { data: null })));
    setAnalytics(jsons[0].data);
    setLeads(jsons[1].data || []);
    setProjects(jsons[2].data || []);
    setTasks(jsons[3].data || []);
    setBugs(jsons[4].data || []);
    setInvoices(jsons[5].data || []);
    setTimeEntries(jsons[6].data || []);
    setEmployees(jsons[7].data || []);
    setVacancies(jsons[8].data || []);
    setDocuments(jsons[9].data || []);
    setArticles(jsons[10].data || []);
    setMessages(jsons[11].data || []);
  }

  useEffect(() => {
    async function load() {
      const meRes = await fetch((process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000") + "/api/v1/auth/me", { credentials: "include" });
      if (!meRes.ok) {
        router.replace("/login");
        return;
      }
      setUser((await meRes.json()).data);
      await refreshAll();
      setLoading(false);
    }
    load();
  }, [router]);

  async function handleSearch(q: string) {
    setSearchQuery(q);
    if (!q.trim()) {
      setSearchResults(null);
      return;
    }
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"}/api/v1/search?q=${encodeURIComponent(q)}`, { credentials: "include" });
    if (res.ok) setSearchResults((await res.json()).data);
  }

  async function apiPost(endpoint: string, body: unknown, formEl?: HTMLFormElement) {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"}/api/v1/${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(body),
    });
    if (res.ok) {
      formEl?.reset();
      await refreshAll();
    }
    return res.ok;
  }

  async function patchStatus(endpoint: string, status: string) {
    await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"}/api/v1/${endpoint}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ status }),
    });
    await refreshAll();
  }

  async function deleteItem(endpoint: string) {
    await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"}/api/v1/${endpoint}`, { method: "DELETE", credentials: "include" });
    await refreshAll();
  }

  async function handleLogout() {
    await fetch((process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000") + "/api/v1/auth/logout", { method: "POST", credentials: "include" });
    router.replace("/login");
  }

  if (loading) {
    return <main className="min-h-screen bg-[#08090B] text-[#A1A1AA] flex items-center justify-center text-sm">{t.verifying}</main>;
  }

  return (
    <main className="min-h-screen bg-[#08090B] text-[#F5F5F7] px-6 py-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <Link href="/" className="text-xs font-mono text-[#A1A1AA] hover:text-white">{t.home}</Link>
            <h1 className="text-2xl font-semibold mt-1">{t.title}</h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <LanguageSwitcher />
            <input value={searchQuery} onChange={(e) => handleSearch(e.target.value)} placeholder={t.search} className="w-60 bg-[#101114] border border-[#26282E] rounded-md px-3 py-2 text-xs text-white" />
            {user && (
              <div className="text-right">
                <p className="text-xs font-medium">{user.firstName} {user.lastName}</p>
                <p className="text-[11px] text-[#A1A1AA]">{user.email}</p>
              </div>
            )}
            <Link href="/request-project" className="px-3 py-2 rounded-md bg-[#2563EB] hover:bg-[#3B82F6] text-xs font-medium">{t.newReq}</Link>
            <button onClick={handleLogout} className="px-3 py-2 rounded-md border border-[#26282E] text-xs text-[#A1A1AA] hover:text-white">{t.signOut}</button>
          </div>
        </div>

        {searchResults && (
          <div className="bg-[#101114] border border-[#2563EB] rounded-lg p-4 space-y-2 text-xs">
            <div className="flex justify-between items-center">
              <span className="font-mono text-[#3B82F6]">&quot;{searchQuery}&quot;</span>
              <button onClick={() => { setSearchQuery(""); setSearchResults(null); }} className="text-[#A1A1AA] hover:text-white">✕</button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-[#A1A1AA]">
              <div><strong className="text-white">{t.tabs.leads}:</strong> {searchResults.leads.map((x: any) => x.contactName).join(", ") || "—"}</div>
              <div><strong className="text-white">{t.tabs.projects}:</strong> {searchResults.projects.map((x: any) => x.code).join(", ") || "—"}</div>
              <div><strong className="text-white">{t.tabs.tasks}:</strong> {searchResults.tasks.map((x: any) => x.key).join(", ") || "—"}</div>
              <div><strong className="text-white">{t.tabs.bugs}:</strong> {searchResults.bugs.map((x: any) => x.code).join(", ") || "—"}</div>
              <div><strong className="text-white">{t.tabs.knowledge}:</strong> {searchResults.articles.map((x: any) => x.title).join(", ") || "—"}</div>
              <div><strong className="text-white">{t.tabs.documents}:</strong> {searchResults.documents.map((x: any) => x.title).join(", ") || "—"}</div>
            </div>
          </div>
        )}

        {analytics && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-[#101114] border border-[#26282E] rounded-lg p-4">
              <p className="text-xs text-[#A1A1AA]">{t.kpi.rev}</p>
              <p className="text-2xl font-mono font-semibold text-[#22C55E] mt-1">${analytics.totalRevenue}</p>
              <p className="text-[11px] text-[#71717A] mt-1">{t.kpi.out} ${analytics.outstandingInvoices}</p>
            </div>
            <div className="bg-[#101114] border border-[#26282E] rounded-lg p-4">
              <p className="text-xs text-[#A1A1AA]">{t.kpi.proj}</p>
              <p className="text-2xl font-mono font-semibold mt-1">{analytics.activeProjects}</p>
              <p className="text-[11px] text-[#71717A] mt-1">{t.kpi.conv} {analytics.conversionRate}%</p>
            </div>
            <div className="bg-[#101114] border border-[#26282E] rounded-lg p-4">
              <p className="text-xs text-[#A1A1AA]">{t.kpi.tasks}</p>
              <p className="text-2xl font-mono font-semibold text-[#3B82F6] mt-1">{analytics.openTasks}</p>
              <p className="text-[11px] text-[#71717A] mt-1">{t.kpi.entries} {timeEntries.length}</p>
            </div>
            <div className="bg-[#101114] border border-[#26282E] rounded-lg p-4">
              <p className="text-xs text-[#A1A1AA]">{t.kpi.bugs}</p>
              <p className="text-2xl font-mono font-semibold text-[#F59E0B] mt-1">{analytics.openBugs}</p>
              <p className="text-[11px] text-[#EF4444] mt-1">{t.kpi.crit} {analytics.criticalBugs}</p>
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-2 border-b border-[#26282E] pb-3">
          {([
            ["leads", `${t.tabs.leads} (${leads.length})`],
            ["projects", `${t.tabs.projects} (${projects.length})`],
            ["tasks", `${t.tabs.tasks} (${tasks.length})`],
            ["bugs", `${t.tabs.bugs} (${bugs.length})`],
            ["invoices", `${t.tabs.invoices} (${invoices.length})`],
            ["time", `${t.tabs.time} (${timeEntries.length})`],
            ["hr", `${t.tabs.hr} (${employees.length}/${vacancies.length})`],
            ["documents", `${t.tabs.documents} (${documents.length})`],
            ["knowledge", `${t.tabs.knowledge} (${articles.length})`],
            ["chat", `${t.tabs.chat} (${messages.length})`],
          ] as [TabKey, string][]).map(([key, label]) => (
            <button key={key} onClick={() => setTab(key)} className={`px-3 py-1.5 rounded-md text-xs font-medium ${tab === key ? "bg-[#2563EB] text-white" : "bg-[#101114] text-[#A1A1AA] hover:text-white border border-[#26282E]"}`}>
              {label}
            </button>
          ))}
        </div>

        {tab === "leads" && (
          <div className="bg-[#101114] border border-[#26282E] rounded-lg divide-y divide-[#26282E]">
            {leads.map((lead) => (
              <div key={lead.id} className="px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <span className="font-medium">{lead.contactName}</span>
                  <p className="text-xs text-[#A1A1AA]">{lead.contactEmail} · {lead.projectType}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  {lead.estimatedBudget && <span className="font-mono text-[#22C55E] mr-2">${lead.estimatedBudget}</span>}
                  <select value={lead.status} onChange={(e) => patchStatus(`leads/${lead.id}`, e.target.value)} className="text-xs font-mono px-2 py-1.5 rounded bg-[#17191D] border border-[#26282E]">
                    {LEAD_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  {lead.status !== "PROJECT_CREATED" && (
                    <button onClick={async () => { if (await apiPost(`projects/from-lead/${lead.id}`, {})) setTab("projects"); }} className="text-xs px-2.5 py-1.5 rounded bg-[#16A34A] text-white font-medium">{t.actions.toProj}</button>
                  )}
                  <button onClick={() => deleteItem(`leads/${lead.id}`)} className="text-xs px-2.5 py-1.5 rounded border border-[#26282E] text-[#A1A1AA] hover:text-[#EF4444]">{t.actions.del}</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "projects" && (
          <div className="bg-[#101114] border border-[#26282E] rounded-lg divide-y divide-[#26282E]">
            {projects.map((p) => (
              <div key={p.id} className="px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#17191D] border border-[#26282E] text-[#3B82F6] mr-2">{p.code}</span>
                  <span className="font-medium">{p.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm text-[#22C55E]">{p.currency} {p.budget}</span>
                  <select value={p.status} onChange={(e) => patchStatus(`projects/${p.id}`, e.target.value)} className="text-xs font-mono px-2 py-1.5 rounded bg-[#17191D] border border-[#26282E]">
                    {PROJECT_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <button onClick={async () => { if (await apiPost("invoices", { projectId: p.id, subtotal: Number(p.budget), taxRate: 20, discount: 0 })) setTab("invoices"); }} className="text-xs px-3 py-1.5 rounded bg-[#2563EB] text-white font-medium">{t.actions.inv}</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "tasks" && (
          <div className="space-y-4">
            {projects.length > 0 && (
              <form onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); apiPost("tasks", { projectId: f.get("projectId"), title: f.get("title"), priority: f.get("priority") }, e.currentTarget); }} className="bg-[#101114] border border-[#26282E] rounded-lg p-4 grid grid-cols-1 md:grid-cols-4 gap-3">
                <select name="projectId" required className="bg-[#17191D] border border-[#26282E] rounded px-3 py-2 text-sm">{projects.map((p) => <option key={p.id} value={p.id}>{p.code}</option>)}</select>
                <input name="title" required placeholder="Task title" className="md:col-span-2 bg-[#17191D] border border-[#26282E] rounded px-3 py-2 text-sm" />
                <div className="flex gap-2">
                  <select name="priority" defaultValue="P2_MEDIUM" className="bg-[#17191D] border border-[#26282E] rounded px-2 py-2 text-xs font-mono">{PRIORITIES.map((p) => <option key={p} value={p}>{p}</option>)}</select>
                  <button type="submit" className="flex-1 bg-[#2563EB] rounded px-3 py-2 text-sm font-medium">{t.actions.add}</button>
                </div>
              </form>
            )}
            <div className="bg-[#101114] border border-[#26282E] rounded-lg divide-y divide-[#26282E]">
              {tasks.map((task) => (
                <div key={task.id} className="px-6 py-4 flex justify-between items-center gap-4">
                  <div><span className="text-xs font-mono text-[#3B82F6] mr-2">{task.key}</span><span className="font-medium">{task.title}</span></div>
                  <div className="flex items-center gap-2">
                    <select value={task.status} onChange={(e) => patchStatus(`tasks/${task.id}`, e.target.value)} className="text-xs font-mono px-2 py-1.5 rounded bg-[#17191D] border border-[#26282E]">
                      {TASK_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <button onClick={() => deleteItem(`tasks/${task.id}`)} className="text-xs px-2 py-1.5 rounded border border-[#26282E] text-[#A1A1AA] hover:text-[#EF4444]">{t.actions.del}</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "bugs" && (
          <div className="space-y-4">
            {projects.length > 0 && (
              <form onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); apiPost("bugs", { projectId: f.get("projectId"), module: f.get("module"), summary: f.get("summary"), description: f.get("summary"), stepsToReproduce: f.get("steps"), actualResult: f.get("actual"), expectedResult: f.get("expected"), severity: f.get("severity"), priority: "P1_HIGH" }, e.currentTarget); }} className="bg-[#101114] border border-[#26282E] rounded-lg p-4 grid grid-cols-1 md:grid-cols-3 gap-3">
                <select name="projectId" required className="bg-[#17191D] border border-[#26282E] rounded px-3 py-2 text-sm">{projects.map((p) => <option key={p.id} value={p.id}>{p.code}</option>)}</select>
                <input name="module" required placeholder="Module" className="bg-[#17191D] border border-[#26282E] rounded px-3 py-2 text-sm" />
                <input name="summary" required placeholder="Summary" className="bg-[#17191D] border border-[#26282E] rounded px-3 py-2 text-sm" />
                <input name="steps" required placeholder="Steps" className="bg-[#17191D] border border-[#26282E] rounded px-3 py-2 text-sm" />
                <input name="actual" required placeholder="Actual" className="bg-[#17191D] border border-[#26282E] rounded px-3 py-2 text-sm" />
                <input name="expected" required placeholder="Expected" className="bg-[#17191D] border border-[#26282E] rounded px-3 py-2 text-sm" />
                <select name="severity" defaultValue="MAJOR" className="bg-[#17191D] border border-[#26282E] rounded px-3 py-2 text-xs font-mono">{SEVERITIES.map((s) => <option key={s} value={s}>{s}</option>)}</select>
                <button type="submit" className="md:col-span-2 bg-[#EF4444] rounded px-3 py-2 text-sm font-medium">{t.actions.bug}</button>
              </form>
            )}
            <div className="bg-[#101114] border border-[#26282E] rounded-lg divide-y divide-[#26282E]">
              {bugs.map((b) => (
                <div key={b.id} className="px-6 py-4 flex justify-between items-center gap-4">
                  <div><span className="text-xs font-mono text-[#EF4444] mr-2">{b.code}</span><span className="font-medium">{b.summary}</span></div>
                  <select value={b.status} onChange={(e) => patchStatus(`bugs/${b.id}`, e.target.value)} className="text-xs font-mono px-2 py-1.5 rounded bg-[#17191D] border border-[#26282E]">
                    {BUG_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "invoices" && (
          <div className="bg-[#101114] border border-[#26282E] rounded-lg divide-y divide-[#26282E]">
            {invoices.map((inv) => (
              <div key={inv.id} className="px-6 py-4 flex justify-between items-center gap-4">
                <div><span className="font-mono text-sm font-semibold">{inv.invoiceNo}</span><p className="text-xs text-[#A1A1AA]">Subtotal: {inv.currency} {inv.subtotal} + Tax: {inv.taxAmount}</p></div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-semibold text-[#22C55E]">{inv.currency} {inv.totalAmount}</span>
                  <select value={inv.status} onChange={(e) => patchStatus(`invoices/${inv.id}`, e.target.value)} className="text-xs font-mono px-2 py-1.5 rounded bg-[#17191D] border border-[#26282E]">
                    {INVOICE_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "time" && (
          <div className="space-y-4">
            {tasks.length > 0 && (
              <form onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); apiPost("time-entries/start", { taskId: f.get("taskId"), billable: true }, e.currentTarget); }} className="bg-[#101114] border border-[#26282E] rounded-lg p-4 flex gap-3">
                <select name="taskId" required className="flex-1 bg-[#17191D] border border-[#26282E] rounded px-3 py-2 text-sm">{tasks.map((task) => <option key={task.id} value={task.id}>{task.key} — {task.title}</option>)}</select>
                <button type="submit" className="bg-[#16A34A] rounded px-4 py-2 text-sm font-medium">{t.actions.start}</button>
              </form>
            )}
            <div className="bg-[#101114] border border-[#26282E] rounded-lg divide-y divide-[#26282E]">
              {timeEntries.map((te) => (
                <div key={te.id} className="px-6 py-4 flex justify-between items-center">
                  <div><span className="font-mono text-xs text-[#3B82F6] mr-2">{te.task?.key}</span><span className="font-medium">{te.task?.title}</span></div>
                  {!te.endedAt ? <button onClick={() => apiPost(`time-entries/${te.id}/stop`, {})} className="text-xs px-3 py-1.5 rounded bg-[#EF4444] text-white font-medium">{t.actions.stop}</button> : <span className="text-xs font-mono text-[#22C55E]">{te.durationMin} min</span>}
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "hr" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <form onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); apiPost("hr/employees", { firstName: f.get("firstName"), lastName: f.get("lastName"), email: f.get("email"), departmentName: f.get("dept"), position: f.get("position"), hourlyCost: f.get("rate") }, e.currentTarget); }} className="bg-[#101114] border border-[#26282E] rounded-lg p-4 grid grid-cols-2 gap-2">
                <input name="firstName" required placeholder="First Name" className="bg-[#17191D] border border-[#26282E] rounded px-2.5 py-1.5 text-xs" />
                <input name="lastName" required placeholder="Last Name" className="bg-[#17191D] border border-[#26282E] rounded px-2.5 py-1.5 text-xs" />
                <input name="email" type="email" required placeholder="Email" className="bg-[#17191D] border border-[#26282E] rounded px-2.5 py-1.5 text-xs" />
                <input name="dept" required placeholder="Department" className="bg-[#17191D] border border-[#26282E] rounded px-2.5 py-1.5 text-xs" />
                <input name="position" required placeholder="Position" className="bg-[#17191D] border border-[#26282E] rounded px-2.5 py-1.5 text-xs" />
                <input name="rate" type="number" required placeholder="Rate ($/h)" className="bg-[#17191D] border border-[#26282E] rounded px-2.5 py-1.5 text-xs" />
                <button type="submit" className="col-span-2 bg-[#2563EB] rounded py-1.5 text-xs font-medium">{t.actions.add}</button>
              </form>
              <div className="bg-[#101114] border border-[#26282E] rounded-lg divide-y divide-[#26282E]">
                {employees.map((emp) => (
                  <div key={emp.id} className="px-4 py-3 flex justify-between text-xs">
                    <div><p className="font-medium">{emp.user?.firstName} {emp.user?.lastName}</p><p className="text-[#A1A1AA]">{emp.position}</p></div>
                    <span className="font-mono text-[#22C55E]">${emp.hourlyCost}/h</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <form onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); apiPost("hr/vacancies", { title: f.get("title"), department: f.get("dept"), salaryRange: f.get("salary") }, e.currentTarget); }} className="bg-[#101114] border border-[#26282E] rounded-lg p-4 grid grid-cols-2 gap-2">
                <input name="title" required placeholder="Vacancy Title" className="col-span-2 bg-[#17191D] border border-[#26282E] rounded px-2.5 py-1.5 text-xs" />
                <input name="dept" required placeholder="Department" className="bg-[#17191D] border border-[#26282E] rounded px-2.5 py-1.5 text-xs" />
                <input name="salary" placeholder="Salary" className="bg-[#17191D] border border-[#26282E] rounded px-2.5 py-1.5 text-xs" />
                <button type="submit" className="col-span-2 bg-[#2563EB] rounded py-1.5 text-xs font-medium">{t.actions.add}</button>
              </form>
              <div className="bg-[#101114] border border-[#26282E] rounded-lg divide-y divide-[#26282E]">
                {vacancies.map((v) => (
                  <div key={v.id} className="px-4 py-3 flex justify-between items-center text-xs">
                    <div><p className="font-medium">{v.title}</p><p className="text-[#A1A1AA]">{v.department}</p></div>
                    <button onClick={() => deleteItem(`hr/vacancies/${v.id}`)} className="text-[#A1A1AA] hover:text-[#EF4444]">{t.actions.del}</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "documents" && (
          <div className="space-y-4">
            <form onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); apiPost("documents", { title: f.get("title"), projectId: f.get("projectId") || undefined }, e.currentTarget); }} className="bg-[#101114] border border-[#26282E] rounded-lg p-4 grid grid-cols-1 md:grid-cols-4 gap-3">
              <input name="title" required placeholder="Document Title" className="md:col-span-2 bg-[#17191D] border border-[#26282E] rounded px-3 py-2 text-sm" />
              <select name="projectId" className="bg-[#17191D] border border-[#26282E] rounded px-3 py-2 text-sm"><option value="">General Vault</option>{projects.map((p) => <option key={p.id} value={p.id}>{p.code}</option>)}</select>
              <button type="submit" className="bg-[#2563EB] rounded px-3 py-2 text-sm font-medium">{t.actions.add}</button>
            </form>
            <div className="bg-[#101114] border border-[#26282E] rounded-lg divide-y divide-[#26282E]">
              {documents.map((d) => (
                <div key={d.id} className="px-6 py-4 flex justify-between items-center text-sm">
                  <div><p className="font-medium">{d.title}</p><p className="text-xs font-mono text-[#71717A]">{d.objectKey}</p></div>
                  <button onClick={() => deleteItem(`documents/${d.id}`)} className="text-xs text-[#A1A1AA] hover:text-[#EF4444]">{t.actions.del}</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "knowledge" && (
          <div className="space-y-4">
            <form onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); apiPost("knowledge", { title: f.get("title"), category: f.get("category"), content: f.get("content") }, e.currentTarget); }} className="bg-[#101114] border border-[#26282E] rounded-lg p-4 space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input name="title" required placeholder="Article Title" className="md:col-span-2 bg-[#17191D] border border-[#26282E] rounded px-3 py-2 text-sm" />
                <input name="category" defaultValue="Engineering" className="bg-[#17191D] border border-[#26282E] rounded px-3 py-2 text-sm" />
              </div>
              <textarea name="content" required rows={2} placeholder="Content..." className="w-full bg-[#17191D] border border-[#26282E] rounded px-3 py-2 text-sm" />
              <button type="submit" className="bg-[#2563EB] rounded px-4 py-2 text-sm font-medium">{t.actions.add}</button>
            </form>
            <div className="bg-[#101114] border border-[#26282E] rounded-lg divide-y divide-[#26282E]">
              {articles.map((a) => (
                <div key={a.id} className="px-6 py-4 space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{a.title}</span>
                    <button onClick={() => deleteItem(`knowledge/${a.id}`)} className="text-xs text-[#A1A1AA] hover:text-[#EF4444]">{t.actions.del}</button>
                  </div>
                  <p className="text-xs text-[#A1A1AA]">{a.content}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "chat" && (
          <div className="bg-[#101114] border border-[#26282E] rounded-lg p-4 space-y-4">
            <div className="space-y-3 max-h-80 overflow-y-auto">
              {messages.map((m) => (
                <div key={m.id} className="bg-[#17191D] border border-[#26282E] rounded p-3">
                  <div className="flex justify-between text-xs text-[#A1A1AA]">
                    <span className="font-medium text-white">{m.senderName} <span className="text-[#3B82F6]">#{m.channel}</span></span>
                    <span>{new Date(m.createdAt).toLocaleTimeString()}</span>
                  </div>
                  <p className="text-sm mt-1">{m.body}</p>
                </div>
              ))}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); apiPost("messages", { channel: f.get("channel"), body: f.get("body") }, e.currentTarget); }} className="flex gap-2">
              <select name="channel" defaultValue="general" className="bg-[#17191D] border border-[#26282E] rounded px-3 py-2 text-xs font-mono">
                <option value="general">#general</option>
                <option value="engineering">#engineering</option>
                <option value="sales">#sales</option>
              </select>
              <input name="body" required placeholder="Message..." className="flex-1 bg-[#17191D] border border-[#26282E] rounded px-3 py-2 text-sm" />
              <button type="submit" className="bg-[#2563EB] rounded px-4 py-2 text-sm font-medium">{t.actions.send}</button>
            </form>
          </div>
        )}
      </div>
    </main>
  );
}
