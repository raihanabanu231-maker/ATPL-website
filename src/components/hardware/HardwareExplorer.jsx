import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, ChevronRight, Maximize2, X, Building2, MessageSquare } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { NumberTicker } from '../ui/number-ticker';
import { fetchPublicHardware, normalizeCustomProduct } from '../../services/hardwareService';
import { DOWNLOADED_HARDWARE_PRODUCTS } from '../../data/downloadedHardwareProducts';
import { OTHER_BRAND_HARDWARE_PRODUCTS } from '../../data/otherHardwareProducts';
import {
  HARDWARE_CATEGORIES,
  HARDWARE_BRANDS,
  TOP_OEM_ENQUIRY_MODELS,
  getOrderedBrandsForCategory,
  resolveProductBrand,
  resolveProductCategory,
  resolveProductSubTypes
} from '../../data/hardwareTaxonomy';

export const HardwareExplorer = () => {
  const { openDemoModal } = useApp();

  // Drill-down state: 'all' (All 11 Categories overview) -> Category (Subcategories) -> Detail Modal -> Enquiry
  const [selectedCategoryId, setSelectedCategoryId] = useState('all');
  const [selectedSubTypeId, setSelectedSubTypeId] = useState(null);
  const [selectedBrandId, setSelectedBrandId] = useState(null);

  // Fullscreen inspection modal state
  const [activeSubTypeModal, setActiveSubTypeModal] = useState(null);
  const [activeModalProduct, setActiveModalProduct] = useState(null);
  const [modalImageIdx, setModalImageIdx] = useState(0);
  const [customProducts, setCustomProducts] = useState([]);

  useEffect(() => {
    setModalImageIdx(0);
  }, [activeModalProduct?.id]);

  useEffect(() => {
    let live = true;
    fetchPublicHardware().then((list) => {
      if (live) setCustomProducts(list.map(normalizeCustomProduct));
    });
    return () => { live = false; };
  }, []);

  // Listen to Navbar category selection events
  useEffect(() => {
    const applyTarget = (target) => {
      if (!target) return;
      const validCat = HARDWARE_CATEGORIES.find((c) => c.id === target);
      if (target === 'all') {
        setSelectedCategoryId('all');
        setSelectedSubTypeId(null);
        setSelectedBrandId(null);
      } else if (validCat) {
        setSelectedCategoryId(validCat.id);
        setSelectedSubTypeId(null);
        setSelectedBrandId(null);
      } else if (target === 'kiosk' || target === 'voice') {
        setSelectedCategoryId('touch');
        setSelectedSubTypeId(null);
        setSelectedBrandId(null);
      } else if (typeof target === 'string' && target.startsWith('brand:')) {
        const bId = target.slice(6);
        setSelectedCategoryId('scanners');
        setSelectedSubTypeId('all');
        setSelectedBrandId(bId || 'all');
      }
      setTimeout(() => {
        const el = document.getElementById('hardware-explorer');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    };

    try {
      const raw = sessionStorage.getItem('atpl_nav_target');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.view === 'hardware' && parsed?.target) {
          sessionStorage.removeItem('atpl_nav_target');
          applyTarget(parsed.target);
        }
      }
    } catch {}

    const onSelectFilter = (e) => {
      if (e.detail?.view === 'hardware' && e.detail?.target) {
        try { sessionStorage.removeItem('atpl_nav_target'); } catch {}
        applyTarget(e.detail.target);
      }
    };
    window.addEventListener('atpl:select-filter', onSelectFilter);
    return () => window.removeEventListener('atpl:select-filter', onSelectFilter);
  }, []);

  // Combined normalized catalog: Honeywell + Partner OEMs + Admin custom products
  const allProducts = useMemo(() => {
    const raw = [
      ...DOWNLOADED_HARDWARE_PRODUCTS,
      ...OTHER_BRAND_HARDWARE_PRODUCTS,
      ...customProducts
    ];
    return raw.map((item) => ({
      ...item,
      _category: resolveProductCategory(item),
      _brand: resolveProductBrand(item),
      _subTypes: resolveProductSubTypes(item)
    }));
  }, [customProducts]);

  const isAllCategoriesView = selectedCategoryId === 'all';

  const activeCategory = useMemo(
    () => HARDWARE_CATEGORIES.find((c) => c.id === selectedCategoryId) || HARDWARE_CATEGORIES[0],
    [selectedCategoryId]
  );

  // Dynamic page-level SEO title & meta description for All Hardware, Barcode Scanners, Mobile Computers, etc.
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const title = isAllCategoriesView
      ? 'Enterprise AIDC, Barcode & RFID Hardware Solutions | ATPL'
      : (activeCategory.seoTitle || `${activeCategory.label} — Industrial Hardware | ATPL`);
    const desc = isAllCategoriesView
      ? 'Industrial barcode scanners, mobile computers, RFID readers, printers & machine vision hardware for manufacturing, warehousing & logistics. Request a quote.'
      : (activeCategory.seoDescription || activeCategory.seoBody || activeCategory.description);
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && desc) metaDesc.setAttribute('content', desc);
  }, [isAllCategoriesView, activeCategory]);

  const activeSubType = useMemo(
    () => activeCategory.subTypes.find((s) => s.id === selectedSubTypeId) || null,
    [activeCategory, selectedSubTypeId]
  );

  // Products belonging to the currently selected Category (+ Sub-Type if selected)
  const categoryProducts = useMemo(
    () => allProducts.filter((p) => p._category === activeCategory.id),
    [allProducts, activeCategory]
  );

  const subTypeProducts = useMemo(() => {
    if (!selectedSubTypeId || selectedSubTypeId === 'all') return categoryProducts;
    return categoryProducts.filter((p) => p._subTypes.includes(selectedSubTypeId));
  }, [categoryProducts, selectedSubTypeId]);

  // Top brands in priority order for the selected Category + Sub-Type
  const availableBrands = useMemo(() => {
    const ordered = getOrderedBrandsForCategory(activeCategory.id);
    const withCounts = ordered.map((brand) => {
      const models = subTypeProducts.filter((p) => p._brand === brand.id);
      return { ...brand, count: models.length, models };
    });
    const matched = withCounts.filter((b) => b.count > 0);
    return matched.length > 0 ? matched : withCounts;
  }, [subTypeProducts, activeCategory.id]);

  // Models for the currently selected Brand inside the selected Sub-Type (sorted by top-brand priority)
  const visibleModels = useMemo(() => {
    const base = !selectedBrandId || selectedBrandId === 'all'
      ? subTypeProducts
      : subTypeProducts.filter((p) => p._brand === selectedBrandId);
    const brandOrder = getOrderedBrandsForCategory(activeCategory.id).map((b) => b.id);
    return [...base].sort((a, b) => {
      const ia = brandOrder.indexOf(a._brand);
      const ib = brandOrder.indexOf(b._brand);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
  }, [subTypeProducts, selectedBrandId, activeCategory.id]);

  const activeBrandObj = useMemo(
    () => HARDWARE_BRANDS.find((b) => b.id === selectedBrandId) || null,
    [selectedBrandId]
  );

  const handleSelectCategory = (catId) => {
    setSelectedCategoryId(catId);
    setSelectedSubTypeId(null);
    setSelectedBrandId(null);
    requestAnimationFrame(() => {
      const el = document.getElementById('hardware-explorer');
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 96;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    });
  };

  const handleSelectSubType = (subType) => {
    setActiveSubTypeModal(subType);
  };

  const handleSelectBrand = (brandId) => {
    setSelectedBrandId(brandId);
  };

  const openCategoryEnquiry = (subTypeLabel = '', brandName = '', product = null) => {
    const parts = [activeCategory.label, subTypeLabel, brandName, product?.title].filter(Boolean);
    openDemoModal({
      mode: 'hardware',
      categoryId: activeCategory.id,
      brandId: product?._brand || (selectedBrandId && selectedBrandId !== 'all' ? selectedBrandId : availableBrands[0]?.id || 'honeywell'),
      product: product?.title || subTypeLabel || activeCategory.label,
      solution: parts.join(' — '),
      category: activeCategory.label,
      notes: product
        ? `Requesting quotation & deployment details for ${product.title} (${brandName || product.oem}) under ${activeCategory.label}${subTypeLabel ? ` > ${subTypeLabel}` : ''}.`
        : `Requesting hardware recommendation & quotation for ${parts.join(' > ')}.`
    });
  };

  return (
    <div id="hardware-explorer" style={{ position: 'relative', marginTop: '0.5rem' }}>
      <style>{`
        .hw-exp-layout {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 280px;
          gap: 1.75rem;
          align-items: start;
        }
        .hw-subtypes-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1.35rem;
        }
        .hw-brands-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
          gap: 1.15rem;
        }
        .hw-models-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.35rem;
        }
        .hw-subtype-card {
          background: #063a58;
          border-radius: 16px;
          padding: 12px 12px 22px 12px;
          display: flex;
          flex-direction: column;
          cursor: pointer;
          transition: background-color 0.25s ease, transform 0.22s ease, box-shadow 0.25s ease;
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 8px 24px rgba(6, 58, 88, 0.14);
        }
        .hw-subtype-card:hover {
          background: #0071ba;
          transform: translateY(-4px);
          box-shadow: 0 16px 34px rgba(0, 113, 186, 0.26);
        }
        .hw-subtype-arrow {
          width: 42px;
          height: 42px;
          border-radius: 999px;
          border: 1.5px solid rgba(255, 255, 255, 0.72);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          transition: background-color 0.2s ease, transform 0.2s ease;
        }
        .hw-subtype-card:hover .hw-subtype-arrow {
          background: rgba(255, 255, 255, 0.18);
          transform: translateX(4px);
        }
        .hw-sidebar-item {
          width: 100%;
          text-align: left;
          padding: 1rem 1.15rem;
          border-radius: 10px;
          background: #ffffff;
          border: 1.5px solid #e2e8f0;
          color: #063a58;
          font-size: 0.92rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 2px 8px rgba(15, 23, 42, 0.03);
        }
        .hw-sidebar-item:hover {
          border-color: #0071ba;
          color: #0071ba;
          background: #f0f9ff;
        }
        .hw-sidebar-item.active {
          background: #063a58;
          border-color: #063a58;
          color: #ffffff;
          box-shadow: 0 6px 18px rgba(6, 58, 88, 0.22);
        }
        .hw-oem-chip {
          padding: 6px 12px;
          border-radius: 999px;
          border: 1.5px solid #cbd5e1;
          background: #ffffff;
          color: #0f172a;
          font-size: 0.78rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.16s ease;
          text-align: left;
        }
        .hw-oem-chip:hover {
          border-color: #0071ba;
          background: #eff6ff;
          color: #0071ba;
          transform: translateY(-1px);
        }
        .hw-modal-card {
          width: 100%;
          max-width: 920px;
          border-radius: 22px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          box-shadow: 0 24px 60px rgba(15, 23, 42, 0.24);
          padding: 1.85rem;
          position: relative;
          max-height: 92vh;
          overflow-y: auto;
        }
        .hw-modal-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
          gap: 1.85rem;
          align-items: center;
        }
        .hw-modal-media {
          width: 100%;
          height: 380px;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        @media (max-width: 1080px) {
          .hw-exp-layout {
            grid-template-columns: 1fr;
            gap: 1.15rem;
          }
          .hw-sidebar-desktop {
            order: -1;
            display: flex !important;
            flex-direction: row !important;
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
            gap: 0.5rem !important;
            padding: 0.25rem 0 0.45rem 0;
            position: static !important;
          }
          .hw-sidebar-desktop::-webkit-scrollbar {
            display: none;
          }
          .hw-sidebar-item {
            width: auto !important;
            flex: 0 0 auto;
            white-space: nowrap;
            padding: 0.62rem 1rem !important;
            font-size: 0.84rem !important;
            border-radius: 999px !important;
          }
          .hw-subtypes-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 1.05rem;
          }
        }
        @media (max-width: 768px) {
          .hw-modal-card {
            padding: 1.2rem;
            border-radius: 18px;
            max-height: 90vh;
          }
          .hw-modal-grid {
            grid-template-columns: 1fr;
            gap: 1.15rem;
          }
          .hw-modal-media {
            height: 240px;
          }
        }
        @media (max-width: 640px) {
          .hw-subtypes-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
          }
          .hw-subtype-card {
            padding: 10px 10px 18px 10px;
            border-radius: 14px;
          }
          .hw-oem-chip {
            font-size: 0.74rem;
            padding: 5px 10px;
          }
        }
      `}</style>

      <div className="hw-exp-layout">
        {/* =================================================================
            LEFT MAIN WORKSPACE (Sub-Types -> Brands -> Brand Models)
           ================================================================= */}
        <div>
          {/* BREADCRUMB & STEP BAR */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            padding: '0.85rem 1.15rem',
            borderRadius: '14px',
            background: '#ffffff',
            border: '1.5px solid #e2e8f0',
            marginBottom: '1.35rem',
            boxShadow: '0 2px 12px rgba(15, 23, 42, 0.04)'
          }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.4rem', fontSize: '0.84rem', fontWeight: 700 }}>
              <button
                type="button"
                onClick={() => handleSelectCategory('all')}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  color: isAllCategoriesView ? '#0f172a' : '#0071ba',
                  fontWeight: 800,
                  fontSize: '0.86rem'
                }}
              >
                All Hardware
              </button>

              {!isAllCategoriesView && (
                <>
                  <ChevronRight size={14} color="#94a3b8" />
                  <button
                    type="button"
                    onClick={() => { setSelectedSubTypeId(null); setSelectedBrandId(null); }}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      cursor: 'pointer',
                      color: selectedSubTypeId ? '#0071ba' : '#0f172a',
                      fontWeight: 800,
                      fontSize: '0.86rem'
                    }}
                  >
                    {activeCategory.label}
                  </button>
                </>
              )}

              {selectedSubTypeId && (
                <>
                  <ChevronRight size={14} color="#94a3b8" />
                  <span style={{ color: '#0f172a', fontWeight: 800, fontSize: '0.86rem' }}>
                    {activeSubType ? activeSubType.label : 'All Types'}
                  </span>
                </>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {(!isAllCategoriesView || selectedSubTypeId) && (
                <button
                  type="button"
                  onClick={() => {
                    if (selectedSubTypeId) {
                      setSelectedSubTypeId(null);
                      setSelectedBrandId(null);
                    } else {
                      handleSelectCategory('all');
                    }
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    padding: '0.42rem 0.85rem',
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    background: '#f8fafc',
                    color: '#0f172a',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  <ArrowLeft size={14} />
                  <span>Back</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => openCategoryEnquiry(activeSubType?.label || '', activeBrandObj?.name || '')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.45rem 0.95rem',
                  borderRadius: '8px',
                  border: 'none',
                  background: '#0071ba',
                  color: '#ffffff',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  cursor: 'pointer'
                }}
              >
                <MessageSquare size={13} />
                <span>Enquiry Form</span>
              </button>
            </div>
          </div>

          {/* ===============================================================
              STEP 0: ALL HARDWARE CATEGORIES OVERVIEW (Scanners, Printers, Mobile Computers, Tablets, RFID, etc.)
             =============================================================== */}
          {isAllCategoriesView && (
            <div>
              <div style={{ marginBottom: '1.25rem' }}>
                <h2 style={{ fontSize: 'clamp(1.35rem, 2.4vw, 1.8rem)', fontWeight: 900, color: '#0f172a', margin: '0 0 0.35rem 0', letterSpacing: '-0.02em' }}>
                  All Hardware Categories
                </h2>
                <p style={{ fontSize: '0.92rem', color: '#475569', margin: 0, lineHeight: 1.55 }}>
                  Explore our complete range of enterprise AIDC, barcode scanners, mobile computers, tablets, industrial printers, RFID, vision, kiosks, and accessories. Click any category to browse its types.
                </p>
              </div>

              <div className="hw-subtypes-grid">
                {HARDWARE_CATEGORIES.map((cat) => {
                  const hero = cat.subTypes[0] || {};
                  const heroImage = cat.categoryImage || hero.previewImage;
                  const heroVideo = !heroImage ? hero.previewVideo : null;
                  return (
                    <div
                      key={cat.id}
                      className="hw-subtype-card"
                      onClick={() => handleSelectCategory(cat.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleSelectCategory(cat.id); }}
                    >
                      <div style={{
                        width: '100%',
                        height: '265px',
                        borderRadius: '12px',
                        background: heroVideo ? '#0f172a' : '#ffffff',
                        overflow: 'hidden',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '1.15rem',
                        position: 'relative'
                      }}>
                        {heroImage ? (
                          <img
                            src={heroImage}
                            alt={cat.label}
                            loading="lazy"
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'contain',
                              padding: '6px',
                              boxSizing: 'border-box'
                            }}
                          />
                        ) : (
                          <video
                            src={heroVideo}
                            autoPlay
                            loop
                            muted
                            playsInline
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                              transform: 'scale(1.16)'
                            }}
                          />
                        )}
                      </div>

                      <div style={{ padding: '0 8px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                        <h3 style={{
                          fontSize: '1.18rem',
                          fontWeight: 800,
                          color: '#ffffff',
                          margin: '0 0 0.4rem 0',
                          lineHeight: 1.25
                        }}>
                          {cat.label}
                        </h3>
                        <p style={{
                          fontSize: '0.80rem',
                          color: 'rgba(255, 255, 255, 0.84)',
                          margin: 0,
                          lineHeight: 1.5
                        }}>
                          {cat.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ===============================================================
              STEP 1: SUB-TYPES GRID (Markss-style Visual Cards)
             =============================================================== */}
          {!isAllCategoriesView && !selectedSubTypeId && (
            <div>
              <div style={{ marginBottom: '1.25rem' }}>
                <h2 style={{ fontSize: 'clamp(1.35rem, 2.4vw, 1.8rem)', fontWeight: 900, color: '#0f172a', margin: '0 0 0.35rem 0', letterSpacing: '-0.02em' }}>
                  {activeCategory.label}
                </h2>
                <p style={{ fontSize: '0.92rem', color: '#475569', margin: '0 0 0.5rem 0', lineHeight: 1.55 }}>
                  {activeCategory.description} Click any type below to view details and send an enquiry.
                </p>
                {activeCategory.seoBody && (
                  <p style={{ fontSize: '0.88rem', color: '#334155', margin: 0, lineHeight: 1.6, background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '0.75rem 1rem' }}>
                    {activeCategory.seoBody}
                  </p>
                )}
              </div>

              <div className="hw-subtypes-grid">
                {activeCategory.subTypes.map((subType) => (
                    <div
                      key={subType.id}
                      className="hw-subtype-card"
                      onClick={() => handleSelectSubType(subType)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleSelectSubType(subType); }}
                    >
                      {/* Top White Visual Box (Large Product Showcase) */}
                      <div style={{
                        width: '100%',
                        height: '265px',
                        borderRadius: '12px',
                        background: subType.previewVideo ? '#0f172a' : '#ffffff',
                        overflow: 'hidden',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '1.15rem',
                        position: 'relative'
                      }}>
                        {subType.previewImage ? (
                          <img
                            src={subType.previewImage}
                            alt={subType.label}
                            loading="lazy"
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'contain',
                              padding: '6px',
                              boxSizing: 'border-box'
                            }}
                          />
                        ) : (
                          <video
                            src={subType.previewVideo}
                            autoPlay
                            loop
                            muted
                            playsInline
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                              transform: 'scale(1.16)'
                            }}
                          />
                        )}
                      </div>

                      {/* Bottom Title & Arrow */}
                      <div style={{ padding: '0 8px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                        <h3 style={{
                          fontSize: '1.18rem',
                          fontWeight: 800,
                          color: '#ffffff',
                          margin: '0 0 0.4rem 0',
                          lineHeight: 1.25
                        }}>
                          {subType.label}
                        </h3>
                        <p style={{
                          fontSize: '0.80rem',
                          color: 'rgba(255, 255, 255, 0.84)',
                          margin: 0,
                          lineHeight: 1.5
                        }}>
                          {subType.tagline}
                        </p>
                      </div>
                    </div>
                ))}
              </div>
            </div>
          )}

          {/* ===============================================================
              STEP 2: BRAND SELECTION FOR SELECTED SUB-TYPE
             =============================================================== */}
          {selectedSubTypeId && !selectedBrandId && (
            <div>
              <div style={{ marginBottom: '1.35rem' }}>
                <span style={{
                  display: 'inline-block',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.07em',
                  color: '#0071ba',
                  background: '#eff6ff',
                  border: '1px solid #bfdbfe',
                  padding: '3px 10px',
                  borderRadius: '999px',
                  marginBottom: '0.5rem'
                }}>
                  Step 2 · Choose Brand
                </span>
                <h2 style={{ fontSize: 'clamp(1.35rem, 2.4vw, 1.8rem)', fontWeight: 900, color: '#0f172a', margin: '0 0 0.35rem 0' }}>
                  Select a Brand for {activeSubType ? activeSubType.label : activeCategory.label}
                </h2>
                <p style={{ fontSize: '0.92rem', color: '#475569', margin: 0 }}>
                  Click any authorized brand below to explore all models in this category, or view all brands together.
                </p>
              </div>

              <div className="hw-brands-grid">
                {availableBrands.map((brand, bIdx) => (
                  <button
                    key={brand.id}
                    type="button"
                    onClick={() => handleSelectBrand(brand.id)}
                    style={{
                      textAlign: 'left',
                      padding: '1.25rem',
                      borderRadius: '16px',
                      background: '#ffffff',
                      border: bIdx === 0 ? '2px solid #0071ba' : '1.5px solid #e2e8f0',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.75rem',
                      boxShadow: bIdx === 0 ? '0 8px 24px rgba(0, 113, 186, 0.14)' : '0 4px 16px rgba(15, 23, 42, 0.04)',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = '#0071ba';
                      e.currentTarget.style.boxShadow = '0 14px 30px rgba(0, 113, 186, 0.14)';
                      e.currentTarget.style.transform = 'translateY(-3px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = bIdx === 0 ? '#0071ba' : '#e2e8f0';
                      e.currentTarget.style.boxShadow = bIdx === 0 ? '0 8px 24px rgba(0, 113, 186, 0.14)' : '0 4px 16px rgba(15, 23, 42, 0.04)';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        fontSize: '1.12rem',
                        fontWeight: 900,
                        color: '#0f172a'
                      }}>
                        <span style={{
                          fontSize: '0.7rem',
                          fontWeight: 800,
                          color: '#ffffff',
                          background: bIdx === 0 ? '#0071ba' : '#063a58',
                          padding: '2px 7px',
                          borderRadius: '6px'
                        }}>
                          #{bIdx + 1}
                        </span>
                        {brand.name}
                      </span>
                      <span style={{
                        fontSize: '0.74rem',
                        fontWeight: 800,
                        color: '#0071ba',
                        background: '#eff6ff',
                        border: '1px solid #bfdbfe',
                        padding: '3px 9px',
                        borderRadius: '999px'
                      }}>
                        {brand.count} {brand.count === 1 ? 'Model' : 'Models'}
                      </span>
                    </div>

                    <p style={{ fontSize: '0.82rem', color: '#475569', margin: 0, lineHeight: 1.45 }}>
                      {brand.tagline}
                    </p>

                    {/* List all model names of this brand for this subcategory */}
                    {brand.models.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                        {brand.models.map((m) => (
                          <span
                            key={m.id}
                            style={{
                              fontSize: '0.72rem',
                              fontWeight: 700,
                              color: '#063a58',
                              background: '#f1f5f9',
                              border: '1px solid #cbd5e1',
                              padding: '3px 8px',
                              borderRadius: '6px'
                            }}
                          >
                            {m.title}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Larger model preview thumbnails */}
                    <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap', marginTop: '0.25rem' }}>
                      {brand.models.slice(0, 3).map((m) => (
                        <div
                          key={m.id}
                          style={{
                            width: '78px',
                            height: '78px',
                            borderRadius: '10px',
                            background: m.imageUrl ? '#f8fafc' : '#0f172a',
                            border: '1px solid #e2e8f0',
                            overflow: 'hidden',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                        >
                          {m.imageUrl ? (
                            <img src={m.imageUrl} alt={m.title} style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '3px' }} />
                          ) : (
                            <video src={m.videoUrl} muted playsInline style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          )}
                        </div>
                      ))}
                    </div>

                    <div style={{
                      marginTop: 'auto',
                      paddingTop: '0.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      color: '#0071ba',
                      fontWeight: 800,
                      fontSize: '0.84rem'
                    }}>
                      <span>View {brand.name} Models</span>
                      <ArrowRight size={15} />
                    </div>
                  </button>
                ))}

                {/* View All Brands Together Card */}
                {availableBrands.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleSelectBrand('all')}
                    style={{
                      textAlign: 'left',
                      padding: '1.25rem',
                      borderRadius: '16px',
                      background: 'linear-gradient(135deg, #063a58 0%, #0071ba 100%)',
                      border: '1.5px solid #0071ba',
                      color: '#ffffff',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '0.75rem',
                      boxShadow: '0 8px 24px rgba(0, 113, 186, 0.22)'
                    }}
                  >
                    <div>
                      <span style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', opacity: 0.85 }}>
                        Compare All
                      </span>
                      <h3 style={{ fontSize: '1.18rem', fontWeight: 900, margin: '0.35rem 0', color: '#ffffff' }}>
                        All Brands ({subTypeProducts.length} Models)
                      </h3>
                      <p style={{ fontSize: '0.82rem', margin: 0, color: 'rgba(255, 255, 255, 0.86)', lineHeight: 1.45 }}>
                        Browse and compare every model across all partner brands for {activeSubType?.label || activeCategory.label}.
                      </p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontWeight: 800, fontSize: '0.86rem' }}>
                      <span>Show All Models</span>
                      <ArrowRight size={16} />
                    </div>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* ===============================================================
              STEP 3: MODELS GRID FOR SELECTED BRAND + SUB-TYPE
             =============================================================== */}
          {selectedSubTypeId && selectedBrandId && (
            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '1.15rem' }}>
                <div>
                  <h2 style={{ fontSize: 'clamp(1.3rem, 2.2vw, 1.7rem)', fontWeight: 900, color: '#0f172a', margin: '0 0 0.25rem 0' }}>
                    {activeBrandObj ? activeBrandObj.name : 'All Brands'} — {activeSubType ? activeSubType.label : activeCategory.label}
                  </h2>
                  <p style={{ fontSize: '0.86rem', color: '#475569', margin: 0 }}>
                    Showing {visibleModels.length} {visibleModels.length === 1 ? 'model' : 'models'}. Click <strong>Enquiry Now</strong> on any model for an instant quotation.
                  </p>
                </div>

                {/* Clean Brand Switcher Pills (Top Brand selected by default — no "All Brands") */}
                {availableBrands.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                    {availableBrands.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setSelectedBrandId(b.id)}
                        style={{
                          padding: '0.42rem 0.95rem',
                          borderRadius: '999px',
                          fontSize: '0.80rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          border: selectedBrandId === b.id ? '1.5px solid #0071ba' : '1px solid #cbd5e1',
                          background: selectedBrandId === b.id ? '#0071ba' : '#ffffff',
                          color: selectedBrandId === b.id ? '#ffffff' : '#0f172a'
                        }}
                      >
                        {b.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {visibleModels.length === 0 ? (
                <div style={{
                  padding: '2.25rem 1.75rem',
                  borderRadius: '18px',
                  background: '#ffffff',
                  border: '1.5px solid #e2e8f0',
                  textAlign: 'center',
                  boxShadow: '0 4px 18px rgba(0, 50, 100, 0.05)'
                }}>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 900, color: '#0f172a', margin: '0 0 0.5rem 0' }}>
                    {activeBrandObj ? activeBrandObj.name : 'Authorized OEM'} — {activeSubType ? activeSubType.label : activeCategory.label}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: '#475569', maxWidth: '520px', margin: '0 auto 1.25rem auto', lineHeight: 1.6 }}>
                    We supply genuine {activeBrandObj?.name || 'OEM'} {activeSubType?.label || activeCategory.label} tailored to your facility requirements. Request our latest datasheet, model list, and enterprise quotation.
                  </p>
                  <button
                    type="button"
                    onClick={() => openCategoryEnquiry(activeSubType?.label || '', activeBrandObj?.name || '')}
                    style={{
                      padding: '0.75rem 1.5rem',
                      borderRadius: '10px',
                      background: '#0071ba',
                      color: '#ffffff',
                      border: 'none',
                      fontSize: '0.9rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem'
                    }}
                  >
                    <span>Request {activeBrandObj?.name || ''} Quotation</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              ) : (
              <div className="hw-models-grid">
                {visibleModels.map((product) => (
                  <div
                    key={product.id}
                    style={{
                      borderRadius: '18px',
                      display: 'flex',
                      flexDirection: 'column',
                      background: '#ffffff',
                      border: '1.5px solid #e2e8f0',
                      padding: '1.2rem',
                      boxShadow: '0 4px 18px rgba(0, 50, 100, 0.05)',
                      transition: 'border-color 0.2s ease, box-shadow 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = '#0071ba';
                      e.currentTarget.style.boxShadow = '0 14px 32px rgba(0, 113, 186, 0.12)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = '#e2e8f0';
                      e.currentTarget.style.boxShadow = '0 4px 18px rgba(0, 50, 100, 0.05)';
                    }}
                  >
                    {/* Badge */}
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.8rem' }}>
                      <span style={{
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        color: '#047857',
                        background: '#ecfdf5',
                        border: '1px solid #a7f3d0',
                        padding: '3px 9px',
                        borderRadius: '999px'
                      }}>
                        {product.badgeText}
                      </span>
                    </div>

                    {/* Media Box (Large 360° Video or Clean Studio Image) */}
                    <div
                      onClick={() => setActiveModalProduct(product)}
                      style={{
                        width: '100%',
                        height: '280px',
                        borderRadius: '12px',
                        background: product.videoUrl
                          ? 'linear-gradient(180deg, #1e293b 0%, #111827 100%)'
                          : 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)',
                        border: '1px solid #e2e8f0',
                        overflow: 'hidden',
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        marginBottom: '0.95rem'
                      }}
                    >
                      <div style={{
                        position: 'absolute',
                        top: '8px',
                        right: '8px',
                        zIndex: 5,
                        background: 'rgba(255, 255, 255, 0.94)',
                        border: '1px solid #e2e8f0',
                        padding: '5px',
                        borderRadius: '7px',
                        color: '#0f172a',
                        display: 'flex'
                      }}>
                        <Maximize2 size={12} />
                      </div>

                      {product.videoUrl ? (
                        <video
                          src={product.videoUrl}
                          poster={product.imageUrl || undefined}
                          autoPlay
                          loop
                          muted
                          playsInline
                          style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.16)' }}
                        />
                      ) : (
                        <img
                          src={product.imageUrl}
                          alt={product.title}
                          loading="lazy"
                          style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '6px', boxSizing: 'border-box' }}
                        />
                      )}
                    </div>

                    <h3 style={{ fontSize: '1.12rem', fontWeight: 900, color: '#0f172a', margin: '0 0 0.35rem 0', lineHeight: 1.25 }}>
                      {product.title}
                    </h3>
                    <p style={{ fontSize: '0.82rem', color: '#475569', lineHeight: 1.5, margin: '0 0 0.85rem 0', flex: 1 }}>
                      {product.subtitle}
                    </p>

                    {/* Specs Box */}
                    {product.specs?.length > 0 && (
                      <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '0.55rem',
                        padding: '0.75rem',
                        borderRadius: '10px',
                        background: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        marginBottom: '1rem'
                      }}>
                        {product.specs.slice(0, 4).map((spec, idx) => (
                          <div key={idx}>
                            <div style={{ fontSize: '0.65rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase' }}>
                              {spec.label}
                            </div>
                            <div style={{ fontSize: '0.86rem', fontWeight: 900, color: '#0f172a', display: 'flex', alignItems: 'baseline', gap: '2px' }}>
                              <span>{spec.prefix || ''}</span>
                              <NumberTicker value={spec.val} decimalPlaces={typeof spec.val === 'number' && spec.val % 1 !== 0 ? 1 : 0} />
                              <span style={{ fontSize: '0.72rem', color: '#0071ba', fontWeight: 700 }}>{spec.suffix}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div style={{ display: 'flex', gap: '0.6rem', marginTop: 'auto' }}>
                      <button
                        type="button"
                        onClick={() => openCategoryEnquiry(activeSubType?.label || '', activeBrandObj?.name || product.oem, product)}
                        style={{
                          flex: 1,
                          padding: '0.62rem 0.9rem',
                          borderRadius: '10px',
                          background: '#0071ba',
                          color: '#ffffff',
                          border: 'none',
                          fontSize: '0.82rem',
                          fontWeight: 800,
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '0.35rem'
                        }}
                      >
                        <span>Enquiry Now</span>
                        <ArrowRight size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveModalProduct(product)}
                        style={{
                          flex: 1,
                          padding: '0.62rem 0.9rem',
                          borderRadius: '10px',
                          background: '#ffffff',
                          color: '#0f172a',
                          border: '1.5px solid #cbd5e1',
                          fontSize: '0.82rem',
                          fontWeight: 800,
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '0.35rem'
                        }}
                      >
                        <span>View More</span>
                        <Maximize2 size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              )}
            </div>
          )}
        </div>

        {/* =================================================================
            RIGHT STICKY CATEGORY SIDEBAR (Markss-style Stacked Cards)
           ================================================================= */}
        <aside
          className="hw-sidebar-desktop"
          style={{
            position: 'sticky',
            top: '90px',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.65rem'
          }}
        >
          <button
            type="button"
            className={`hw-sidebar-item ${isAllCategoriesView ? 'active' : ''}`}
            onClick={() => handleSelectCategory('all')}
          >
            <span>All Hardware</span>
            <ArrowRight size={16} style={{ flexShrink: 0, opacity: isAllCategoriesView ? 1 : 0.7 }} />
          </button>
          {HARDWARE_CATEGORIES.map((cat) => {
            const isActive = !isAllCategoriesView && cat.id === activeCategory.id;
            return (
              <button
                key={cat.id}
                type="button"
                className={`hw-sidebar-item ${isActive ? 'active' : ''}`}
                onClick={() => handleSelectCategory(cat.id)}
              >
                <span>{cat.label}</span>
                <ArrowRight size={16} style={{ flexShrink: 0, opacity: isActive ? 1 : 0.7 }} />
              </button>
            );
          })}
        </aside>
      </div>

      {/* ===================================================================
          SUBCATEGORY DETAIL MODAL (Image + Details + Enquiry Now)
         =================================================================== */}
      <AnimatePresence>
        {activeSubTypeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveSubTypeModal(null)}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(15, 23, 42, 0.58)',
              backdropFilter: 'blur(10px)',
              zIndex: 99999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.25rem'
            }}
          >
            <motion.div
              className="hw-modal-card"
              initial={{ scale: 0.96, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Close details"
                onClick={() => setActiveSubTypeModal(null)}
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: '#f1f5f9',
                  border: '1px solid #e2e8f0',
                  color: '#0f172a',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <X size={18} />
              </button>

              <div className="hw-modal-grid">
                {/* Left: Big Product Image / Video */}
                <div
                  className="hw-modal-media"
                  style={{
                    background: activeSubTypeModal.previewVideo
                      ? 'linear-gradient(180deg, #1e293b 0%, #0f172a 100%)'
                      : '#ffffff'
                  }}
                >
                  {activeSubTypeModal.previewImage ? (
                    <img
                      src={activeSubTypeModal.previewImage}
                      alt={activeSubTypeModal.label}
                      style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '14px', boxSizing: 'border-box' }}
                    />
                  ) : (
                    <video
                      src={activeSubTypeModal.previewVideo}
                      autoPlay
                      loop
                      muted
                      playsInline
                      style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.14)' }}
                    />
                  )}
                </div>

                {/* Right: Details + Enquiry Now Button */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  <span style={{
                    alignSelf: 'flex-start',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    color: '#0071ba',
                    background: '#eff6ff',
                    border: '1px solid #bfdbfe',
                    padding: '4px 11px',
                    borderRadius: '999px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em'
                  }}>
                    {activeCategory.label}
                  </span>

                  <h3 style={{ fontSize: '1.65rem', fontWeight: 900, color: '#0f172a', margin: 0, lineHeight: 1.2 }}>
                    {activeSubTypeModal.label}
                  </h3>

                  <p style={{ fontSize: '0.95rem', color: '#0f172a', fontWeight: 600, lineHeight: 1.6, margin: 0 }}>
                    {activeSubTypeModal.tagline}
                  </p>

                  {activeSubTypeModal.seoBody && (
                    <p style={{ fontSize: '0.88rem', color: '#475569', lineHeight: 1.65, margin: 0 }}>
                      {activeSubTypeModal.seoBody}
                    </p>
                  )}

                  {(() => {
                    const orderedOems = getOrderedBrandsForCategory(activeCategory.id);
                    const catTopModels = TOP_OEM_ENQUIRY_MODELS.filter((m) => m.category === activeCategory.id);
                    const grouped = orderedOems
                      .map((b) => ({
                        brand: b,
                        models: catTopModels.filter((m) => m.brand === b.id)
                      }))
                      .filter((g) => g.models.length > 0);
                    if (!grouped.length) return null;
                    return (
                      <div style={{
                        borderRadius: '12px',
                        background: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        padding: '0.9rem 1rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.55rem'
                      }}>
                        <div style={{ fontSize: '0.73rem', fontWeight: 800, color: '#0071ba', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                          Top-Selling OEMs &amp; Flagship Models
                        </div>
                        {grouped.map(({ brand, models }) => (
                          <div key={brand.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#063a58' }}>
                              {brand.name}
                            </span>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                              {models.map((m) => (
                                <button
                                  key={m.id}
                                  type="button"
                                  className="hw-oem-chip"
                                  onClick={() => {
                                    const chosen = activeSubTypeModal;
                                    setActiveSubTypeModal(null);
                                    openCategoryEnquiry(chosen.label, brand.name, { ...m, _brand: brand.id });
                                  }}
                                >
                                  {m.title}
                                </button>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    );
                  })()}

                  <button
                    type="button"
                    onClick={() => {
                      const chosen = activeSubTypeModal;
                      setActiveSubTypeModal(null);
                      openCategoryEnquiry(chosen.label, '');
                    }}
                    style={{
                      width: '100%',
                      padding: '0.85rem 1.35rem',
                      borderRadius: '12px',
                      background: 'linear-gradient(135deg, #063a58 0%, #0071ba 100%)',
                      color: '#ffffff',
                      border: 'none',
                      fontSize: '0.96rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      boxShadow: '0 8px 20px rgba(0, 113, 186, 0.25)',
                      marginTop: '0.25rem'
                    }}
                  >
                    <span>Enquiry Now</span>
                    <ArrowRight size={17} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===================================================================
          FULLSCREEN PRODUCT INSPECTION MODAL
         =================================================================== */}
      <AnimatePresence>
        {activeModalProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModalProduct(null)}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(15, 23, 42, 0.58)',
              backdropFilter: 'blur(10px)',
              zIndex: 99999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.25rem'
            }}
          >
            <motion.div
              initial={{ scale: 0.96, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: '900px',
                borderRadius: '22px',
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                boxShadow: '0 24px 60px rgba(15, 23, 42, 0.24)',
                padding: '1.75rem',
                position: 'relative',
                maxHeight: '92vh',
                overflowY: 'auto'
              }}
            >
              <button
                type="button"
                onClick={() => setActiveModalProduct(null)}
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: '#f1f5f9',
                  border: '1px solid #e2e8f0',
                  color: '#0f172a',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <X size={18} />
              </button>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1.75rem', alignItems: 'center' }}>
                <div>
                  <div style={{
                    width: '100%',
                    height: '400px',
                    borderRadius: '14px',
                    background: activeModalProduct.videoUrl
                      ? 'linear-gradient(180deg, #1e293b 0%, #0f172a 100%)'
                      : 'linear-gradient(180deg, #ffffff 0%, #f1f5f9 100%)',
                    border: '1px solid #cbd5e1',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden'
                  }}>
                    {activeModalProduct.videoUrl ? (
                      <video
                        src={activeModalProduct.videoUrl}
                        poster={activeModalProduct.imageUrl || undefined}
                        autoPlay
                        loop
                        muted
                        playsInline
                        style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.14)' }}
                      />
                    ) : (
                      <img
                        src={(activeModalProduct.gallery && activeModalProduct.gallery[modalImageIdx]) || activeModalProduct.imageUrl}
                        alt={activeModalProduct.title}
                        style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '8px', boxSizing: 'border-box' }}
                      />
                    )}
                  </div>

                  {!activeModalProduct.videoUrl && activeModalProduct.gallery?.length > 1 && (
                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                      {activeModalProduct.gallery.map((imgSrc, idx) => (
                        <button
                          key={imgSrc}
                          type="button"
                          onClick={() => setModalImageIdx(idx)}
                          style={{
                            width: '56px',
                            height: '56px',
                            padding: '4px',
                            borderRadius: '8px',
                            background: '#ffffff',
                            border: modalImageIdx === idx ? '2px solid #0071ba' : '1px solid #cbd5e1',
                            cursor: 'pointer'
                          }}
                        >
                          <img src={imgSrc} alt={`View ${idx + 1}`} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#0071ba', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '0.4rem' }}>
                    {activeModalProduct.oem} • {activeCategory.label}
                  </div>
                  <h3 style={{ fontSize: '1.55rem', fontWeight: 900, color: '#0f172a', margin: '0 0 0.5rem 0', lineHeight: 1.2 }}>
                    {activeModalProduct.title}
                  </h3>
                  <p style={{ color: '#475569', fontSize: '0.9rem', lineHeight: 1.6, margin: '0 0 1.15rem 0' }}>
                    {activeModalProduct.subtitle}
                  </p>

                  {activeModalProduct.blueprint && (
                    <div style={{
                      borderRadius: '12px',
                      background: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      padding: '0.95rem',
                      marginBottom: '1.15rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.5rem',
                      fontSize: '0.82rem'
                    }}>
                      {[
                        { label: 'Controller', value: activeModalProduct.blueprint.controller },
                        { label: 'Connectivity', value: activeModalProduct.blueprint.connectivity },
                        { label: 'Protocols', value: activeModalProduct.blueprint.protocols },
                        { label: 'ROI Impact', value: activeModalProduct.blueprint.roiMetric, roi: true }
                      ].map((row) => (
                        <div key={row.label} style={{ display: 'grid', gridTemplateColumns: '96px 1fr', gap: '0.55rem' }}>
                          <span style={{ color: row.roi ? '#047857' : '#0071ba', fontWeight: 800, fontSize: '0.74rem', textTransform: 'uppercase' }}>
                            {row.label}
                          </span>
                          <span style={{ color: row.roi ? '#047857' : '#0f172a', fontWeight: 600 }}>
                            {row.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      const prod = activeModalProduct;
                      setActiveModalProduct(null);
                      openCategoryEnquiry(activeSubType?.label || '', activeBrandObj?.name || prod.oem, prod);
                    }}
                    style={{
                      width: '100%',
                      padding: '0.78rem 1.25rem',
                      borderRadius: '10px',
                      background: '#0071ba',
                      color: '#ffffff',
                      border: 'none',
                      fontSize: '0.92rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem'
                    }}
                  >
                    <span>Enquiry Now</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default HardwareExplorer;
