import { useState } from 'react';
import { X } from 'lucide-react';

function initialValues(module, record) {
  if (!record) return Object.fromEntries(module.fields.map(([key]) => [key, '']));
  const values = { ...record };
  for (const [key, , type] of module.fields) {
    if (type === 'datetime-local' && values[key]) values[key] = String(values[key]).replace(' ', 'T').slice(0, 16);
  }
  return values;
}

export default function RecordModal({ module, record, onClose, onSave }) {
  const [values, setValues] = useState(() => initialValues(module, record));
  const [error, setError] = useState('');
  const submit = event => {
    event.preventDefault();
    const missing = (module.requiredKeys || []).find(key => !String(values[key] ?? '').trim());
    if (missing) {
      const label = module.fields.find(([key]) => key === missing)?.[1] || missing;
      setError(`${label} is required.`);
      return;
    }
    const payload = { ...values };
    for (const [key, , type] of module.fields) {
      if (type === 'number') payload[key] = payload[key] === '' ? null : Number(payload[key]);
      if (type === 'datetime-local' && payload[key]) payload[key] = `${payload[key].replace('T', ' ')}:00`;
    }
    onSave(payload);
  };
  return <div className="modal-backdrop" onMouseDown={event => event.target === event.currentTarget && onClose()}><section className="modal" role="dialog" aria-modal="true"><div className="modal-head"><div><span className="eyebrow">{record ? 'UPDATE RECORD' : 'NEW RECORD'}</span><h2>{record ? 'Edit' : 'Add'} {module.singular}</h2></div><button className="icon-button" onClick={onClose} aria-label="Close"><X size={19}/></button></div><form onSubmit={submit}><div className="form-grid">{module.fields.map(([key, label, type, options]) => {
    const listId = `${module.table}-${key}-options`;
    return <label className="form-field" key={key}><span>{label}{module.requiredKeys?.includes(key) ? ' *' : ''}</span>{type === 'select' ? <select required={module.requiredKeys?.includes(key)} value={values[key] ?? ''} onChange={event => setValues({ ...values, [key]: event.target.value })}><option value="">Choose…</option>{options.split('|').map(option => <option key={option}>{option}</option>)}</select> : <><input required={module.requiredKeys?.includes(key)} maxLength={module.maxLengths?.[key]} list={options ? listId : undefined} type={type === 'datetime-local' ? type : type} step={type === 'number' ? (module.integerKeys?.includes(key) ? 1 : 0.01) : undefined} value={values[key] ?? ''} onChange={event => setValues({ ...values, [key]: event.target.value })} placeholder={type === 'number' ? '0' : `Enter ${label.toLowerCase()}`} />{options && <datalist id={listId}>{options.split('|').map(option => <option key={option} value={option}/>)}</datalist>}</>}</label>;
  })}</div>{error && <p className="form-error">{error}</p>}<div className="modal-actions"><button type="button" className="button button-quiet" onClick={onClose}>Cancel</button><button className="button button-primary">{record ? 'Save changes' : 'Create record'}</button></div></form></section></div>;
}


