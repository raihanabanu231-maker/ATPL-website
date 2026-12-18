// Shared building blocks for every admin screen, so all screens look and behave the same.
import React, { useEffect, useState } from 'react';
import { X, Search, AlertTriangle } from 'lucide-react';

export const T = {
  bg: '#0a0f1c', panel: '#111827', panel2: '#0f172a', line: 'rgba(148,163,184,0.18)',
  text: '#f1f5f9', muted: '#94a3b8', blue: '#0071ba', cyan: '#00c2e0', green: '#22c55e', red: '#ef4444', amber: '#f59e0b'
};

export const Button = ({ variant = 'primary', icon: Icon, children, style, ...rest }) => {
  const variants = {
    primary: { background: T.blue, color: '#fff' },
    success: { background: '#16a34a', color: '#fff' },
    danger: { background: T.red, color: '#fff' },
    ghost: { background: 'rgba(148,163,184,0.12)', color: T.text }
  };
  return (
    <button
      {...rest}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '0.45rem', border: 0, borderRadius: 10, padding: '0.6rem 1.05rem',
        fontWeight: 700, fontSize: '0.9rem', cursor: rest.disabled ? 'not-allowed' : 'pointer', opacity: rest.disabled ? 0.55 : 1,
        fontFamily: 'inherit', minHeight: 40, ...variants[variant], ...style
      }}
    >
      {Icon && <Icon size={16} />}{children}
    </button>
  );
};

export const Card = ({ children, style, ...rest }) => (
  <div {...rest} style={{ background: T.panel, border: `1px solid ${T.line}`, borderRadius: 14, padding: '1.25rem', ...style }}>{children}</div>
);

export const PageHeader = ({ title, subtitle, actions }) => (
  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
    <div>
      <h1 style={{ margin: 0, fontSize: '1.6rem', fontWeight: 800, color: T.text, fontFamily: 'var(--font-display)' }}>{title}</h1>
      {subtitle && <p style={{ margin: '0.35rem 0 0', color: T.muted, fontSize: '0.95rem' }}>{subtitle}</p>}
    </div>
    {actions && <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>{actions}</div>}
  </div>
);

export const StatusBadge = ({ status }) => {
  const live = status === 'published' || status === 'active';
  return (
    <span style={{
      display: 'inline-block', padding: '0.2rem 0.65rem', borderRadius: 999, fontSize: '0.75rem', fontWeight: 700,
      background: live ? 'rgba(34,197,94,0.14)' : 'rgba(245,158,11,0.14)', color: live ? '#4ade80' : '#fbbf24'
    }}>{live ? 'Published' : 'Draft'}</span>
  );
};

export const EmptyState = ({ icon: Icon, title, text, action }) => (
  <div style={{ textAlign: 'center', padding: '3rem 1rem', color: T.muted }}>
    {Icon && <Icon size={40} style={{ opacity: 0.6, marginBottom: '0.75rem' }} />}
    <div style={{ color: T.text, fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.4rem' }}>{title}</div>
    {text && <p style={{ maxWidth: 460, margin: '0 auto 1.25rem', lineHeight: 1.55 }}>{text}</p>}
    {action}
  </div>
);

/** Side panel for add / edit forms. */
export const SlidePanel = ({ open, title, onClose, children, footer }) => {
  useEffect(() => {
    if (!open) return;
    const esc = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 3000, display: 'flex', justifyContent: 'flex-end' }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(2,6,15,0.65)' }} />
      <aside role="dialog" aria-label={title} style={{
        position: 'relative', width: 'min(560px, 100%)', background: T.panel, borderLeft: `1px solid ${T.line}`,
        display: 'flex', flexDirection: 'column', height: '100%'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.1rem 1.4rem', borderBottom: `1px solid ${T.line}` }}>
          <h2 style={{ margin: 0, fontSize: '1.15rem', color: T.text }}>{title}</h2>
          <button onClick={onClose} aria-label="Close" style={{ background: 'none', border: 0, color: T.muted, cursor: 'pointer' }}><X size={20} /></button>
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.4rem' }}>{children}</div>
        {footer && <div style={{ padding: '1rem 1.4rem', borderTop: `1px solid ${T.line}`, display: 'flex', gap: '0.6rem', justifyContent: 'flex-end' }}>{footer}</div>}
      </aside>
    </div>
  );
};

/** Asks before anything is deleted. */
export const ConfirmDialog = ({ open, title = 'Are you sure?', text, confirmLabel = 'Delete', onConfirm, onCancel }) => {
  if (!open) return null;
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 3100, display: 'grid', placeItems: 'center', background: 'rgba(2,6,15,0.7)', padding: '1rem' }}>
      <Card role="alertdialog" aria-label={title} style={{ maxWidth: 420, width: '100%' }}>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
          <AlertTriangle size={24} color={T.amber} style={{ flexShrink: 0 }} />
          <div>
            <div style={{ color: T.text, fontWeight: 800, fontSize: '1.05rem' }}>{title}</div>
            {text && <p style={{ color: T.muted, margin: '0.4rem 0 0', lineHeight: 1.5 }}>{text}</p>}
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.6rem', justifyContent: 'flex-end', marginTop: '1.25rem' }}>
          <Button variant="ghost" onClick={onCancel}>Cancel</Button>
          <Button variant="danger" onClick={onConfirm}>{confirmLabel}</Button>
        </div>
      </Card>
    </div>
  );
};

/**
 * Searchable list.  columns: [{ key, label, render?(row) }]
 * rowActions(row) returns buttons for the last column.
 */
export const DataTable = ({ columns, rows, rowActions, searchKeys = [], empty }) => {
  const [q, setQ] = useState('');
  const shown = q.trim()
    ? rows.filter((r) => searchKeys.some((k) => String(r[k] ?? '').toLowerCase().includes(q.trim().toLowerCase())))
    : rows;
  return (
    <Card style={{ padding: 0, overflow: 'hidden' }}>
      {searchKeys.length > 0 && (
        <div style={{ padding: '0.9rem 1rem', borderBottom: `1px solid ${T.line}`, position: 'relative' }}>
          <Search size={16} color={T.muted} style={{ position: 'absolute', left: '1.7rem', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search…" aria-label="Search"
            style={{ width: '100%', boxSizing: 'border-box', background: T.panel2, color: T.text, border: `1px solid ${T.line}`, borderRadius: 10, padding: '0.6rem 0.8rem 0.6rem 2.4rem', fontSize: '0.92rem', fontFamily: 'inherit' }}
          />
        </div>
      )}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', color: T.text, fontSize: '0.92rem' }}>
          <thead>
            <tr>
              {columns.map((c) => <th key={c.key} style={{ textAlign: 'left', padding: '0.75rem 1rem', color: T.muted, fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: `1px solid ${T.line}` }}>{c.label}</th>)}
              {rowActions && <th style={{ borderBottom: `1px solid ${T.line}` }} />}
            </tr>
          </thead>
          <tbody>
            {shown.map((r, i) => (
              <tr key={r.id ?? i} style={{ borderBottom: `1px solid ${T.line}` }}>
                {columns.map((c) => <td key={c.key} style={{ padding: '0.8rem 1rem', verticalAlign: 'middle' }}>{c.render ? c.render(r) : r[c.key]}</td>)}
                {rowActions && <td style={{ padding: '0.8rem 1rem', textAlign: 'right', whiteSpace: 'nowrap' }}>{rowActions(r)}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {shown.length === 0 && (empty || <EmptyState title={q ? 'No matches' : 'Nothing here yet'} text={q ? 'Try a different search.' : undefined} />)}
    </Card>
  );
};

export const inputStyle = {
  width: '100%', boxSizing: 'border-box', background: T.panel2, color: T.text, border: `1px solid ${T.line}`,
  borderRadius: 10, padding: '0.65rem 0.8rem', fontSize: '0.95rem', fontFamily: 'inherit', minHeight: 42
};
export const Field = ({ label, hint, children }) => (
  <div style={{ marginBottom: '1rem' }}>
    <label style={{ display: 'block', color: T.muted, fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.4rem' }}>{label}</label>
    {children}
    {hint && <div style={{ color: '#64748b', fontSize: '0.75rem', marginTop: '0.35rem' }}>{hint}</div>}
  </div>
);
