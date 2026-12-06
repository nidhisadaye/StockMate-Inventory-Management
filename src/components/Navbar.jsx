import { Search, Bell, Menu, ChevronDown } from 'lucide-react';
export default function Navbar({ page, onMenu, query, setQuery }) {
  return <header className="topbar"><button className="icon-button menu-toggle" onClick={onMenu} aria-label="Open menu"><Menu size={20}/></button><div className="crumb"><span>Workspace</span><b>/</b><strong>{page}</strong></div><label className="global-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search this page..."/><kbd>⌘ K</kbd></label><button className="icon-button notification" aria-label="Notifications"><Bell size={19}/><i/></button><div className="profile"><div className="avatar">N</div><div className="profile-name"><strong>Nidhi</strong><span>Store manager</span></div><ChevronDown size={16} className="muted-icon"/></div></header>
}

