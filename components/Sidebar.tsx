"use client";

import { Buildings, CaretUpDown, ChartDonut, CheckSquare, CirclesFour, Gear, Handshake, PlayCircle, SidebarSimple, UsersThree } from "@phosphor-icons/react";
import Link from "next/link";

const navigation = [
  { label: "Dashboard", icon: CirclesFour, active: true },
  { label: "Clients", icon: UsersThree },
  { label: "Workspaces", icon: Buildings },
  { label: "Playbooks", icon: PlayCircle },
  { label: "My work", icon: CheckSquare, count: 8 },
];

export function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Main navigation">
      <div className="brand"><span className="brand-mark" aria-hidden="true"><i /><i /><i /></span><span>Maventra</span></div>
      <button className="organisation-switcher" type="button" aria-label="Switch organisation">
        <span className="organisation-logo">NL</span><span><b>Northlight Studio</b><small>Growth plan</small></span><CaretUpDown size={16} />
      </button>
      <nav>
        <p className="nav-label">Workspace</p>
        {navigation.map(({ label, icon: Icon, active, count }) => (
          <Link href="#" className={active ? "nav-item active" : "nav-item"} key={label} aria-current={active ? "page" : undefined}>
            <Icon size={19} weight={active ? "fill" : "regular"} /><span>{label}</span>{count && <em>{count}</em>}
          </Link>
        ))}
        <p className="nav-label second">Insights</p>
        <Link href="#" className="nav-item"><ChartDonut size={19} /><span>Reports</span></Link>
      </nav>
      <div className="sidebar-bottom">
        <Link href="#" className="nav-item"><Handshake size={19} /><span>Help centre</span></Link>
        <Link href="#" className="nav-item"><Gear size={19} /><span>Settings</span></Link>
        <div className="profile"><span className="avatar">AK</span><span><b>Amelia King</b><small>amelia@northlight.co</small></span><button aria-label="Collapse sidebar"><SidebarSimple size={18} /></button></div>
      </div>
    </aside>
  );
}
