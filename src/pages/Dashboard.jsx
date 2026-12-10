import { ArrowDownRight, ArrowRight, ArrowUpRight, Boxes, CircleDollarSign, ContactRound, Package, ShoppingBag, TrendingUp, TriangleAlert, Users } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useEffect, useState } from 'react';
const money = value => `₹${Number(value || 0).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
const dayKey = value => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '' : `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
};
const getStock = product => Number(product.quantity ?? product.Quantity ?? 0);
const getName = product => product.product_name ?? product.Product_Name ?? 'Unnamed product';
const getCategoryId = product => product.category_id ?? product.Category_ID;
const colors = ['#44c9b6','#8075e8','#f18778','#e3b94f','#5da9d5','#d986b4'];
function getChartData(sales, period, now) {
  const data = new Map();
  if (period === 'This month') {
    const year = now.getFullYear(), month = now.getMonth();
    const days = new Date(year, month + 1, 0).getDate();
    for (let day=1; day<=days; day++) data.set(`${year}-${String(month+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`, { day: String(day), sales: 0 });
    sales.forEach(sale => { const key=dayKey(sale.sale_date); if(data.has(key)) data.get(key).sales += Number(sale.total_amount)||0; });
  } else {
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    start.setDate(start.getDate() - ((start.getDay()+6)%7));
    for (let i=0; i<7; i++) { const date=new Date(start); date.setDate(start.getDate()+i); data.set(dayKey(date), { day: date.toLocaleDateString(undefined,{weekday:'short'}), sales: 0 }); }
    sales.forEach(sale => { const key=dayKey(sale.sale_date); if(data.has(key)) data.get(key).sales += Number(sale.total_amount)||0; });
  }
  return [...data.values()];
}
export default function Dashboard({ setPage, records }) {
  const now = new Date();
  const [period, setPeriod] = useState('This week');
  const categories = records.Categories || [];
  const products = records.Products || [];
  const sales = records.Sales || [];
  const suppliers = records.Suppliers || [];
  const customers = records.Customers || [];
  const low = products.filter(product => getStock(product) <= Number(product.reorder_level ?? product.reorderLevel ?? 10));
  const categoryName = product => categories.find(item => Number(item.category_id) === Number(getCategoryId(product)))?.category_name || 'Uncategorised';
  const distribution = categories.map(category => ({ name: category.category_name, value: products.filter(product => Number(getCategoryId(product)) === Number(category.category_id)).length, color: colors[categories.indexOf(category)%colors.length] })).filter(item=>item.value);
  const uncategorised = products.filter(product=>!categories.some(category=>Number(category.category_id)===Number(getCategoryId(product)))).length;
  if (uncategorised) distribution.push({name:'Other',value:uncategorised,color:colors[4]});
  const completedSales = sales.filter(sale=>String(sale.sale_status||'').toLowerCase()==='completed');
  const totalRevenue = completedSales.reduce((sum,sale)=>sum+(Number(sale.total_amount)||0),0);
  const chartData = getChartData(completedSales, period, now);
  const currentTotal = chartData.reduce((sum,item)=>sum+item.sales,0);
  const currentTime = now.getHours();
  const greeting = currentTime < 12 ? 'Good morning' : currentTime < 18 ? 'Good afternoon' : 'Good evening';
  const recentSales = [...sales].sort((a,b)=>new Date(b.sale_date)-new Date(a.sale_date)).slice(0,5);
  const customerName = id => customers.find(customer=>Number(customer.customer_id)===Number(id))?.customer_name || 'Walk-in customer';
  const stockRows = [...(records['Stock Transactions']||[])].sort((a,b)=>new Date(b.TransactionDate)-new Date(a.TransactionDate)).slice(0,4);
  const metrics = [
    {name:'Total products',value:products.length,icon:Package,color:'mint'},
    {name:'Categories',value:categories.length,icon:Boxes,color:'sage'},
    {name:'Suppliers',value:suppliers.length,icon:ContactRound,color:'sand'},
    {name:'Customers',value:customers.length,icon:Users,color:'lavender'},
    {name:'Sales',value:sales.length,icon:ShoppingBag,color:'mint'},
    {name:'Total revenue',value:money(totalRevenue),icon:CircleDollarSign,color:'sage'},
    {name:'Low stock items',value:String(low.length).padStart(2,'0'),icon:TriangleAlert,color:'rose'},
  ];
  return <div className="dashboard-page">
    <div className="dashboard-hero"><div className="page-heading"><div><div className="eyebrow">{now.toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric',year:'numeric'})}</div><h1>{greeting}, Nidhi <span>✦</span></h1><p>Here’s what’s happening at your store today.</p></div><button className="button button-outline" onClick={()=>setPage('Reports')}><TrendingUp size={16}/> View reports</button></div></div>
    <section className="metric-grid">{metrics.map(({name,value,icon:Icon,color})=><article className="metric-card" key={name}><div className="metric-top"><div className={`metric-icon ${color}`}><Icon size={18}/></div>{name==='Low stock items'&&<span className="metric-change down"><ArrowDownRight size={14}/> Needs attention</span>}</div><strong className="metric-value">{value}</strong><span className="metric-name">{name}</span>{name==='Low stock items'&&<small className="metric-extra">At or below reorder level</small>}</article>)}</section>
    <section className="chart-grid"><article className="panel sales-panel"><div className="panel-head"><div><h2>Sales overview</h2><span>{period} · {period==='This week'?'Monday to Sunday':'Daily revenue'}</span></div><select className="period-select" value={period} onChange={event=>setPeriod(event.target.value)}><option>This week</option><option>This month</option></select></div><div className="chart-legend"><span><i/> Sales revenue</span><strong>{money(currentTotal)}</strong></div><div className="sales-chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData} margin={{top:12,right:8,left:-16,bottom:0}}><defs><linearGradient id="saleFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#72daca" stopOpacity={0.34}/><stop offset="90%" stopColor="#72daca" stopOpacity={0}/></linearGradient></defs><CartesianGrid vertical={false} stroke="#e9e8f1" strokeDasharray="3 4"/><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill:'#77768c',fontSize:11}} interval={period==='This month'?4:0} dy={10}/><YAxis axisLine={false} tickLine={false} tick={{fill:'#77768c',fontSize:10}} tickFormatter={value=>`₹${value/1000}k`}/><Tooltip formatter={value=>[money(value),'Revenue']} contentStyle={{border:'1px solid #e2e0f0',borderRadius:10,fontSize:12}}/><Area type="monotone" dataKey="sales" stroke="#6658d3" strokeWidth={2.7} fill="url(#saleFill)" activeDot={{r:5,strokeWidth:3,stroke:'#fff'}}/></AreaChart></ResponsiveContainer></div></article>
    <article className="panel stock-panel"><div className="panel-head"><div><h2>Stock distribution</h2><span>Products by category</span></div><button className="text-link" onClick={()=>setPage('Products')}>View stock <ArrowRight size={14}/></button></div><div className="stock-content"><div className="donut"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={distribution} dataKey="value" nameKey="name" innerRadius="67%" outerRadius="91%" paddingAngle={3} stroke="none">{distribution.map(item=><Cell key={item.name} fill={item.color}/>)}</Pie><Tooltip formatter={value=>[`${value} products`,'Count']}/></PieChart></ResponsiveContainer><div className="donut-label"><strong>{products.length}</strong><span>products</span></div></div><div className="stock-legend">{distribution.map(item=><div key={item.name}><i style={{background:item.color}}/><span>{item.name}</span><strong>{item.value}</strong></div>)}</div></div></article></section>
    <section className="lower-grid"><article className="panel low-panel"><div className="panel-head"><div><h2>Low stock alerts <span className="count-badge">{String(low.length).padStart(2,'0')}</span></h2><span>At or below the reorder level</span></div><button className="text-link" onClick={()=>setPage('Products')}>Restock products <ArrowRight size={14}/></button></div><div className="alert-list">{low.length ? low.slice(0,5).map(product=><div className="alert-row" key={product.product_id ?? product.Product_ID}><div className="product-thumb"><Package size={17}/></div><div className="alert-product"><strong>{getName(product)}</strong><span>{categoryName(product)}</span></div><span className="stock-qty">{getStock(product)} units</span><span className={`alert-level ${getStock(product)<=5?'critical':'low'}`}><i/>{getStock(product)<=5?'Critical':'Low'}</span></div>) : <div className="empty-state"><strong>Stock levels look good</strong><span>No products are at their reorder level.</span></div>}</div></article>
    <article className="panel movement-panel"><div className="panel-head"><div><h2>Recent stock movements</h2><span>Latest inventory activity</span></div><button className="text-link" onClick={()=>setPage('Stock Transactions')}>View all <ArrowRight size={14}/></button></div><div className="movement-list">{stockRows.map(item=><div className="movement-row" key={item.TransactionID}><div className={`movement-icon ${item.TransactionType==='IN'?'in':'out'}`}>{item.TransactionType==='IN'?<ArrowDownRight size={16}/>:<ArrowUpRight size={16}/>}</div><div><strong>{products.find(product=>Number(product.product_id)===Number(item.ProductID))?.product_name||`Product ${item.ProductID}`}</strong><span>{item.TransactionType==='IN'?'Stock received':'Stock issued'} · Warehouse {item.WarehouseID}</span></div><b className={item.TransactionType==='IN'?'positive':'negative'}>{item.TransactionType==='IN'?'+':'−'}{item.Quantity}</b></div>)}</div></article></section>
    <article className="panel recent-sales"><div className="panel-head"><div><h2>Recent sales</h2><span>Latest recorded transactions</span></div><button className="text-link" onClick={()=>setPage('Sales')}>All sales <ArrowRight size={14}/></button></div><div className="recent-table-wrap"><table><thead><tr><th>INVOICE</th><th>CUSTOMER</th><th>DATE</th><th>AMOUNT</th><th>STATUS</th></tr></thead><tbody>{recentSales.map(sale=><tr key={sale.sale_id}><td className="invoice-cell">{sale.invoice_number||`SALE-${sale.sale_id}`}</td><td>{customerName(sale.customer_id)}</td><td>{new Date(sale.sale_date).toLocaleString(undefined,{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'})}</td><td className="cell-strong">{money(sale.total_amount)}</td><td><span className="status-pill good"><i/>{sale.sale_status||'Recorded'}</span></td></tr>)}</tbody></table>{recentSales.length===0&&<div className="empty-state"><strong>No sales yet</strong><span>Completed sales will appear here.</span></div>}</div></article>
  </div>;
}

