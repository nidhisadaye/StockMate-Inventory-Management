import { ArrowDownRight, ArrowUpRight, Download, Package, ReceiptText, TrendingUp } from 'lucide-react';
import { useMemo, useState } from 'react';
const money = value => `₹${Number(value||0).toLocaleString('en-IN',{maximumFractionDigits:0})}`;
const dateKey = date => `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
export default function Reports({setPage, records}) {
  const [period,setPeriod]=useState('This week');
  const now=new Date();
  const sales=records.Sales||[];
  const completed=sales.filter(sale=>String(sale.sale_status||'').toLowerCase()==='completed');
  const lowStock=(records.Products||[]).filter(product=>Number(product.quantity??product.Quantity??0)<=Number(product.reorder_level??10));
  const chart=useMemo(()=>{
    const points=[];
    if(period==='This month'){
      const days=new Date(now.getFullYear(),now.getMonth()+1,0).getDate();
      for(let day=1;day<=days;day++){const date=new Date(now.getFullYear(),now.getMonth(),day);points.push({key:dateKey(date),day:String(day),sales:0});}
    } else {
      const monday=new Date(now.getFullYear(),now.getMonth(),now.getDate());monday.setDate(monday.getDate()-((monday.getDay()+6)%7));
      for(let i=0;i<7;i++){const date=new Date(monday);date.setDate(monday.getDate()+i);points.push({key:dateKey(date),day:date.toLocaleDateString(undefined,{weekday:'short'}),sales:0});}
    }
    completed.forEach(sale=>{const date=new Date(sale.sale_date);if(Number.isNaN(date.getTime()))return;const point=points.find(item=>item.key===dateKey(date));if(point)point.sales+=Number(sale.total_amount)||0;});
    return points;
  },[completed,period]);
  const range=period==='This week'?`${new Date(now.getFullYear(),now.getMonth(),now.getDate()-((now.getDay()+6)%7)).toLocaleDateString(undefined,{month:'short',day:'numeric'})} – ${new Date(now.getFullYear(),now.getMonth(),now.getDate()-((now.getDay()+6)%7)+6).toLocaleDateString(undefined,{month:'short',day:'numeric'})}`:now.toLocaleDateString(undefined,{month:'long',year:'numeric'});
  const total=chart.reduce((sum,item)=>sum+item.sales,0);
  return <><div className="page-heading"><div><div className="eyebrow">INSIGHTS & ANALYTICS</div><h1>Reports</h1><p>Business performance at a glance.</p></div><button className="button button-outline" onClick={()=>window.print()}><Download size={16}/> Export report</button></div>
    <div className="report-metrics"><article><span><TrendingUp size={17}/> Revenue this {period==='This week'?'week':'month'}</span><strong>{money(total)}</strong><small>{range}</small></article><article><span><ReceiptText size={17}/> Completed sales</span><strong>{completed.length}</strong><small>Recorded transactions</small></article><article><span><Package size={17}/> Stock at risk</span><strong>{lowStock.length} products</strong><small className="risk-text"><ArrowDownRight size={14}/> At or below reorder level</small></article></div>
    <section className="panel report-panel"><div className="panel-head"><div><h2>Sales summary</h2><span>Daily revenue · {range}</span></div><select className="period-select" value={period} onChange={event=>setPeriod(event.target.value)}><option>This week</option><option>This month</option></select></div><div className="report-bars">{chart.map(point=><div key={point.key} className="bar-group"><div className="bar-value">{point.sales?money(point.sales):'—'}</div><div className="bar-track"><i style={{height:`${Math.max(4,total?point.sales/Math.max(...chart.map(item=>item.sales),1)*100:4)}%`}}/></div><span>{period==='This month'&&point.day!=='1'&&Number(point.day)%5!==0?'':point.day}</span></div>)}</div></section>
    <section className="report-shortcuts"><button onClick={()=>setPage('Sales')}><ReceiptText size={18}/><span><strong>Sales register</strong><small>{sales.length} invoices</small></span><b>View →</b></button><button onClick={()=>setPage('Products')}><Package size={18}/><span><strong>Inventory report</strong><small>{(records.Products||[]).length} products</small></span><b>View →</b></button></section></>;
}

