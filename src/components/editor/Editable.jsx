import React, { useRef } from 'react';
import { useContent } from './ContentContext';

/**
 * Plain-text content the admin can click and edit.
 *   <Editable id="home.hero.sub" as="p" style={...}>Default text from the code</Editable>
 * `id` must be unique across the site. `children` must be a single text string.
 * Add multiline to allow line breaks with Enter.
 */
export function Editable({ id, as: Tag = 'span', children, multiline = false, ...rest }) {
  const { content, editMode, resetKey, setDraft } = useContent();
  const original = typeof children === 'string' ? children : String(children ?? '');
  const shown = content[id] ?? original;

  if (!editMode) return <Tag {...rest}>{shown}</Tag>;

  return (
    <Tag
      {...rest}
      key={`${id}-${resetKey}`}
      className={`${rest.className || ''} atpl-editable`.trim()}
      contentEditable
      suppressContentEditableWarning
      spellCheck
      title="Click to edit"
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
      onKeyDown={(e) => {
        e.stopPropagation();
        if (e.key === 'Enter' && !multiline) { e.preventDefault(); e.currentTarget.blur(); }
      }}
      onPaste={(e) => {
        e.preventDefault();
        const text = (e.clipboardData || window.clipboardData).getData('text/plain');
        document.execCommand('insertText', false, multiline ? text : text.replace(/\s*\n\s*/g, ' '));
      }}
      onBlur={(e) => {
        const next = e.currentTarget.innerText.replace(/\u00a0/g, ' ').trim();
        setDraft(id, next, shown);
      }}
    >
      {shown}
    </Tag>
  );
}
