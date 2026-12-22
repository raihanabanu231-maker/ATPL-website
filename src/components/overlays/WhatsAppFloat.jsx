import React from 'react';

export const WhatsAppFloat = () => {
  return (
    <a
      href="https://wa.me/917550259244?text=Hello%20ATPL%20Support%20Team%2C%20I%20would%20like%20assistance."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Support (+91 755 025 9244)"
      title="WhatsApp Support (+91 755 025 9244)"
      style={{
        position: 'fixed',
        right: '20px',
        bottom: '86px',
        width: '52px',
        height: '52px',
        borderRadius: '50%',
        backgroundColor: '#25D366',
        color: '#ffffff',
        border: '2px solid #ffffff',
        boxShadow: '0 8px 22px rgba(37, 211, 102, 0.38)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9970,
        textDecoration: 'none',
        transition: 'transform 0.18s ease, box-shadow 0.18s ease'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.08)';
        e.currentTarget.style.boxShadow = '0 10px 26px rgba(37, 211, 102, 0.5)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.boxShadow = '0 8px 22px rgba(37, 211, 102, 0.38)';
      }}
    >
      <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
        <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.453 3.484 1.313 5l-1.391 5.078 5.203-1.359c1.469.797 3.125 1.219 4.844 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.828 14.125c-.25.703-1.438 1.344-2 1.438-.516.078-1.188.141-1.922-.094-.453-.141-1.031-.344-1.766-.656-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.313.609-.391.813-.391.203 0 .406.016.594.016.188 0 .438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.156.344-.313.516-.156.172-.328.391-.469.531-.156.156-.328.328-.141.641.188.313.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.609 1.609.313.156.484.125.672-.094.188-.219.797-.938 1.016-1.25.219-.313.422-.266.703-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
      </svg>
    </a>
  );
};
