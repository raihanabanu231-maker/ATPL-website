import React from 'react';
import { Pencil, Save, X, LayoutDashboard } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useContent } from './ContentContext';

const btn = {
  display: 'inline-flex', alignItems: 'center', gap: '0.4rem', border: 'none', cursor: 'pointer',
  borderRadius: '999px', padding: '0.55rem 1rem', fontWeight: 700, fontSize: '0.85rem', fontFamily: 'inherit'
};

export function EditBar() {
  const { currentView, setCurrentView } = useApp();
  const { isAdmin, editMode, setEditMode, dirtyCount, saveAll, discard, saving } = useContent();

  if (!isAdmin || !editMode || currentView === 'admin' || currentView === 'login') return null;

  return (
    <>
      <style>{`
        .atpl-editable { outline: 2px dashed rgba(0,113,186,0.55); outline-offset: 3px; cursor: text; transition: outline-color .15s, background-color .15s; }
        .atpl-editable:hover { outline-color: #0071ba; background-color: rgba(0,113,186,0.07); }
        .atpl-editable:focus { outline: 2px solid #0071ba; background-color: rgba(0,113,186,0.1); }
        .atpl-editable-img { cursor: pointer; }
      `}</style>
      <div
        role="toolbar"
        aria-label="Website editor"
        style={{
          position: 'fixed', left: '50%', bottom: '1.25rem', transform: 'translateX(-50%)', zIndex: 2147483000,
          display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap', justifyContent: 'center',
          background: '#0b1220', color: '#fff', padding: '0.6rem 0.75rem', borderRadius: '999px',
          boxShadow: '0 10px 40px rgba(0,0,0,0.35)', border: '1px solid rgba(255,255,255,0.12)', maxWidth: '95vw'
        }}
      >
        {!editMode ? (
          <>
            <button style={{ ...btn, background: '#0071ba', color: '#fff' }} onClick={() => setEditMode(true)}>
              <Pencil size={15} /> Edit this page
            </button>
            <button style={{ ...btn, background: 'rgba(255,255,255,0.1)', color: '#fff' }} onClick={() => setCurrentView('admin')}>
              <LayoutDashboard size={15} /> Dashboard
            </button>
          </>
        ) : (
          <>
            <span style={{ fontSize: '0.82rem', color: '#cbd5e1', padding: '0 0.5rem' }}>
              {dirtyCount ? `${dirtyCount} unsaved change${dirtyCount > 1 ? 's' : ''}` : 'Click any highlighted text or image to edit'}
            </span>
            <button
              style={{ ...btn, background: dirtyCount ? '#16a34a' : '#334155', color: '#fff', opacity: dirtyCount && !saving ? 1 : 0.6 }}
              disabled={!dirtyCount || saving}
              onClick={saveAll}
            >
              <Save size={15} /> {saving ? 'Saving…' : 'Save'}
            </button>
            {dirtyCount > 0 && (
              <button style={{ ...btn, background: 'rgba(255,255,255,0.1)', color: '#fff' }} onClick={discard}>Discard</button>
            )}
            <button style={{ ...btn, background: 'rgba(255,255,255,0.1)', color: '#fff' }} onClick={() => setEditMode(false)}>
              <X size={15} /> Done
            </button>
            <button style={{ ...btn, background: 'rgba(255,255,255,0.1)', color: '#fff' }} onClick={() => { setEditMode(false); setCurrentView('admin'); }}>
              <LayoutDashboard size={15} /> Dashboard
            </button>
          </>
        )}
      </div>
    </>
  );
}
