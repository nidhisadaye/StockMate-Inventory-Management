import { Plus, SlidersHorizontal, Download, ChevronRight } from 'lucide-react';
import DataTable from '../components/DataTable';
function exportCsv(module, rows) {
  const escape = value => `"${String(value ?? '').replaceAll('"', '""')}"`;
  const csv = [module.columns.map(escape).join(','), ...rows.map(row => module.columns.map(key => escape(row[key])).join(','))].join('\r\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `${module.table.toLowerCase()}-records.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
export default function ModulePage({page,module,rows,search,onAdd,onEdit,onDelete}) { return <><div className="page-heading module-heading"><div><div className="eyebrow">INVENTORY WORKSPACE <ChevronRight size={12}/> {module.table.toUpperCase()}</div><h1>{module.title}</h1><p>{module.subtitle}</p></div><div className="heading-actions"><button className="button button-outline" onClick={()=>exportCsv(module,rows)}><Download size={16}/> Export CSV</button><button className="button button-outline filter-button" onClick={()=>document.querySelector('.table-search input')?.focus()}><SlidersHorizontal size={16}/> Filters</button><button className="button button-primary" onClick={onAdd}><Plus size={17}/> Add {module.singular}</button></div></div><DataTable module={module} rows={rows} search={search} onEdit={onEdit} onDelete={onDelete}/><p className="module-footnote">Fields follow the supplied SQL schema · Database not connected.</p></> }

