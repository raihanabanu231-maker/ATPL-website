import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { saveLeadToDatabase } from '../../services/dbService';
import { X, CheckCircle2, Mail, Phone, User, Send, MessageSquare, Cpu, Layers } from 'lucide-react';

/**
 * Simplified website-wide Enquiry modal aligned with ATPL light blue branding.
 * Collects Full Name, Email, and Phone Number, syncs to the CRM backend, and displays confirmation.
 */
export const LeadModal = () => {
  const { demoModalOpen, closeDemoModal, demoModalPrefill, addLead } = useApp();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    hardwareCategory: 'Industrial Barcode Printers',
    hardwareQuantity: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const isHardwareEnquiry = typeof demoModalPrefill === 'object' && demoModalPrefill?.mode === 'hardware';

  useEffect(() => {
    if (demoModalOpen) {
      setIsSuccess(false);
      setErrorMessage('');
      setIsSubmitting(false);
    }
  }, [demoModalOpen]);

  if (!demoModalOpen) return null;

  const sourceContext =
    typeof demoModalPrefill === 'string'
      ? demoModalPrefill
      : demoModalPrefill?.solution || 'Website Enquiry';
  const contextNotes =
    typeof demoModalPrefill === 'object' && demoModalPrefill?.notes
      ? demoModalPrefill.notes
      : '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanName = formData.name.trim();
    const cleanEmail = formData.email.trim();
    const cleanPhone = formData.phone.trim();

    if (!cleanName || !cleanEmail || !cleanPhone) {
      setErrorMessage('Please fill in your full name, email address, and phone number.');
      return;
    }

    setErrorMessage('');
    setIsSubmitting(true);

    const hardwareDetails = isHardwareEnquiry
      ? `Category: ${formData.hardwareCategory}${formData.hardwareQuantity.trim() ? ` | Qty/Timeline: ${formData.hardwareQuantity.trim()}` : ''}`
      : '';
    const combinedNotes = [hardwareDetails, contextNotes].filter(Boolean).join(' | ');

    const payload = {
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      solution: isHardwareEnquiry ? `${sourceContext} (${formData.hardwareCategory})` : sourceContext,
      notes: combinedNotes,
      priority: 'High',
      source: isHardwareEnquiry ? 'Hardware Enquiry' : 'Website Enquiry'
    };

    try {
      await saveLeadToDatabase(payload);
      addLead(payload, { skipRemoteSync: true, silentToast: true });
      setFormData({
        name: '',
        email: '',
        phone: '',
        hardwareCategory: 'Industrial Barcode Printers',
        hardwareQuantity: ''
      });
      setIsSuccess(true);
    } catch (err) {
      setErrorMessage('Unable to submit right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '0.78rem 0.9rem 0.78rem 2.55rem',
    borderRadius: '10px',
    border: '1px solid #cbd5e1',
    backgroundColor: '#f8fafc',
    color: '#0f172a',
    fontSize: '0.94rem',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 0.16s ease, box-shadow 0.16s ease, background-color 0.16s ease'
  };

  const handleInputFocus = (e) => {
    e.currentTarget.style.borderColor = '#0071ba';
    e.currentTarget.style.backgroundColor = '#ffffff';
    e.currentTarget.style.boxShadow = '0 0 0 3px rgba(0, 113, 186, 0.12)';
  };

  const handleInputBlur = (e) => {
    e.currentTarget.style.borderColor = '#cbd5e1';
    e.currentTarget.style.backgroundColor = '#f8fafc';
    e.currentTarget.style.boxShadow = 'none';
  };

  return (
    <div
      className="modal-overlay"
      data-lenis-prevent="true"
      onClick={closeDemoModal}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(15, 23, 42, 0.52)',
        backdropFilter: 'blur(4px)',
        overflowY: 'auto',
        padding: '1.25rem 1rem'
      }}
    >
      <div
        className="modal-container"
        role="dialog"
        aria-modal="true"
        aria-labelledby="atpl-enquiry-heading"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '470px',
          width: '100%',
          padding: '1.75rem',
          borderRadius: '16px',
          backgroundColor: '#ffffff',
          border: '1px solid #e2e8f0',
          boxShadow: '0 24px 60px rgba(15, 23, 42, 0.2), 0 0 0 1px rgba(0, 113, 186, 0.06)',
          position: 'relative',
          margin: 'auto',
          boxSizing: 'border-box'
        }}
      >
        {/* Close Button */}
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
            justifyContent: 'center',
            transition: 'all 0.15s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#e2e8f0';
            e.currentTarget.style.color = '#0f172a';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#f1f5f9';
            e.currentTarget.style.color = '#475569';
          }}
        >
          <X size={18} />
        </button>

        {/* Single Enquiry Tab Badge */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.4rem 0.9rem',
            borderRadius: '999px',
            backgroundColor: '#eff6ff',
            border: '1px solid #bfdbfe',
            color: '#0071ba',
            fontSize: '0.82rem',
            fontWeight: 700,
            marginBottom: '1rem'
          }}
        >
          {isHardwareEnquiry ? <Cpu size={14} /> : <MessageSquare size={14} />}
          <span>{isHardwareEnquiry ? 'Hardware Enquiry' : 'Enquiry'}</span>
        </div>

        {isSuccess ? (
          <div style={{ textAlign: 'center', padding: '1rem 0 0.5rem' }}>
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
              style={{
                fontSize: '1.35rem',
                fontWeight: 800,
                color: '#0f172a',
                marginBottom: '0.5rem',
                lineHeight: 1.25
              }}
            >
              Thank you, we will contact you.
            </h2>
            <p
              style={{
                fontSize: '0.92rem',
                color: '#475569',
                lineHeight: 1.55,
                marginBottom: '1.5rem'
              }}
            >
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
                background: 'linear-gradient(135deg, #0071ba 0%, #0284c7 100%)',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '0.95rem',
                cursor: 'pointer',
                boxShadow: '0 6px 18px rgba(0, 113, 186, 0.25)'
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
                fontSize: '1.42rem',
                fontWeight: 800,
                color: '#0f172a',
                marginBottom: '0.35rem',
                lineHeight: 1.2,
                letterSpacing: '-0.02em'
              }}
            >
              {isHardwareEnquiry ? 'Hardware & AIDC Enquiry' : 'Send an Enquiry'}
            </h2>
            <p
              style={{
                fontSize: '0.9rem',
                color: '#475569',
                lineHeight: 1.5,
                marginBottom: isHardwareEnquiry && sourceContext !== 'Hardware & AIDC Enquiry' ? '0.85rem' : '1.35rem'
              }}
            >
              {isHardwareEnquiry
                ? 'Select your hardware category and share your contact details for an engineering quote.'
                : 'Share your contact details and our engineering team will reach out to you.'}
            </p>

            {isHardwareEnquiry && sourceContext !== 'Hardware & AIDC Enquiry' && (
              <div
                style={{
                  backgroundColor: '#eff6ff',
                  border: '1px solid #bfdbfe',
                  borderRadius: '10px',
                  padding: '0.6rem 0.85rem',
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  color: '#005a96',
                  marginBottom: '1.15rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem'
                }}
              >
                <Cpu size={15} />
                <span>Selected Unit: {sourceContext}</span>
              </div>
            )}

            {errorMessage && (
              <div
                role="alert"
                style={{
                  backgroundColor: '#fef2f2',
                  border: '1px solid #fecaca',
                  color: '#b91c1c',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  padding: '0.65rem 0.85rem',
                  borderRadius: '8px',
                  marginBottom: '1rem'
                }}
              >
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label
                  htmlFor="enquiry-full-name"
                  style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, color: '#1e293b', marginBottom: '0.4rem' }}
                >
                  Full Name <span style={{ color: '#0071ba' }}>*</span>
                </label>
                <div style={{ position: 'relative' }}>
                  <User size={16} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                  <input
                    id="enquiry-full-name"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    onFocus={handleInputFocus}
                    onBlur={handleInputBlur}
                    style={inputStyle}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-email"
                  style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, color: '#1e293b', marginBottom: '0.4rem' }}
                >
                  Email <span style={{ color: '#0071ba' }}>*</span>
                </label>
                <div style={{ position: 'relative' }}>
                  <Mail size={16} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                  <input
                    id="enquiry-email"
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    onFocus={handleInputFocus}
                    onBlur={handleInputBlur}
                    style={inputStyle}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-phone"
                  style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, color: '#1e293b', marginBottom: '0.4rem' }}
                >
                  Phone Number <span style={{ color: '#0071ba' }}>*</span>
                </label>
                <div style={{ position: 'relative' }}>
                  <Phone size={16} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                  <input
                    id="enquiry-phone"
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    onFocus={handleInputFocus}
                    onBlur={handleInputBlur}
                    style={inputStyle}
                  />
                </div>
              </div>

              {isHardwareEnquiry && (
                <>
                  <div>
                    <label
                      htmlFor="enquiry-hardware-category"
                      style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, color: '#1e293b', marginBottom: '0.4rem' }}
                    >
                      Hardware Category
                    </label>
                    <div style={{ position: 'relative' }}>
                      <Layers size={16} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b', pointerEvents: 'none' }} />
                      <select
                        id="enquiry-hardware-category"
                        value={formData.hardwareCategory}
                        onChange={(e) => setFormData({ ...formData, hardwareCategory: e.target.value })}
                        onFocus={handleInputFocus}
                        onBlur={handleInputBlur}
                        style={{ ...inputStyle, cursor: 'pointer' }}
                      >
                        <option value="Industrial Barcode Printers">Industrial Barcode Printers</option>
                        <option value="Industrial 2D & DPM Scanners">Industrial 2D &amp; DPM Scanners</option>
                        <option value="Fixed UHF RFID Portals">Fixed UHF RFID Portals</option>
                        <option value="Rugged Mobile Computers">Rugged Mobile Computers</option>
                        <option value="Laser & DPM Marking">Laser &amp; DPM Marking</option>
                        <option value="Machine Vision Sensors">Machine Vision Sensors</option>
                        <option value="Touch Panel PCs & Kiosks">Touch Panel PCs &amp; Kiosks</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-hardware-qty"
                      style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, color: '#1e293b', marginBottom: '0.4rem' }}
                    >
                      Approx. Units / Plant Requirement
                    </label>
                    <input
                      id="enquiry-hardware-qty"
                      type="text"
                      placeholder="e.g. 10 printers + 2 RFID dock gates"
                      value={formData.hardwareQuantity}
                      onChange={(e) => setFormData({ ...formData, hardwareQuantity: e.target.value })}
                      onFocus={handleInputFocus}
                      onBlur={handleInputBlur}
                      style={{ ...inputStyle, paddingLeft: '0.9rem' }}
                    />
                  </div>
                </>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                style={{
                  marginTop: '0.4rem',
                  width: '100%',
                  padding: '0.9rem 1.25rem',
                  borderRadius: '10px',
                  border: 'none',
                  background: 'linear-gradient(135deg, #0071ba 0%, #0284c7 100%)',
                  color: '#ffffff',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  cursor: isSubmitting ? 'not-allowed' : 'pointer',
                  opacity: isSubmitting ? 0.78 : 1,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  boxShadow: '0 8px 20px rgba(0, 113, 186, 0.25)',
                  transition: 'transform 0.15s ease, box-shadow 0.15s ease'
                }}
              >
                <Send size={16} />
                <span>{isSubmitting ? 'Submitting...' : 'Submit Enquiry'}</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
