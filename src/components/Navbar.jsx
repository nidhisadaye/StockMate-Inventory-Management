import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeftRight, Bell, CheckCheck, ChevronDown, LogOut, Menu, Package, ReceiptText, Search } from 'lucide-react';
const money = value => `₹${Number(value||0).toLocaleString('en-IN',{maximumFractionDigits:0})}`;
const formatTime = value => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? 'Recently' : date.toLocaleString(undefined,{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'});
};
export default function Navbar({ page, onMenu, query, setQuery, onLogout, records={}, setPage }) {
  const [notificationsOpen,setNotificationsOpen]=useState(false);
  const [readIds,setReadIds]=useState(()=>new Set());
  const notificationRef=useRef(null);
  const notifications=useMemo(()=>{
    const items=[];
    const products=records.Products||[];
    const low=products.filter(product=>Number(product.quantity??product.Quantity??0)<=Number(product.reorder_level??10));
    if(low.length){
      const names=low.slice(0,2).map(product=>product.product_name??product.Product_Name).join(', ');
      const extra=low.length>2?` +${low.length-2} more`:'';
      items.push({id:`low-stock-${low.length}`,title:`${low.length} products need restocking`,detail:`${names}${extra} · 10 units or fewer`,time:'Inventory alert',page:'Products',icon:Package,tone:'coral'});
    }
    const latestSale=[...(records.Sales||[])].sort((a,b)=>new Date(b.sale_date)-new Date(a.sale_date))[0];
    if(latestSale){
      items.push({id:`sale-${latestSale.sale_id}`,title:`Sale ${latestSale.invoice_number||`#${latestSale.sale_id}`} recorded`,detail:`${money(latestSale.total_amount)} · ${latestSale.sale_status||'Recorded'}`,time:formatTime(latestSale.sale_date),page:'Sales',icon:ReceiptText,tone:'violet'});
    }
    const latestMovement=[...(records['Stock Transactions']||[])].sort((a,b)=>new Date(b.TransactionDate)-new Date(a.TransactionDate))[0];
    if(latestMovement){
      const product=products.find(item=>Number(item.product_id)===Number(latestMovement.ProductID));
      const movement=latestMovement.TransactionType==='IN'?'received':'issued';
      items.push({id:`movement-${latestMovement.TransactionID}`,title:`Stock ${movement}`,detail:`${latestMovement.Quantity} units · ${product?.product_name||`Product ${latestMovement.ProductID}`}`,time:formatTime(latestMovement.TransactionDate),page:'Stock Transactions',icon:ArrowLeftRight,tone:latestMovement.TransactionType==='IN'?'aqua':'gold'});
    }
    return items;
  },[records]);
  const unreadCount=notifications.filter(item=>!readIds.has(item.id)).length;
  useEffect(()=>{
    if(!notificationsOpen)return undefined;
    const closeOnOutside=event=>{if(!notificationRef.current?.contains(event.target))setNotificationsOpen(false);};
    const closeOnEscape=event=>{if(event.key==='Escape')setNotificationsOpen(false);};
    document.addEventListener('mousedown',closeOnOutside);
    document.addEventListener('keydown',closeOnEscape);
    return ()=>{document.removeEventListener('mousedown',closeOnOutside);document.removeEventListener('keydown',closeOnEscape);};
  },[notificationsOpen]);
  const openNotification=item=>{
    setReadIds(current=>new Set([...current,item.id]));
    setNotificationsOpen(false);
    setQuery('');
    setPage(item.page);
  };
  const markAllRead=()=>setReadIds(new Set(notifications.map(item=>item.id)));
  return <header className="topbar"><button className="icon-button menu-toggle" onClick={onMenu} aria-label="Open menu"><Menu size={20}/></button><div className="crumb"><span>Workspace</span><b>/</b><strong>{page}</strong></div><label className="global-search"><Search size={17}/><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search this page..."/><kbd>⌘ K</kbd></label><div className="notification-wrap" ref={notificationRef}><button className="icon-button notification" aria-label={unreadCount?`Notifications, ${unreadCount} unread`:'Notifications'} aria-expanded={notificationsOpen} aria-haspopup="dialog" onClick={()=>setNotificationsOpen(value=>!value)}><Bell size={19}/>{unreadCount>0&&<span className="notification-badge">{unreadCount}</span>}</button>{notificationsOpen&&<section className="notifications-popover" role="dialog" aria-label="Notifications"><div className="notifications-head"><div><strong>Notifications</strong><span>{unreadCount?`${unreadCount} unread`:'You’re all caught up'}</span></div>{unreadCount>0&&<button onClick={markAllRead}><CheckCheck size={14}/> Mark all read</button>}</div><div className="notifications-list" aria-live="polite">{notifications.length?notifications.map(item=>{const Icon=item.icon;const isRead=readIds.has(item.id);return <button className={`notification-item ${isRead?'is-read':''}`} key={item.id} onClick={()=>openNotification(item)}><span className={`notification-item-icon ${item.tone}`}><Icon size={16}/></span><span className="notification-item-copy"><strong>{item.title}</strong><small>{item.detail}</small><time>{item.time}</time></span>{!isRead&&<i className="notification-unread-dot"/>}</button>}):<div className="notifications-empty"><span><Bell size={18}/></span><strong>No notifications yet</strong><small>Updates will appear here as your store activity changes.</small></div>}</div><div className="notifications-foot">Updates from your inventory workspace</div></section>}</div><div className="profile"><div className="avatar">N</div><div className="profile-name"><strong>Nidhi</strong><span>Store manager</span></div><ChevronDown size={16} className="muted-icon"/></div><button className="logout-button" onClick={onLogout}><LogOut size={15}/><span>Log out</span></button></header>;
}
