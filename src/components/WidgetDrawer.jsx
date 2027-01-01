import React, { useEffect, useRef, useState } from 'react';
import { addWidgetTo, toggleWidgetIn, useDashboardStore } from '../store/dashboardStore';

export default function WidgetDrawer({ categoryId, onClose }) {
  const categories = useDashboardStore(state => state.categories);
  const saveLayout = useDashboardStore(state => state.saveLayout);
  const [draft, setDraft] = useState(categories);
  const [active, setActive] = useState(categoryId || categories[0].id);
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const dialog = useRef(null);
  const category = draft.find(item => item.id === active);

  useEffect(() => {
    const el = dialog.current;
    el.showModal();
    return () => { if (el.open) el.close(); };
  }, []);

  function add(e) {
    e.preventDefault();
    if (!name.trim() || !text.trim()) { setError('Enter both a widget name and description.'); return; }
    setDraft(previous => addWidgetTo(previous, active, name, text));
    setName(''); setText(''); setError('');
  }

  function confirm() {
    if (name.trim() || text.trim()) {
      setError('Add the new widget to the list first, or clear both fields.');
      return;
    }
    saveLayout(draft);
    onClose();
  }

  return <dialog ref={dialog} className="drawer" aria-labelledby="drawer-title" onCancel={e => { e.preventDefault(); onClose(); }} onClick={e => { if (e.target === dialog.current) onClose(); }}>
    <div className="drawer-inner">
      <div className="drawer-header"><h2 id="drawer-title">Add Widget</h2><button className="drawer-close" onClick={onClose} aria-label="Close widget panel">×</button></div>
      <div className="drawer-body">
        <p className="drawer-intro">Personalise your dashboard by selecting or creating widgets.</p>
        <div className="tabs" role="group" aria-label="Widget categories">{draft.map(item => <button key={item.id} aria-pressed={active === item.id} className={active === item.id ? 'active-tab' : ''} onClick={() => { setActive(item.id); setError(''); }}>{item.tab}</button>)}</div>
        <h3 className="drawer-section-title">{category.name}</h3>
        <div className="check-list">{category.widgets.map(widget => <label className="check-row" key={widget.id}><input type="checkbox" checked={widget.enabled} onChange={e => { const checked = e.target.checked; setDraft(previous => toggleWidgetIn(previous, active, widget.id, checked)); }}/><span>{widget.name}</span></label>)}</div>
        <form className="widget-form" onSubmit={add}>
          <h3>Create a custom widget</h3>
          <label htmlFor="widget-name">Widget name</label><input id="widget-name" placeholder="e.g. Security overview" maxLength={80} value={name} onChange={e => setName(e.target.value)} required/>
          <label htmlFor="widget-description">Widget text</label><textarea id="widget-description" placeholder="Enter a short description..." rows={4} maxLength={500} value={text} onChange={e => setText(e.target.value)} required/>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button type="submit" className="secondary-button">+ Add to {category.tab}</button>
        </form>
      </div>
      <footer className="drawer-footer"><button className="secondary-button" onClick={onClose}>Cancel</button><button className="primary-button" onClick={confirm}>Confirm</button></footer>
    </div>
  </dialog>;
}
