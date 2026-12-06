import { ShoppingBasket, PanelLeftClose } from 'lucide-react';
import { navigation } from '../data/demoData';
export default function Sidebar({ page, setPage, open, close }) {
 const groups=[...new Set(navigation.map(x=>x.section))];
 return <><div className={'sidebar-backdrop '+(open?'shown':'')} onClick={close}/><aside className={'sidebar '+(open?'sidebar-open':'')}><div className="brand"><div className="brand-icon"><ShoppingBasket size={20}/></div><div><b>StockMate</b><span>INVENTORY SUITE</span></div><button className="icon-button collapse" onClick={close} aria-label="Close menu"><PanelLeftClose size={17}/></button></div><div className="store-switch"><div className="store-avatar">M</div><div><strong>Market & Main</strong><span>Supermarket · Mumbai</span></div></div><nav>{groups.map(section=><div className="nav-group" key={section}><p>{section}</p>{navigation.filter(x=>x.section===section).map(({label,page:target,icon:Icon})=><button key={label} className={'nav-link '+(page===target?'active':'')} onClick={()=>{setPage(target);close()}}><Icon size={18}/><span>{label}</span>{target==='Stock Transactions'&&<span className="nav-count">3</span>}</button>)}</div>)}</nav><div className="sidebar-bottom"><div className="sidebar-foot"><span className="online-dot"/> Local workspace <span className="version">v1.0</span></div></div></aside></>
}


