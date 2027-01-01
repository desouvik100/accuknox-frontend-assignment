import React from 'react';

function Legend({ segments }) {
  return <ul className="legend">{segments.map(segment => <li key={segment.label}><span className="legend-dot" style={{ background: segment.color }} /><span>{segment.label} <span className="number">({segment.value.toLocaleString('en-US')})</span></span></li>)}</ul>;
}

function Donut({ segments, title }) {
  const total = segments.reduce((sum, segment) => sum + segment.value, 0);
  let offset = 0;
  const stops = segments.map(segment => {
    const start = offset;
    offset += total ? segment.value / total * 100 : 0;
    return segment.color + ' ' + start + '% ' + offset + '%';
  });
  return <div className="donut-layout"><div className="donut" style={{background: total ? 'conic-gradient(' + stops.join(', ') + ')' : '#e2e8f0'}} role="img" aria-label={title + ', total ' + total + ', ' + segments.map(s => s.label + ': ' + s.value).join(', ')}><div className="donut-hole"><strong>{total.toLocaleString('en-US')}</strong><span>Total</span></div></div><Legend segments={segments}/></div>;
}

function Bar({ segments, text }) {
  const total = segments.reduce((sum, segment) => sum + segment.value, 0);
  return <div className="bar-layout"><p className="bar-total"><strong>{total.toLocaleString('en-US')}</strong> {text}</p><div className="stacked-bar" role="img" aria-label={segments.map(s => s.label + ': ' + s.value).join(', ')}>{segments.map(segment => <span key={segment.label} style={{background:segment.color, flex:segment.value}} />)}</div><Legend segments={segments}/></div>;
}

export default function WidgetCard({ widget, onRemove, onShow }) {
  return <article className={'widget-card' + (!widget.enabled ? ' hidden-widget' : '')}>
    <header className="widget-heading"><h3>{widget.name}</h3>{widget.enabled ? <button className="icon-button remove-button" aria-label={'Remove ' + widget.name} title="Remove widget" onClick={onRemove}>×</button> : <button className="small-button" onClick={onShow}>Show widget</button>}</header>
    {!widget.enabled && <span className="hidden-badge">Hidden from dashboard</span>}
    {widget.type === 'donut' ? <Donut segments={widget.segments} title={widget.name}/> :
      widget.type === 'bar' ? <Bar segments={widget.segments} text={widget.text}/> :
      widget.type === 'empty' ? <div className="empty-chart"><svg width="42" height="35" viewBox="0 0 42 35" fill="none" aria-hidden="true"><path d="M3 30V20h6v10m4 0V15h6v15m4 0V19h6v11m4 0V8h6v22M3 15l12-8 11 5 12-10" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg><p>{widget.text}</p></div> :
      <p className="widget-text">{widget.text}</p>}
  </article>;
}
