import React, { useRef } from 'react';
import { useContent } from './ContentContext';

/**
 * Image the admin can replace by clicking it in edit mode.
 *   <EditableImage id="home.hero.img" src="/assets/images/hero.jpg" alt="..." />
 * Keep the id ending in .img (the server only accepts image URLs for such keys).
 */
export function EditableImage({ id, src, alt = '', ...rest }) {
  const { content, drafts, editMode, setDraft, uploadImage } = useContent();
  const inputRef = useRef(null);
  const saved = content[id] ?? src;
  const shown = drafts[id] ?? saved;

  if (!editMode) return <img src={shown} alt={alt} {...rest} />;

  return (
    <>
      <img
        {...rest}
        src={shown}
        alt={alt}
        className={`${rest.className || ''} atpl-editable atpl-editable-img`.trim()}
        title="Click to change this image"
        onClick={(e) => { e.preventDefault(); e.stopPropagation(); inputRef.current?.click(); }}
      />
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/avif,image/gif"
        style={{ display: 'none' }}
        onChange={async (e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (!file) return;
          const url = await uploadImage(file);
          if (url) setDraft(id, url, saved);
        }}
      />
    </>
  );
}
