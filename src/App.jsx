import { useState } from 'react';
import { Check, X } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import RecordModal from './components/RecordModal';
import Dashboard from './pages/Dashboard';
import ModulePage from './pages/ModulePage';
import Reports from './pages/Reports';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import { modules } from './data/demoData';
export default function App() {
 const [screen,setScreen]=useState('landing');
 const [page,setPage]=useState('Dashboard');
 const [open,setOpen]=useState(false);
 const [query,setQuery]=useState('');
 const [records,setRecords]=useState(()=>Object.fromEntries(Object.entries(modules).map(([k,v])=>[k,v.data])));
 const [modal,setModal]=useState(null);
 const [toast,setToast]=useState('');
 const notify=message=>{setToast(message);setTimeout(()=>setToast(''),3200)};
 const module=modules[page];
 if(screen==='landing') return <LandingPage onLogin={()=>setScreen('login')}/>;
 if(screen==='login') return <LoginPage onBack={()=>setScreen('landing')} onLogin={()=>setScreen('workspace')}/>;
 const save=value=>{
  const current=records[page]||[];
  if(modal.record){setRecords({...records,[page]:current.map(r=>r===modal.record?value:r)});notify(`${module.singular} updated`)}
  else{
   if(module.autoIncrementKey&&!value[module.autoIncrementKey]){const key=module.autoIncrementKey;value={...value,[key]:Math.max(0,...current.map(r=>Number(r[key])||0))+1}}
   setRecords({...records,[page]:[value,...current]});notify(`${module.singular} added`)
  }
  setModal(null)
 };
 const remove=record=>{if(!window.confirm(`Delete this ${module.singular}? This only removes this browser-session record.`))return;setRecords({...records,[page]:records[page].filter(r=>r!==record)});notify(`${module.singular} deleted`)};
 return <div className="app-shell"><Sidebar page={page} setPage={p=>{setPage(p);setQuery('')}} open={open} close={()=>setOpen(false)}/><main className="main-area"><Navbar page={page} onMenu={()=>setOpen(true)} query={query} setQuery={setQuery} records={records} setPage={setPage} onLogout={()=>{setPage('Dashboard');setScreen('landing')}}/><div key={page} className="content-area page-enter">{page==='Dashboard'?<Dashboard setPage={setPage} records={records}/>:page==='Reports'?<Reports setPage={setPage} records={records}/>:module?<ModulePage page={page} module={module} rows={records[page]} records={records} search={query} onAdd={()=>setModal({record:null})} onEdit={record=>setModal({record})} onDelete={remove}/>:<div className="empty-page"><h1>Coming soon</h1><p>This section is being prepared.</p></div>}</div></main>{modal&&module&&<RecordModal module={module} record={modal.record} onClose={()=>setModal(null)} onSave={save}/ >}{toast&&<div className="toast"><Check size={17}/>{toast}<button onClick={()=>setToast('')} aria-label="Dismiss"><X size={15}/></button></div>}</div>
}
