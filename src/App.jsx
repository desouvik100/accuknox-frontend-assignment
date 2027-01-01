import React, { useState } from 'react';
import { findWidgets, useDashboardStore } from './store/dashboardStore';
import WidgetCard from './components/WidgetCard';
import WidgetDrawer from './components/WidgetDrawer';

export default function App() {
  const categories = useDashboardStore(state => state.categories);
  const setVisibility = useDashboardStore(state => state.setVisibility);
  const resetLayout = useDashboardStore(state => state.resetLayout);
  const [query, setQuery] = useState('');
  const [drawerCategory, setDrawerCategory] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const searching = Boolean(query.trim());
  const matches = findWidgets(categories, query).filter(widget => searching || widget.enabled);

  function openDrawer(id = categories[0].id) { setDrawerCategory(id); setIsDrawerOpen(true); }

  return <>
    <header className="topbar">
      <div className="breadcrumb"><span>Home</span><span className="chevron">›</span><strong>Dashboard V2</strong></div>
      <div className="search-box"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.8"/><path d="m16 16 5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg><input type="search" aria-label="Search all widgets" placeholder="Search anything..." value={query} onChange={e => setQuery(e.target.value)}/>{query && <button aria-label="Clear search" onClick={() => setQuery('')} className="icon-button">×</button>}</div>
     <div className="topbar-actions">
  <span className="workspace-name">Default Workspace <span></span></span>
  <span className="notification-icon" aria-label="Notifications">
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
    </svg>
  </span>
  <span className="profile-avatar">S</span>
  <span className="profile-name">Souvik De</span>
</div>
    </header>
    <main className="dashboard">
      <div className="dashboard-heading"><div><h1>CNAPP Dashboard</h1><p>Cloud security posture and workload overview</p></div><div className="toolbar"><button className="secondary-button" onClick={() => openDrawer()}>Add Widget <span aria-hidden="true">+</span></button><button className="secondary-button reset-button" onClick={() => { if (window.confirm('Restore the original dashboard and remove custom widgets?')) { resetLayout(); setQuery(''); } }}>↻ Reset</button><span className="date-range">
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
  Last 2 days
  </span></div></div>
      {searching && <div className="search-status" role="status">{matches.length} {matches.length === 1 ? 'widget' : 'widgets'} found for “{query.trim()}” <button onClick={() => setQuery('')}>Clear search</button></div>}
      {searching && matches.length === 0 && <div className="no-results"><h2>No matching widgets</h2><p>Try a different name or keyword.</p></div>}
      {categories.map(category => {
        const widgets = searching ? matches.filter(widget => widget.categoryId === category.id) : category.widgets.filter(widget => widget.enabled);
        if (searching && !widgets.length) return null;
        return <section className="category" key={category.id} aria-labelledby={'category-' + category.id}>
          <h2 id={'category-' + category.id}>{category.name}</h2>
          <div className="widget-grid">
            {widgets.map(widget => <WidgetCard key={widget.id} widget={widget} onRemove={() => setVisibility(category.id, widget.id, false)} onShow={() => setVisibility(category.id, widget.id, true)}/>)}
            {!searching && <button className="add-card" onClick={() => openDrawer(category.id)} aria-label={'Add widget to ' + category.name}><span>＋ Add Widget</span></button>}
          </div>
        </section>;
      })}
      <footer className="dashboard-footer">Illustrative security data · Widget preferences are saved on this device.</footer>
    </main>
    {isDrawerOpen && <WidgetDrawer categoryId={drawerCategory} onClose={() => setIsDrawerOpen(false)}/>}
  </>;
}
