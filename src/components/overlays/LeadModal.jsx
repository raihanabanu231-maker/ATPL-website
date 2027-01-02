import React, { useState, useEffect, useRef, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { useApp } from '../../context/AppContext';
import { saveLeadToDatabase, submitWebsiteEnquiry } from '../../services/dbService';
import { X, CheckCircle2, Send, Cpu, Layers, ChevronRight, ChevronDown, Check, Phone, Award } from 'lucide-react';
import { DOWNLOADED_HARDWARE_PRODUCTS } from '../../data/downloadedHardwareProducts';
import { OTHER_BRAND_HARDWARE_PRODUCTS } from '../../data/otherHardwareProducts';
import {
  HARDWARE_CATEGORIES,
  TOP_OEM_ENQUIRY_MODELS,
  getOrderedBrandsForCategory,
  resolveProductBrand,
  resolveProductCategory
} from '../../data/hardwareTaxonomy';

const ALL_ENQUIRY_HARDWARE_MODELS = [
  ...TOP_OEM_ENQUIRY_MODELS,
  ...DOWNLOADED_HARDWARE_PRODUCTS,
  ...OTHER_BRAND_HARDWARE_PRODUCTS
]
  .map((item) => ({
    ...item,
    _category: resolveProductCategory(item),
    _brand: resolveProductBrand(item)
  }))
  .filter((item) => {
    const t = (item.title || '').trim().toLowerCase();
    return item._brand !== 'other' && item._brand !== 'atpl' && item._brand !== 'cipherlab' && !t.startsWith('atpl ');
  });

export const HARDWARE_PRODUCTS = [
  'Brady Wired Scanner 1D / 2D',
  'Zebra Wireless Scanner 1D / 2D',
  'Datalogic Industrial High-Performance Scanner',
  'Newland Handsfree Presentation Scanner',
  'Datalogic DPM Scanner',
  'Fixed Conveyor & Vision Scanner',
  'Brady Industrial Mid-Range Printer',
  'TSC Printronix High-Performance Industrial Printer',
  'Printronix RFID Printer',
  'Brady Mobile Printer',
  'Brady Desktop Printer',
  'HID Fargo HDP6600',
  'Enterprise Mobile Computer',
  'Zebra Rugged Device',
  'ATEX Zone Hazardous-Area Device',
  'Zebra Cold Storage Device',
  'ATPL Rugged Industrial Tablet',
  'CSL / Zebra Mobile RFID Reader',
  'Impinj / Zebra Fixed RFID Reader & Dock Portal',
  'Zebra RFID Antenna & Omni-ID Max Tags',
  'Forbes Macsa Fiber Laser Marking',
  'Forbes Macsa CO2 Laser Marking',
  'Telesis UV Laser Marking',
  'Bradma / Telesis Pin Marking',
  'Advantech Industrial Touch System',
  'Kiosk System',
  'Industrial PLC & Conveyor Automation',
  'Vocollect SRX3 Wearable Voice Headset'
];

export const SOFTWARE_PRODUCTS = [
  'PerfectEdge MDM',
  'Perfect Labeler',
  'Perfect Flow 360',
  'Perfect Audit',
  'Perfect Stocks WMS',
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
export const OTHER_PRODUCT_OPTION = 'Other / Custom Requirement';

export const ProductMultiDropdown = ({
  isSoftwareOnly,
  selectedProduct,
  onSelect,
  fieldStyle
}) => {
  const [open, setOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const containerRef = useRef(null);
  const searchInputRef = useRef(null);
  const grp = isSoftwareOnly ? 'software' : 'hardware';
  const baseList = isSoftwareOnly ? SOFTWARE_PRODUCTS : HARDWARE_PRODUCTS;
  const placeholder = isSoftwareOnly ? 'Select a software product...' : 'Select a hardware product...';
  const query = searchText.trim().toLowerCase();
  const matchingProducts = query
    ? baseList.filter((item) => item.toLowerCase().includes(query))
    : baseList;

  useEffect(() => {
    if (!open) return undefined;
    setTimeout(() => searchInputRef.current?.focus(), 0);
    const onDocClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
        setSearchText('');
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [open]);

  return (
    <div ref={containerRef} style={{ position: 'relative' }}>
      <button
        id="enquiry-product"
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        style={{
          ...fieldStyle,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          textAlign: 'left',
          cursor: 'pointer',
          color: selectedProduct ? '#0f172a' : '#64748b'
        }}
      >
        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {selectedProduct || placeholder}
        </span>
        <ChevronDown size={16} color="#64748b" style={{ flexShrink: 0, marginLeft: '0.5rem' }} />
      </button>

      {open && (
        <div
          className="atpl-product-dropdown-panel"
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 'calc(100% + 4px)',
            zIndex: 50,
            backgroundColor: '#ffffff',
            border: '1px solid #cbd5e1',
            borderRadius: '10px',
            boxShadow: '0 12px 28px rgba(15, 23, 42, 0.16)',
            overflow: 'hidden'
          }}
        >
          <div style={{ padding: '0.45rem', borderBottom: '1px solid #e2e8f0', backgroundColor: '#f8fafc' }}>
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search ATPL products..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              style={{
                width: '100%',
                padding: '0.45rem 0.65rem',
                borderRadius: '7px',
                border: '1px solid #cbd5e1',
                fontSize: '0.84rem',
                color: '#0f172a',
                backgroundColor: '#ffffff',
                outline: 'none',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <ul
            role="listbox"
            style={{
              maxHeight: '210px',
              overflowY: 'auto',
              margin: 0,
              padding: '0.35rem',
              listStyle: 'none'
            }}
          >
            {matchingProducts.length === 0 ? (
              <li style={{ padding: '0.45rem 0.7rem', fontSize: '0.82rem', color: '#64748b' }}>
                No matching ATPL product found.
              </li>
            ) : (
              matchingProducts.map((item) => {
                const active = item === selectedProduct;
                return (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelect(grp, item);
                        setOpen(false);
                        setSearchText('');
                      }}
                      style={{
                        width: '100%',
                        textAlign: 'left',
                        padding: '0.5rem 0.7rem',
                        borderRadius: '7px',
                        border: 'none',
                        backgroundColor: active ? '#eff6ff' : 'transparent',
                        color: active ? '#0071ba' : '#0f172a',
                        fontWeight: active ? 700 : 500,
                        fontSize: '0.86rem',
                        cursor: 'pointer'
                      }}
                    >
                      {item}
                    </button>
                  </li>
                );
              })
            )}

            <li style={{ borderTop: '1px solid #e2e8f0', marginTop: '0.25rem', paddingTop: '0.25rem' }}>
              <button
                type="button"
                onClick={() => {
                  onSelect(grp, OTHER_PRODUCT_OPTION);
                  setOpen(false);
                  setSearchText('');
                }}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '0.5rem 0.7rem',
                  borderRadius: '7px',
                  border: 'none',
                  backgroundColor: selectedProduct === OTHER_PRODUCT_OPTION ? '#eff6ff' : 'transparent',
                  color: '#0369a1',
                  fontWeight: 700,
                  fontSize: '0.86rem',
                  cursor: 'pointer'
                }}
              >
                {OTHER_PRODUCT_OPTION}
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

/**
 * Website-wide Enquiry modal matching the Contact page "Send an Enquiry" form size & layout.
 */
export const LeadModal = () => {
  const { demoModalOpen, closeDemoModal, demoModalPrefill, addLead, addToast, currentView } = useApp();

  const isPartnerMode =
    typeof demoModalPrefill === 'object' && demoModalPrefill?.mode === 'partner';
  const isHardwareOnly =
    !isPartnerMode &&
    ((typeof demoModalPrefill === 'object' && demoModalPrefill?.mode === 'hardware') ||
      (currentView === 'hardware' && demoModalPrefill?.mode !== 'software'));
  const isSoftwareOnly =
    !isPartnerMode &&
    ((typeof demoModalPrefill === 'object' && demoModalPrefill?.mode === 'software') ||
      (currentView === 'software' && demoModalPrefill?.mode !== 'hardware'));

  const sourceContext =
    typeof demoModalPrefill === 'string'
      ? demoModalPrefill
      : demoModalPrefill?.product || demoModalPrefill?.solution || 'Website Enquiry';
  const contextNotes =
    typeof demoModalPrefill === 'object' && demoModalPrefill?.notes
      ? demoModalPrefill.notes
      : '';

  const [productGroup, setProductGroup] = useState('hardware');
  const [hwCategoryId, setHwCategoryId] = useState('barcode-scanners');
  const [hwBrandId, setHwBrandId] = useState('honeywell');
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    product: '',
    customProduct: '',
    partnerType: 'OEM / Hardware Manufacturer',
    partnerFocus: 'AIDC & Barcode Scanners',
    location: '',
    requirements: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Show ALL ATPL OEM brands, with top-selling brands for the selected category prioritized first
  const orderedHwBrands = useMemo(() => {
    const ordered = getOrderedBrandsForCategory(hwCategoryId);
    const catModels = ALL_ENQUIRY_HARDWARE_MODELS.filter((m) => m._category === hwCategoryId);
    const withCounts = ordered.map((b, idx) => ({
      ...b,
      _priorityIdx: idx,
      count: catModels.filter((m) => m._brand === b.id).length
    }));
    // Keep category top-selling brands (with models) at the top in exact priority order, then remaining OEMs
    return [...withCounts].sort((a, b) => {
      const aHas = a.count > 0 ? 0 : 1;
      const bHas = b.count > 0 ? 0 : 1;
      if (aHas !== bHas) return aHas - bHas;
      return a._priorityIdx - b._priorityIdx;
    });
  }, [hwCategoryId]);

  // All deduplicated models for the selected OEM Brand + Category in the Enquiry modal
  const hwModelsForBrand = useMemo(() => {
    const seen = new Set();
    return ALL_ENQUIRY_HARDWARE_MODELS.filter((m) => {
      if (m._category !== hwCategoryId || m._brand !== hwBrandId) return false;
      const key = (m.title || '').trim().toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [hwCategoryId, hwBrandId]);

  useEffect(() => {
    if (!demoModalOpen) return;
    setIsSuccess(false);
    setErrorMessage('');
    setIsSubmitting(false);

    if (isHardwareOnly) {
      setProductGroup('hardware');
      const prefillCatId =
        typeof demoModalPrefill === 'object' && demoModalPrefill?.categoryId
          ? demoModalPrefill.categoryId
          : 'barcode-scanners';
      const validCat = HARDWARE_CATEGORIES.find((c) => c.id === prefillCatId)
        ? prefillCatId
        : 'barcode-scanners';
      setHwCategoryId(validCat);

      const ordered = getOrderedBrandsForCategory(validCat);
      const catModels = ALL_ENQUIRY_HARDWARE_MODELS.filter((m) => m._category === validCat);
      const prefillBrandId =
        typeof demoModalPrefill === 'object' && demoModalPrefill?.brandId && demoModalPrefill.brandId !== 'all'
          ? demoModalPrefill.brandId
          : (ordered.find((b) => catModels.some((m) => m._brand === b.id))?.id || ordered[0]?.id || 'honeywell');
      setHwBrandId(prefillBrandId);

      const brandModels = catModels.filter((m) => m._brand === prefillBrandId);
      const explicitProduct =
        typeof demoModalPrefill === 'object' && demoModalPrefill?.product
          ? demoModalPrefill.product
          : '';
      const matchedModel =
        brandModels.find((m) => m.title.toLowerCase() === explicitProduct.toLowerCase())?.title ||
        brandModels[0]?.title ||
        `${ordered.find((b) => b.id === prefillBrandId)?.name || 'OEM'} — ${HARDWARE_CATEGORIES.find((c) => c.id === validCat)?.label || 'Hardware'}`;

      setFormData((prev) => ({
        ...prev,
        product: matchedModel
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
  }, [demoModalOpen, isHardwareOnly, isSoftwareOnly, sourceContext, demoModalPrefill]);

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
    if (formData.product === OTHER_PRODUCT_OPTION && formData.customProduct.trim().length < 2) {
      setErrorMessage('Please specify your custom requirement.');
      return;
    }

    setErrorMessage('');
    setIsSubmitting(true);

    const resolvedSolution = isPartnerMode
      ? `${formData.partnerType} — ${formData.partnerFocus}`
      : formData.product === OTHER_PRODUCT_OPTION
      ? `Other: ${formData.customProduct.trim()}`
      : formData.product || 'General Website Enquiry';

    const combinedNotes = [
      formData.requirements.trim(),
      formData.location.trim() ? `Location: ${formData.location.trim()}` : '',
      isPartnerMode
        ? `Partnership Type: ${formData.partnerType} | Focus: ${formData.partnerFocus}`
        : `Category: ${productGroup === 'software' ? 'Software' : 'Hardware'}`,
      contextNotes
    ].filter(Boolean).join(' | ');

    const payload = {
      name: cleanName,
      company: cleanCompany,
      email: cleanEmail,
      phone: cleanPhone,
      solution: resolvedSolution,
      notes: combinedNotes,
      priority: 'High',
      source: isPartnerMode
        ? 'Partner Request Form'
        : isHardwareOnly
        ? 'Hardware Enquiry'
        : isSoftwareOnly
        ? 'Software Enquiry'
        : 'Website Enquiry'
    };

    try {
      const crmRes = await submitWebsiteEnquiry({
        fullName: cleanName,
        company: cleanCompany,
        email: cleanEmail,
        phoneNumber: cleanPhone,
        ourProducts: isPartnerMode ? 'Partner Request' : productGroup === 'software' ? 'Software' : 'Hardware',
        product: resolvedSolution,
        cityLocation: formData.location.trim(),
        message: formData.requirements.trim()
      });
      saveLeadToDatabase(payload).catch(() => {});
      addLead({ ...payload, crmLeadId: crmRes?.data?.leadId }, { skipRemoteSync: true, silentToast: true });
      if (addToast) {
        addToast('Enquiry Sent to CRM', crmRes?.message || 'Your enquiry has been forwarded to our team.', 'success');
      }
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: 'generate_lead',
        form_name: isPartnerMode ? 'partner_request_modal' : 'enquiry_modal'
      });
      if (typeof window.fbq === 'function') {
        window.fbq('track', 'Lead');
      }
      setFormData({
        name: '',
        company: '',
        email: '',
        phone: '',
        product: isSoftwareOnly ? SOFTWARE_PRODUCTS[0] : isHardwareOnly ? HARDWARE_PRODUCTS[0] : '',
        customProduct: '',
        partnerType: 'OEM / Hardware Manufacturer',
        partnerFocus: 'AIDC & Barcode Scanners',
        location: '',
        requirements: ''
      });
      setIsSuccess(true);
    } catch (err) {
      setErrorMessage(err?.message || 'Unable to submit right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const fieldStyle = {
    width: '100%',
    maxWidth: '100%',
    minWidth: 0,
    minHeight: '42px',
    padding: '0.56rem 0.8rem',
    borderRadius: '10px',
    border: '1px solid #cbd5e1',
    backgroundColor: '#ffffff',
    color: '#0f172a',
    fontSize: '0.92rem',
    outline: 'none',
    boxSizing: 'border-box',
    textOverflow: 'ellipsis',
    transition: 'border-color 0.16s ease, box-shadow 0.16s ease'
  };

  const labelStyle = {
    display: 'block',
    fontSize: '0.79rem',
    fontWeight: 700,
    color: '#1e293b',
    marginBottom: '0.24rem'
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
      className="modal-overlay atpl-lead-modal-overlay"
      data-lenis-prevent="true"
      onClick={closeDemoModal}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2147483640,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflowY: 'auto',
        overflowX: 'hidden',
        WebkitOverflowScrolling: 'touch',
        overscrollBehavior: 'contain',
        backgroundColor: 'rgba(15, 23, 42, 0.58)',
        backdropFilter: 'blur(6px)',
        padding: 'clamp(0.5rem, 1.5vw, 1rem)'
      }}
    >
      <style>{`
        .atpl-lead-modal-card form > div,
        .atpl-lead-modal-card form > div > div {
          min-width: 0;
        }
        .atpl-lead-modal-card select {
          appearance: none;
          -webkit-appearance: none;
          background-color: #ffffff;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 0.75rem center;
          background-size: 16px 16px;
          padding-right: 2.3rem !important;
        }
        .atpl-lead-modal-submit-wrap {
          position: static;
          background: transparent;
          padding: 0.4rem 0 0.2rem 0;
          margin-top: 0.2rem;
        }
        @media (max-width: 640px) {
          .atpl-lead-modal-overlay {
            align-items: stretch !important;
            padding: 0 !important;
          }
          .atpl-lead-modal-card {
            width: 100% !important;
            max-width: 100% !important;
            min-height: 100dvh !important;
            max-height: 100dvh !important;
            margin: 0 !important;
            overflow-y: auto !important;
            overflow-x: hidden !important;
            padding: 0.9rem 1rem calc(1.25rem + env(safe-area-inset-bottom, 0px)) 1rem !important;
            border-radius: 0 !important;
            border-left: none !important;
            border-right: none !important;
            border-bottom: none !important;
          }
          .atpl-lead-modal-card input,
          .atpl-lead-modal-card select,
          .atpl-lead-modal-card textarea {
            font-size: 16px !important;
            min-height: 44px !important;
            border: 1px solid #cbd5e1 !important;
            border-radius: 10px !important;
          }
          .atpl-lead-modal-card .atpl-product-dropdown-panel {
            position: static !important;
            margin-top: 6px !important;
            box-shadow: 0 4px 12px rgba(15, 23, 42, 0.08) !important;
          }
          .atpl-lead-modal-card .atpl-product-dropdown-panel button {
            min-height: 42px !important;
            font-size: 0.94rem !important;
          }
        }
      `}</style>
      <div
        className="atpl-lead-modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="atpl-enquiry-heading"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '680px',
          width: '100%',
          maxHeight: '92dvh',
          overflowY: 'auto',
          overflowX: 'hidden',
          WebkitOverflowScrolling: 'touch',
          padding: 'clamp(1rem, 2.2vw, 1.4rem)',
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
            top: '0.85rem',
            right: '0.85rem',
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
                fontSize: '1.3rem',
                fontWeight: 900,
                color: '#0f172a',
                margin: '0 0 0.9rem 0',
                paddingRight: '2.5rem',
                letterSpacing: '-0.02em'
              }}
            >
              {isPartnerMode
                ? 'Partner Request Form'
                : isHardwareOnly
                ? 'Hardware Enquiry'
                : isSoftwareOnly
                ? 'Software Enquiry'
                : 'Send an Enquiry'}
            </h2>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem 0.9rem',
                padding: '0.55rem 0.85rem',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #f0f9ff 0%, #f8fafc 100%)',
                border: '1px solid #bae6fd',
                marginBottom: '0.85rem',
                fontSize: '0.78rem'
              }}
            >
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontWeight: 800, color: '#063a58' }}>
                <Award size={15} color="#0071ba" style={{ flexShrink: 0 }} />
                <span>20+ Years Company in AIDC &amp; Solutions</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.45rem', color: '#334155', fontWeight: 600 }}>
                <Phone size={13} color="#0071ba" style={{ flexShrink: 0 }} />
                {isSoftwareOnly ? (
                  <>
                    <span style={{ color: '#475569' }}>Software:</span>
                    <a href="tel:+917904748478" style={{ color: '#0071ba', fontWeight: 800, textDecoration: 'none' }}>+91 79047 48478</a>
                  </>
                ) : (
                  <>
                    <span style={{ color: '#475569' }}>Sales:</span>
                    <a href="tel:+917305635993" style={{ color: '#0071ba', fontWeight: 800, textDecoration: 'none' }}>+91 73056 35993</a>
                  </>
                )}
              </div>
            </div>

            {errorMessage && (
              <div
                role="alert"
                style={{
                  backgroundColor: '#fef2f2',
                  border: '1px solid #fecaca',
                  color: '#b91c1c',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  padding: '0.5rem 0.75rem',
                  borderRadius: '8px',
                  marginBottom: '0.65rem'
                }}
              >
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '0.7rem' }}>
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

              {isPartnerMode ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '0.7rem' }}>
                  <div>
                    <label htmlFor="partner-type" style={labelStyle}>
                      Partnership Type
                    </label>
                    <select
                      id="partner-type"
                      value={formData.partnerType}
                      onChange={(e) => setFormData((prev) => ({ ...prev, partnerType: e.target.value }))}
                      onFocus={onFocus}
                      onBlur={onBlur}
                      style={{ ...fieldStyle, cursor: 'pointer', color: '#0f172a' }}
                    >
                      <option value="OEM / Hardware Manufacturer">OEM / Hardware Manufacturer</option>
                      <option value="System Integrator">System Integrator</option>
                      <option value="Channel / Reseller Partner">Channel / Reseller Partner</option>
                      <option value="Software / ERP Alliance">Software / ERP Alliance</option>
                      <option value="Technology / Service Partner">Technology / Service Partner</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="partner-focus" style={labelStyle}>
                      Technology Focus Area
                    </label>
                    <select
                      id="partner-focus"
                      value={formData.partnerFocus}
                      onChange={(e) => setFormData((prev) => ({ ...prev, partnerFocus: e.target.value }))}
                      onFocus={onFocus}
                      onBlur={onBlur}
                      style={{ ...fieldStyle, cursor: 'pointer', color: '#0f172a' }}
                    >
                      <option value="AIDC & Barcode Scanners">AIDC &amp; Barcode Scanners</option>
                      <option value="Industrial & RFID Printers">Industrial &amp; RFID Printers</option>
                      <option value="RAIN RFID & Portals">RAIN RFID &amp; Portals</option>
                      <option value="Machine Vision & Automation">Machine Vision &amp; Automation</option>
                      <option value="Enterprise Software & WMS">Enterprise Software &amp; WMS</option>
                      <option value="Other / Multiple">Other / Multiple</option>
                    </select>
                  </div>
                </div>
              ) : !isHardwareOnly && !isSoftwareOnly ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '0.9rem' }}>
                  <div>
                    <label htmlFor="enquiry-category" style={labelStyle}>
                      Our Products
                    </label>
                    <select
                      id="enquiry-category"
                      value={productGroup || 'hardware'}
                      onChange={(e) => {
                        const grp = e.target.value;
                        setProductGroup(grp);
                        setFormData((prev) => ({ ...prev, product: '' }));
                      }}
                      onFocus={onFocus}
                      onBlur={onBlur}
                      style={{
                        ...fieldStyle,
                        cursor: 'pointer',
                        color: '#0f172a'
                      }}
                    >
                      <option value="hardware">Hardware</option>
                      <option value="software">Software</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="enquiry-product" style={labelStyle}>
                      {productGroup === 'software' ? 'Software Product' : 'Hardware Product'}
                    </label>
                    <ProductMultiDropdown
                      isHardwareOnly={productGroup !== 'software'}
                      isSoftwareOnly={productGroup === 'software'}
                      productGroup={productGroup || 'hardware'}
                      selectedProduct={formData.product}
                      fieldStyle={fieldStyle}
                      onSelect={(grp, item) => {
                        setProductGroup(grp);
                        setFormData((prev) => ({
                          ...prev,
                          product: item,
                          customProduct: item === OTHER_PRODUCT_OPTION ? prev.customProduct : ''
                        }));
                      }}
                    />
                  </div>
                </div>
              ) : null}

              {!isHardwareOnly && !isSoftwareOnly && formData.product === OTHER_PRODUCT_OPTION && (
                <div>
                  <label htmlFor="enquiry-custom-product" style={labelStyle}>
                    Specify Custom Requirement <span style={{ color: '#0071ba' }}>*</span>
                  </label>
                  <input
                    id="enquiry-custom-product"
                    type="text"
                    required
                    autoFocus
                    placeholder="Type your required model, product, or custom requirement..."
                    value={formData.customProduct}
                    onChange={(e) => setFormData({ ...formData, customProduct: e.target.value })}
                    onFocus={onFocus}
                    onBlur={onBlur}
                    style={fieldStyle}
                  />
                </div>
              )}

              {isHardwareOnly && (
                <>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '0.7rem' }}>
                    <div>
                      <label htmlFor="enquiry-hw-category" style={labelStyle}>
                        Hardware Category
                      </label>
                      <select
                        id="enquiry-hw-category"
                        value={hwCategoryId}
                        onChange={(e) => {
                          const nextCat = e.target.value;
                          setHwCategoryId(nextCat);
                          const nextOrdered = getOrderedBrandsForCategory(nextCat);
                          const catModels = ALL_ENQUIRY_HARDWARE_MODELS.filter((m) => m._category === nextCat);
                          const topBrand = nextOrdered.find((b) => catModels.some((m) => m._brand === b.id)) || nextOrdered[0];
                          const nextBrandId = topBrand?.id || 'honeywell';
                          setHwBrandId(nextBrandId);
                          const brandModels = catModels.filter((m) => m._brand === nextBrandId);
                          setFormData((prev) => ({
                            ...prev,
                            product: brandModels[0]?.title || `${topBrand?.name || 'OEM'} — ${HARDWARE_CATEGORIES.find((c) => c.id === nextCat)?.label || ''}`
                          }));
                        }}
                        onFocus={onFocus}
                        onBlur={onBlur}
                        style={{ ...fieldStyle, cursor: 'pointer', color: '#0f172a' }}
                      >
                        {HARDWARE_CATEGORIES.map((cat) => (
                          <option key={cat.id} value={cat.id}>{cat.label}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="enquiry-hw-brand" style={labelStyle}>
                        OEM Brand
                      </label>
                      <select
                        id="enquiry-hw-brand"
                        value={hwBrandId}
                        onChange={(e) => {
                          const nextBrand = e.target.value;
                          setHwBrandId(nextBrand);
                          const brandModels = ALL_ENQUIRY_HARDWARE_MODELS.filter(
                            (m) => m._category === hwCategoryId && m._brand === nextBrand
                          );
                          const brandName = orderedHwBrands.find((b) => b.id === nextBrand)?.name || nextBrand;
                          setFormData((prev) => ({
                            ...prev,
                            product: brandModels[0]?.title || `${brandName} — ${HARDWARE_CATEGORIES.find((c) => c.id === hwCategoryId)?.label || ''}`
                          }));
                        }}
                        onFocus={onFocus}
                        onBlur={onBlur}
                        style={{ ...fieldStyle, cursor: 'pointer', color: '#0f172a' }}
                      >
                        {orderedHwBrands.map((b) => (
                          <option key={b.id} value={b.id}>
                            {b.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="enquiry-hw-model" style={labelStyle}>
                      Product Model ({orderedHwBrands.find((b) => b.id === hwBrandId)?.name || 'OEM'})
                    </label>
                    <select
                      id="enquiry-hw-model"
                      value={formData.product}
                      onChange={(e) => setFormData((prev) => ({ ...prev, product: e.target.value }))}
                      onFocus={onFocus}
                      onBlur={onBlur}
                      style={{ ...fieldStyle, cursor: 'pointer', color: '#0f172a' }}
                    >
                      {hwModelsForBrand.length > 0 ? (
                        hwModelsForBrand.map((m) => (
                          <option key={m.id} value={m.title}>{m.title}</option>
                        ))
                      ) : (
                        <option value={`${orderedHwBrands.find((b) => b.id === hwBrandId)?.name || 'OEM'} — ${HARDWARE_CATEGORIES.find((c) => c.id === hwCategoryId)?.label || ''}`}>
                          All {orderedHwBrands.find((b) => b.id === hwBrandId)?.name || ''} Models ({HARDWARE_CATEGORIES.find((c) => c.id === hwCategoryId)?.label})
                        </option>
                      )}
                      <option value={OTHER_PRODUCT_OPTION}>{OTHER_PRODUCT_OPTION}</option>
                    </select>
                  </div>

                  {formData.product === OTHER_PRODUCT_OPTION && (
                    <div>
                      <label htmlFor="enquiry-custom-product" style={labelStyle}>
                        Specify Custom Requirement <span style={{ color: '#0071ba' }}>*</span>
                      </label>
                      <input
                        id="enquiry-custom-product"
                        type="text"
                        required
                        autoFocus
                        placeholder="Type your required model, OEM brand, or custom requirement..."
                        value={formData.customProduct}
                        onChange={(e) => setFormData({ ...formData, customProduct: e.target.value })}
                        onFocus={onFocus}
                        onBlur={onBlur}
                        style={fieldStyle}
                      />
                    </div>
                  )}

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
                </>
              )}

              {!isHardwareOnly && (
                <>
                  <div style={{ display: 'grid', gridTemplateColumns: isSoftwareOnly ? 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))' : '1fr', gap: '0.7rem' }}>
                    {isSoftwareOnly && (
                      <div>
                        <label htmlFor="enquiry-product" style={labelStyle}>
                          Software Product
                        </label>
                        <ProductMultiDropdown
                          isHardwareOnly={false}
                          isSoftwareOnly={true}
                          productGroup={productGroup}
                          selectedProduct={formData.product}
                          fieldStyle={fieldStyle}
                          onSelect={(grp, item) => {
                            setProductGroup(grp);
                            setFormData((prev) => ({
                              ...prev,
                              product: item,
                              customProduct: item === OTHER_PRODUCT_OPTION ? prev.customProduct : ''
                            }));
                          }}
                        />
                      </div>
                    )}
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
                  {isSoftwareOnly && formData.product === OTHER_PRODUCT_OPTION && (
                    <div>
                      <label htmlFor="enquiry-custom-product" style={labelStyle}>
                        Specify Custom Requirement <span style={{ color: '#0071ba' }}>*</span>
                      </label>
                      <input
                        id="enquiry-custom-product"
                        type="text"
                        required
                        autoFocus
                        placeholder="Type your custom software or integration requirement..."
                        value={formData.customProduct}
                        onChange={(e) => setFormData({ ...formData, customProduct: e.target.value })}
                        onFocus={onFocus}
                        onBlur={onBlur}
                        style={fieldStyle}
                      />
                    </div>
                  )}
                </>
              )}

              <div>
                <label htmlFor="enquiry-requirements" style={labelStyle}>Message</label>
                <textarea
                  id="enquiry-requirements"
                  rows={2}
                  placeholder={isPartnerMode ? 'Tell us about your products, territory, or partnership proposal...' : 'Write your message or product requirement...'}
                  value={formData.requirements}
                  onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                  onFocus={onFocus}
                  onBlur={onBlur}
                  style={{ ...fieldStyle, resize: 'none' }}
                />
              </div>

              <div className="atpl-lead-modal-submit-wrap">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  style={{
                    width: '100%',
                    minHeight: '46px',
                    padding: '0.78rem 1.2rem',
                    borderRadius: '10px',
                    border: 'none',
                    background: isSubmitting ? '#94a3b8' : 'linear-gradient(135deg, #001f3f 0%, #0071ba 100%)',
                    color: '#ffffff',
                    fontWeight: 800,
                    fontSize: '0.96rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.55rem',
                    cursor: isSubmitting ? 'not-allowed' : 'pointer',
                    boxShadow: '0 8px 22px rgba(0, 113, 186, 0.28)'
                  }}
                >
                  <Send size={16} />
                  <span>{isSubmitting ? 'Submitting...' : isPartnerMode ? 'Submit Partner Request' : 'Submit Enquiry'}</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
};
