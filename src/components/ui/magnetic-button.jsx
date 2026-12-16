import React from 'react';

export function MagneticButton({
  children,
  className = '',
  onClick,
  style = {},
  strength: _strength,
  ...props
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        cursor: 'pointer',
        border: 'none',
        outline: 'none',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        transition: 'transform 0.16s ease, box-shadow 0.16s ease, filter 0.16s ease',
        ...style
      }}
      className={className}
      {...props}
    >
      {children}
    </button>
  );
}

