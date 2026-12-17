import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useApp } from '../../context/AppContext';
import { saveLeadToDatabase } from '../../services/dbService';
import { X, CheckCircle2, Send, Cpu, Layers, ChevronRight, ChevronDown, Check } from 'lucide-react';

const HARDWARE_PRODUCTS = [
  'Fixed UHF RFID Dock Portals',
  'Honeywell Mobile Computer',
  'Honeywell Wireless Scanner 1D / 2D',
  'Honeywell DPM Scanner',
  'Honeywell Fixed Conveyor Vision Scanner',
  'Honeywell PD45',
  'Printronix RFID Printer',
  'Honeywell Mobile Printer',
  'TSC Desktop Printer',
  'HID Fargo HDP6600',
  'Honeywell Rugged Device',
  'Honeywell Field Mobility Device',
  'Honeywell Cold Storage Device',
  'ATPL Rugged Industrial Tablet',
  'Zebra RFID Antenna & Omni-ID Max Tags',
  'Fiber Laser Marking',
  'UV Laser Marking',
  'Pin Marking',
  'Honeywell Industrial Touch System',
  'Kiosk System',
  'Honeywell Vocollect SRX3'
];

const SOFTWARE_PRODUCTS = [
  'PerfectEdge MDM',
  'Perfect Labeler',
  'Perfect Flow 360',
  'Perfect Audit',
  'Perfect Warehouse (WMS)',
  'Perfect Trace',
  'Perfect PMS',
  'Perfect Verifier',
  'Perfect Vision AI'
];

const findMatchingProduct = (list, query) => {
  if (!query) return list[0];
  const q = query.toLowerCase();
  return (
    list.find((item) => q.includes(item.toLowerCase()) || item.toLowerCase().includes(q)) ||
    list[0]
  );
};

/**
 * Multi-level dropdown matching the cascading menu pattern:
 * - Normal mode: Level 1 shows "Hardware >" and "Software >"; hovering/clicking opens Level 2 products.
 * - Hardware-only or Software-only mode: shows only that category's products directly.
 */
const ProductMultiDropdown = ({
  isHardwareOnly,
  isSoftwareOnly,
  productGroup,
  selectedProduct,
  onSelect,
  fieldStyle
}) => {
  const [open, setOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState(productGroup || 'hardware');
  const wrapRef = useRef(null);

  useEffect(() => {
    setActiveSubmenu(productGroup || 'hardware');
  }, [productGroup]);

  useEffect(() => {
    if (!open) return undefined;
    const onDocClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [open]);

  const directList = isHardwareOnly ? HARDWARE_PRODUCTS : SOFTWARE_PRODUCTS;
  const subList = activeSubmenu === 'software' ? SOFTWARE_PRODUCTS : HARDWARE_PRODUCTS;

  return (
    <div ref={wrapRef} style={{ position: 'relative' }}>
      <button
        type="button"
        id="enquiry-product"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        style={{
          ...fieldStyle,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
          textAlign: 'left',
          cursor: 'pointer',
          borderColor: open ? '#0071ba' : '#cbd5e1',
          boxShadow: open ? '0 0 0 3px rgba(0, 113, 186, 0.12)' : 'none'
        }}
      >
        <span style={{
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          color: selectedProduct ? '#0f172a' : '#64748b'
        }}>
          {selectedProduct || (
            isHardwareOnly
              ? 'Select a hardware product...'
              : isSoftwareOnly
              ? 'Select a software product...'
              : 'Select a product (Hardware / Software)...'
          )}
        </span>
        <ChevronDown
          size={16}
          color="#475569"
          style={{
            flexShrink: 0,
            transform: open ? 'rotate(180deg)' : 'none',
            transition: 'transform 0.16s ease'
          }}
        />
      </button>

      {open && (isHardwareOnly || isSoftwareOnly) && (
        <div
          role="listbox"
          style={{
            position: 'absolute',
            top: 'calc(100% + 6px)',
            left: 0,
            right: 0,
            maxHeight: '230px',
            overflowY: 'auto',
            backgroundColor: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: '12px',
            boxShadow: '0 14px 34px rgba(15, 23, 42, 0.16)',
            padding: '0.35rem',
            zIndex: 50
          }}
        >
          {directList.map((item) => {
            const isSel = selectedProduct === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => {
                  onSelect(isHardwareOnly ? 'hardware' : 'software', item);
                  setOpen(false);
                }}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  padding: '0.5rem 0.7rem',
                  borderRadius: '8px',
                  border: 'none',
                  backgroundColor: isSel ? '#eff6ff' : 'transparent',
                  color: isSel ? '#0071ba' : '#0f172a',
                  fontSize: '0.84rem',
                  fontWeight: isSel ? 700 : 500,
                  textAlign: 'left',
                  cursor: 'pointer'
                }}
              >
                <span>{item}</span>
                {isSel && <Check size={14} color="#0071ba" style={{ flexShrink: 0 }} />}
              </button>
            );
          })}
        </div>
      )}

      {open && !isHardwareOnly && !isSoftwareOnly && (
        <div
          className="atpl-multilevel-menu"
          style={{
            position: 'absolute',
            top: 'calc(100% + 6px)',
            left: 0,
            display: 'flex',
            alignItems: 'flex-start',
            gap: '6px',
            zIndex: 60
          }}
        >
          <style>{`
            @media (max-width: 600px) {
              .atpl-multilevel-menu {
                flex-direction: column !important;
                right: 0 !important;
              }
              .atpl-multilevel-l1, .atpl-multilevel-l2 {
                width: 100% !important;
                min-width: 0 !important;
              }
            }
          `}</style>

          {/* Level 1: Hardware / Software */}
          <div
            className="atpl-multilevel-l1"
            style={{
              minWidth: '155px',
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              boxShadow: '0 14px 34px rgba(15, 23, 42, 0.16)',
              padding: '0.35rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '2px'
            }}
          >
            {[
              { id: 'hardware', label: 'Hardware', Icon: Cpu },
              { id: 'software', label: 'Software', Icon: Layers }
            ].map(({ id, label, Icon }) => {
              const active = activeSubmenu === id;
              return (
                <button
                  key={id}
                  type="button"
                  onMouseEnter={() => setActiveSubmenu(id)}
                  onClick={() => setActiveSubmenu(id)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                    padding: '0.55rem 0.7rem',
                    borderRadius: '8px',
                    border: 'none',
                    backgroundColor: active ? '#eff6ff' : 'transparent',
                    color: active ? '#0071ba' : '#0f172a',
                    fontSize: '0.86rem',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                    <Icon size={15} />
                    <span>{label}</span>
                  </span>
                  <ChevronRight size={14} />
                </button>
              );
            })}
          </div>

          {/* Level 2: Products for hovered/clicked category */}
          <div
            className="atpl-multilevel-l2"
            role="listbox"
            style={{
              minWidth: '240px',
              maxWidth: '280px',
              maxHeight: '220px',
              overflowY: 'auto',
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '12px',
              boxShadow: '0 14px 34px rgba(15, 23, 42, 0.16)',
              padding: '0.35rem'
            }}
          >
            {subList.map((item) => {
              const isSel = selectedProduct === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    onSelect(activeSubmenu, item);
                    setOpen(false);
                  }}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                    padding: '0.48rem 0.7rem',
                    borderRadius: '8px',
                    border: 'none',
                    backgroundColor: isSel ? '#eff6ff' : 'transparent',
                    color: isSel ? '#0071ba' : '#0f172a',
                    fontSize: '0.82rem',
                    fontWeight: isSel ? 700 : 500,
                    textAlign: 'left',
                    cursor: 'pointer'
                  }}
                >
                  <span>{item}</span>
                  {isSel && <Check size={14} color="#0071ba" style={{ flexShrink: 0 }} />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

/**
 * Website-wide Enquiry modal matching the Contact page "Send an Enquiry" form size & layout.
 */
export const LeadModal = () => {
  const { demoModalOpen, closeDemoModal, demoModalPrefill, addLead, currentView } = useApp();

  const isHardwareOnly =
    (typeof demoModalPrefill === 'object' && demoModalPrefill?.mode === 'hardware') ||
    (currentView === 'hardware' && demoModalPrefill?.mode !== 'software');
  const isSoftwareOnly =
    (typeof demoModalPrefill === 'object' && demoModalPrefill?.mode === 'software') ||
    (currentView === 'software' && demoModalPrefill?.mode !== 'hardware');

  const sourceContext =
    typeof demoModalPrefill === 'string'
      ? demoModalPrefill
      : demoModalPrefill?.product || demoModalPrefill?.solution || 'Website Enquiry';
  const contextNotes =
    typeof demoModalPrefill === 'object' && demoModalPrefill?.notes
      ? demoModalPrefill.notes
      : '';

  const [productGroup, setProductGroup] = useState('hardware');
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    product: '',
    location: '',
    requirements: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!demoModalOpen) return;
    setIsSuccess(false);
    setErrorMessage('');
    setIsSubmitting(false);

    if (isHardwareOnly) {
      const explicitMode = typeof demoModalPrefill === 'object' && demoModalPrefill?.mode === 'hardware';
      setProductGroup('hardware');
      setFormData((prev) => ({
        ...prev,
        product: explicitMode ? findMatchingProduct(HARDWARE_PRODUCTS, sourceContext) : ''
      }));
    } else if (isSoftwareOnly) {
      const explicitMode = typeof demoModalPrefill === 'object' && demoModalPrefill?.mode === 'software';
      setProductGroup('software');
      setFormData((prev) => ({
        ...prev,
        product: explicitMode ? findMatchingProduct(SOFTWARE_PRODUCTS, sourceContext) : ''
      }));
    } else {
      setProductGroup('hardware');
      setFormData((prev) => ({
        ...prev,
        product: ''
      }));
    }
  }, [demoModalOpen, isHardwareOnly, isSoftwareOnly, sourceContext]);

  useEffect(() => {
    if (!demoModalOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeDemoModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [demoModalOpen, closeDemoModal]);

  if (!demoModalOpen || typeof document === 'undefined') return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanName = formData.name.trim();
    const cleanCompany = formData.company.trim();
    const cleanEmail = formData.email.trim();
    const cleanPhone = formData.phone.replace(/\D/g, '');

    if (cleanName.length < 2 || !/[a-zA-Z]/.test(cleanName)) {
      setErrorMessage('Please enter a valid full name.');
      return;
    }
    if (cleanCompany.length < 2) {
      setErrorMessage('Please enter your company name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMessage('Please enter a valid corporate email address.');
      return;
    }
    if (cleanPhone.length < 10 || cleanPhone.length > 15) {
      setErrorMessage('Please enter a valid phone number (10–15 digits, numbers only).');
      return;
    }

    setErrorMessage('');
    setIsSubmitting(true);

    const combinedNotes = [
      formData.requirements.trim(),
      formData.location.trim() ? `Location: ${formData.location.trim()}` : '',
      `Category: ${productGroup === 'software' ? 'Software' : 'Hardware'}`,
      contextNotes
    ].filter(Boolean).join(' | ');

    const payload = {
      name: cleanName,
      company: cleanCompany,
      email: cleanEmail,
      phone: cleanPhone,
      solution: formData.product || 'General Website Enquiry',
      notes: combinedNotes,
      priority: 'High',
      source: isHardwareOnly
        ? 'Hardware Enquiry'
        : isSoftwareOnly
        ? 'Software Enquiry'
        : 'Website Enquiry'
    };

    try {
      await saveLeadToDatabase(payload);
      addLead(payload, { skipRemoteSync: true, silentToast: true });
      setFormData({
        name: '',
        company: '',
        email: '',
        phone: '',
        product: isSoftwareOnly ? SOFTWARE_PRODUCTS[0] : isHardwareOnly ? HARDWARE_PRODUCTS[0] : '',
        location: '',
        requirements: ''
      });
      setIsSuccess(true);
    } catch {
      setErrorMessage('Unable to submit right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const fieldStyle = {
    width: '100%',
    padding: '0.72rem 0.9rem',
    borderRadius: '10px',
    border: '1px solid #cbd5e1',
    backgroundColor: '#ffffff',
    color: '#0f172a',
    fontSize: '0.9rem',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 0.16s ease, box-shadow 0.16s ease'
  };

  const labelStyle = {
    display: 'block',
    fontSize: '0.82rem',
    fontWeight: 700,
    color: '#1e293b',
    marginBottom: '0.35rem'
  };

  const onFocus = (e) => {
    e.currentTarget.style.borderColor = '#0071ba';
    e.currentTarget.style.boxShadow = '0 0 0 3px rgba(0, 113, 186, 0.12)';
  };

  const onBlur = (e) => {
    e.currentTarget.style.borderColor = '#cbd5e1';
    e.currentTarget.style.boxShadow = 'none';
  };

  return createPortal(
    <div
      className="modal-overlay"
      data-lenis-prevent="true"
      onClick={closeDemoModal}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(15, 23, 42, 0.58)',
        backdropFilter: 'blur(6px)',
        overflowY: 'auto',
        padding: 'clamp(0.75rem, 2.5vw, 1.5rem)'
      }}
    >
      <div
        className="modal-container"
        role="dialog"
        aria-modal="true"
        aria-labelledby="atpl-enquiry-heading"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '640px',
          width: '100%',
          maxHeight: '92vh',
          overflowY: 'auto',
          padding: 'clamp(1.35rem, 3vw, 2rem)',
          borderRadius: '18px',
          backgroundColor: '#ffffff',
          border: '1px solid #e2e8f0',
          borderTop: '4px solid #0071ba',
          boxShadow: '0 24px 60px rgba(15, 23, 42, 0.24)',
          position: 'relative',
          margin: 'auto',
          boxSizing: 'border-box'
        }}
      >
        <button
          type="button"
          onClick={closeDemoModal}
          aria-label="Close modal"
          style={{
            position: 'absolute',
            top: '1.1rem',
            right: '1.1rem',
            backgroundColor: '#f1f5f9',
            border: '1px solid #e2e8f0',
            borderRadius: '8px',
            padding: '0.45rem',
            color: '#475569',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <X size={18} />
        </button>

        {isSuccess ? (
          <div style={{ textAlign: 'center', padding: '1.25rem 0 0.5rem' }}>
            <div
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '999px',
                backgroundColor: '#eff6ff',
                border: '1px solid #bfdbfe',
                color: '#0071ba',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1rem'
              }}
            >
              <CheckCircle2 size={30} />
            </div>
            <h2
              id="atpl-enquiry-heading"
              style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.5rem' }}
            >
              Thank you, we will contact you.
            </h2>
            <p style={{ fontSize: '0.92rem', color: '#475569', lineHeight: 1.55, marginBottom: '1.5rem' }}>
              Your enquiry has been received by our engineering team. We will get back to you shortly.
            </p>
            <button
              type="button"
              onClick={closeDemoModal}
              style={{
                width: '100%',
                padding: '0.85rem 1.25rem',
                borderRadius: '10px',
                border: 'none',
                background: 'linear-gradient(135deg, #001f3f 0%, #0071ba 100%)',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '0.95rem',
                cursor: 'pointer'
              }}
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            <h2
              id="atpl-enquiry-heading"
              style={{
                fontSize: '1.45rem',
                fontWeight: 900,
                color: '#0f172a',
                margin: '0 0 1.1rem 0',
                paddingRight: '2.25rem',
                letterSpacing: '-0.02em'
              }}
            >
              {isHardwareOnly
                ? 'Hardware Enquiry'
                : isSoftwareOnly
                ? 'Software Enquiry'
                : 'Send an Enquiry'}
            </h2>

            {errorMessage && (
              <div
                role="alert"
                style={{
                  backgroundColor: '#fef2f2',
                  border: '1px solid #fecaca',
                  color: '#b91c1c',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  padding: '0.65rem 0.85rem',
                  borderRadius: '8px',
                  marginBottom: '1rem'
                }}
              >
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '0.9rem' }}>
                <div>
                  <label htmlFor="enquiry-full-name" style={labelStyle}>
                    Full Name <span style={{ color: '#0071ba' }}>*</span>
                  </label>
                  <input
                    id="enquiry-full-name"
                    type="text"
                    required
                    placeholder="e.g. Rajesh Kumar"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    onFocus={onFocus}
                    onBlur={onBlur}
                    style={fieldStyle}
                  />
                </div>
                <div>
                  <label htmlFor="enquiry-company" style={labelStyle}>
                    Company <span style={{ color: '#0071ba' }}>*</span>
                  </label>
                  <input
                    id="enquiry-company"
                    type="text"
                    required
                    placeholder="e.g. Bharat Manufacturing Ltd"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    onFocus={onFocus}
                    onBlur={onBlur}
                    style={fieldStyle}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '0.9rem' }}>
                <div>
                  <label htmlFor="enquiry-email" style={labelStyle}>
                    Corporate Email <span style={{ color: '#0071ba' }}>*</span>
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    onFocus={onFocus}
                    onBlur={onBlur}
                    style={fieldStyle}
                  />
                </div>
                <div>
                  <label htmlFor="enquiry-phone" style={labelStyle}>
                    Phone Number <span style={{ color: '#0071ba' }}>*</span>
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={15}
                    required
                    placeholder="9876543210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '').slice(0, 15) })}
                    onFocus={onFocus}
                    onBlur={onBlur}
                    style={fieldStyle}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '0.9rem' }}>
                <div>
                  <label htmlFor="enquiry-product" style={labelStyle}>
                    {isHardwareOnly
                      ? 'Hardware Product'
                      : isSoftwareOnly
                      ? 'Software Product'
                      : 'Our Products'}
                  </label>
                  <ProductMultiDropdown
                    isHardwareOnly={isHardwareOnly}
                    isSoftwareOnly={isSoftwareOnly}
                    productGroup={productGroup}
                    selectedProduct={formData.product}
                    fieldStyle={fieldStyle}
                    onSelect={(grp, item) => {
                      setProductGroup(grp);
                      setFormData((prev) => ({ ...prev, product: item }));
                    }}
                  />
                </div>
                <div>
                  <label htmlFor="enquiry-location" style={labelStyle}>City / Location</label>
                  <input
                    id="enquiry-location"
                    type="text"
                    placeholder="e.g. Chennai, Tamil Nadu"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    onFocus={onFocus}
                    onBlur={onBlur}
                    style={fieldStyle}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="enquiry-requirements" style={labelStyle}>Message</label>
                <textarea
                  id="enquiry-requirements"
                  rows={3}
                  placeholder="Write your message or product requirement..."
                  value={formData.requirements}
                  onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                  onFocus={onFocus}
                  onBlur={onBlur}
                  style={{ ...fieldStyle, resize: 'vertical' }}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                style={{
                  width: '100%',
                  padding: '0.9rem 1.25rem',
                  borderRadius: '10px',
                  border: 'none',
                  background: isSubmitting ? '#94a3b8' : 'linear-gradient(135deg, #001f3f 0%, #0071ba 100%)',
                  color: '#ffffff',
                  fontWeight: 800,
                  fontSize: '0.95rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.55rem',
                  cursor: isSubmitting ? 'not-allowed' : 'pointer',
                  boxShadow: '0 8px 22px rgba(0, 113, 186, 0.28)'
                }}
              >
                <Send size={16} />
                <span>{isSubmitting ? 'Submitting...' : 'Submit Enquiry'}</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
};
