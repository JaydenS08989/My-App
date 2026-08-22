"use client";

import { ArrowRight, Bell, CalendarBlank, CaretDown, Check, Clock, DotsThree, FileText, ListChecks, MagnifyingGlass, WarningCircle } from "@phosphor-icons/react";
import { Sidebar } from "./Sidebar";

const attention = [
  { icon: FileText, tone: "danger", title: "8 overdue requests", detail: "Across 4 client workspaces" },
  { icon: WarningCircle, tone: "warning", title: "3 blocked tasks", detail: "Waiting for internal action" },
  { icon: ListChecks, tone: "violet", title: "5 approvals pending", detail: "Oldest waiting for 6 days" },
];

const workspaces = [
  { initials: "OR", colour: "blue", name: "Oakridge brand refresh", client: "Oakridge & Co.", status: "At risk", tone: "danger", progress: 68, due: "28 Aug" },
  { initials: "SV", colour: "green", name: "CRM implementation", client: "Sovereign Ventures", status: "Active", tone: "success", progress: 46, due: "12 Sep" },
  { initials: "NF", colour: "amber", name: "2026 digital strategy", client: "Northfield Foods", status: "Waiting on client", tone: "warning", progress: 32, due: "19 Sep" },
  { initials: "MS", colour: "purple", name: "Website onboarding", client: "Meridian Systems", status: "Active", tone: "success", progress: 81, due: "2 Sep" },
];

export function Dashboard() {
  return <div className="app-shell">
    <Sidebar />
    <main>
      <header className="topbar">
        <button className="mobile-menu" aria-label="Open navigation">☰</button>
        <div className="search"><MagnifyingGlass size={18} /><span>Search clients, workspaces and tasks</span><kbd>⌘ K</kbd></div>
        <button className="icon-button" aria-label="Notifications"><Bell size={20} /><i /></button>
        <button className="top-avatar" aria-label="Open profile">AK</button>
      </header>
      <div className="content">
        <section className="welcome"><div><p className="eyebrow">Saturday, 22 August</p><h1>Good morning, Amelia</h1><p>Here’s what needs your attention across Northlight Studio.</p></div><button className="primary-button">Create workspace <CaretDown size={15} weight="bold" /></button></section>

        <section aria-labelledby="attention-heading"><div className="section-heading"><div><h2 id="attention-heading">Requires attention</h2><p>Items that may be holding up client delivery.</p></div><button className="text-button">View all <ArrowRight size={16} /></button></div>
          <div className="attention-grid">{attention.map(({ icon: Icon, tone, title, detail }) => <article className="attention-card" key={title}><span className={`attention-icon ${tone}`}><Icon size={21} weight="duotone" /></span><div><h3>{title}</h3><p>{detail}</p></div><ArrowRight className="card-arrow" size={17} /></article>)}</div>
        </section>

        <section className="workspace-section" aria-labelledby="workspace-heading"><div className="section-heading"><div><h2 id="workspace-heading">Workspace overview</h2><p>Your active client engagements at a glance.</p></div><button className="text-button">All workspaces <ArrowRight size={16} /></button></div>
          <div className="table-wrap"><table><thead><tr><th>Workspace</th><th>Status</th><th>Progress</th><th>Target date</th><th><span className="sr-only">Actions</span></th></tr></thead><tbody>{workspaces.map((workspace) => <tr key={workspace.name}><td><div className="workspace-name"><span className={`client-mark ${workspace.colour}`}>{workspace.initials}</span><span><b>{workspace.name}</b><small>{workspace.client}</small></span></div></td><td><span className={`status ${workspace.tone}`}><i />{workspace.status}</span></td><td><div className="progress-cell"><span className="progress-track"><i style={{ width: `${workspace.progress}%` }} /></span><b>{workspace.progress}%</b></div></td><td><span className="due-date"><CalendarBlank size={16} />{workspace.due}</span></td><td><button className="row-action" aria-label={`Actions for ${workspace.name}`}><DotsThree size={20} weight="bold" /></button></td></tr>)}</tbody></table></div>
        </section>

        <div className="lower-grid"><section><div className="section-heading compact"><div><h2>My work</h2><p>Tasks assigned to you.</p></div><button className="text-button">View all <ArrowRight size={16} /></button></div><div className="panel task-list">
          <Task title="Review discovery questionnaire" meta="Oakridge brand refresh" due="Due today" danger />
          <Task title="Prepare stakeholder workshop" meta="2026 digital strategy" due="Due tomorrow" />
          <Task title="Confirm tracking requirements" meta="Website onboarding" due="25 Aug" />
        </div></section>
        <section><div className="section-heading compact"><div><h2>Recent activity</h2><p>Latest updates across your team.</p></div></div><div className="panel activity-list">
          <Activity initials="JM" text={<><b>James Miller</b> completed <strong>Brand asset upload</strong></>} time="12 minutes ago" />
          <Activity initials="SC" text={<><b>Sofia Chen</b> approved <strong>Information architecture</strong></>} time="46 minutes ago" approved />
          <Activity initials="ME" text={<><b>Marcus Evans</b> added a comment in <strong>CRM implementation</strong></>} time="2 hours ago" />
        </div></section></div>
      </div>
    </main>
  </div>;
}

function Task({ title, meta, due, danger = false }: { title: string; meta: string; due: string; danger?: boolean }) { return <div className="task"><button aria-label={`Complete ${title}`}><Check size={14} weight="bold" /></button><span><b>{title}</b><small>{meta}</small></span><em className={danger ? "overdue" : ""}><Clock size={14} />{due}</em></div>; }
function Activity({ initials, text, time, approved = false }: { initials: string; text: React.ReactNode; time: string; approved?: boolean }) { return <div className="activity"><span className={approved ? "activity-avatar approved" : "activity-avatar"}>{approved ? <Check size={15} weight="bold" /> : initials}</span><span><p>{text}</p><small>{time}</small></span></div>; }
