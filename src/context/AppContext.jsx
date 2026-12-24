import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_LEADS, INITIAL_PRODUCTS, INITIAL_TICKETS, INITIAL_AUDIT_LOGS, INITIAL_PROJECTS } from '../data/initialAdminData';
import { FACTORY_STATIONS } from '../data/stationsData';
import { saveLeadToDatabase } from '../services/dbService';
import { INITIAL_SEO_DATA } from '../data/initialSEOData';
import { applyPageSEO } from '../utils/seoManager';

const AppContext = createContext();

const normalizeView = (target) => {
  if (!target) return 'home';
  const clean = target.replace(/^\/+|\/+$/g, '').toLowerCase();

  if (['login', 'signin', 'auth', 'portal'].includes(clean)) return 'login';
  if (clean === 'admin' || clean.startsWith('admin') || clean === 'cms' || clean === 'control') return 'admin';
  if (['demos', 'simulator', '3d-demos', 'digital-twin', 'live-demos', 'twin-demos', '3d-simulator'].includes(clean)) return 'demos';
  if (['factory-3d', 'factory-tour', 'factory', 'twin', 'tour', '3d', 'robot-tour', 'digitaltwin'].includes(clean)) return 'demos';
  if (clean.startsWith('software/')) return 'software-detail';
  if (['software', 'wms', 'trace', 'vision', 'mdm', 'pms', 'apps', 'products', 'product'].includes(clean)) return 'software';
  if (['hardware', 'rfid', 'labeler', 'printers', 'scanners', 'devices', 'aidc', 'hardware-3d-deck', 'hardware-deck', '3d-hardware', 'hardware-3d', 'deck', '3d-deck', 'tarot-deck'].includes(clean)) return 'hardware';
  if (['partners', 'partner', 'alliances', 'oem', 'certifications'].includes(clean)) return 'partners';
  if (['why-atpl', 'whyatpl', 'why', 'why-us', 'differentiation'].includes(clean)) return 'about';
  if (clean === 'insights') return 'insights';
  if (clean.startsWith('insights/')) return 'insight-detail';
  if (clean === 'blog') return 'blog';
  if (clean.startsWith('blog/')) return 'blog-detail';
  if (['resources', 'resource', 'downloads', 'docs', 'whitepapers', 'datasheets'].includes(clean)) return 'demos';
  if (['services', 'service', 'amc', 'support', 'maintenance', 'sla'].includes(clean)) return 'services';
  if (['customers', 'clients', 'case-studies', 'customer'].includes(clean)) return 'customers';
  if (['about', 'about-us', 'company', 'history'].includes(clean)) return 'about';
  if (['contact', 'contact-us', 'help', 'helpdesk', 'inquiry'].includes(clean)) return 'contact';
  if (['privacy', 'privacy-policy'].includes(clean)) return 'privacy';
  if (['terms', 'terms-and-conditions', 'terms-of-service'].includes(clean)) return 'terms';
  return 'home';
};

const parseRouteFromURL = (initialPath = null) => {
  if (typeof initialPath === 'string') {
    const target = initialPath.replace(/^\/+|\/+$/g, '');
    const parts = target.split('/').filter(Boolean);
    if (parts[0] === 'software') {
      const slug = parts[1] || null;
      return slug ? { view: 'software-detail', slug } : { view: 'software', slug: null };
    }
    if (parts[0] === 'insights') {
      const slug = parts[1] || null;
      return slug ? { view: 'insight-detail', slug } : { view: 'insights', slug: null };
    }
    if (parts[0] === 'blog') {
      const slug = parts[1] || null;
      return slug ? { view: 'blog-detail', slug } : { view: 'blog', slug: null };
    }
    return { view: normalizeView(target), slug: null };
  }
  if (typeof window === 'undefined') return { view: 'home', slug: null };
  try {
    const rawPath = (window.location.pathname || '').replace(/^\/+|\/+$/g, '');
    const rawHash = (window.location.hash || '').replace(/^#\/?/, '').replace(/\/+$/, '');

    // Check pathname first, then hash
    const target = rawPath || rawHash;
    const parts = target.split('/').filter(Boolean);

    // Redirect deleted /solutions route cleanly to Home (/)
    if (parts[0]?.toLowerCase() === 'solutions' || parts[0]?.toLowerCase() === 'solution') {
      try {
        window.history.replaceState({ view: 'home', atplInternal: true }, '', '/');
      } catch (e) {}
      return { view: 'home', slug: null };
    }

    // Direct /blog and /blog/:slug route
    if (parts[0] === 'blog') {
      const slug = parts[1] || null;
      return slug ? { view: 'blog-detail', slug } : { view: 'blog', slug: null };
    }

    // Direct /software/:slug route
    if (parts[0] === 'software') {
      const slug = parts[1] || null;
      return slug ? { view: 'software-detail', slug } : { view: 'software', slug: null };
    }

    // Direct /insights route
    if (parts[0] === 'software') {
      const slug = parts[1] || null;
      return slug ? { view: 'software-detail', slug } : { view: 'software', slug: null };
    }
    if (parts[0] === 'insights') {
      const slug = parts[1] || null;
      return slug ? { view: 'insight-detail', slug } : { view: 'insights', slug: null };
    }
    if (parts[0] === 'blog') {
      const slug = parts[1] || null;
      return slug ? { view: 'blog-detail', slug } : { view: 'blog', slug: null };
    }

    return { view: normalizeView(target), slug: null };
  } catch (e) {
    return { view: 'home', slug: null };
  }
};

export const AppProvider = ({ children, initialPath = null }) => {
  const initialRoute = parseRouteFromURL(initialPath);
  // Navigation View State initialized from URL
  const [currentView, setCurrentViewState] = useState(initialRoute.view);
  const [currentInsightSlug, setCurrentInsightSlug] = useState(
    (initialRoute.view === 'insight-detail' || initialRoute.view === 'blog-detail') ? initialRoute.slug : null
  );
  const [currentSoftwareSlug, setCurrentSoftwareSlug] = useState(initialRoute.view === 'software-detail' ? initialRoute.slug : null);
  const [adminTab, setAdminTab] = useState('dashboard');
  const [selectedStationId, setSelectedStationId] = useState('station-warehouse');
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoModalPrefill, setDemoModalPrefill] = useState(null);

  // Co-Pilot Modal State
  const [coPilotOpen, setCoPilotOpen] = useState(false);
  const openCoPilot = () => setCoPilotOpen(true);
  const closeCoPilot = () => setCoPilotOpen(false);

  // Project Modal State
  const [adminProjectModalOpen, setAdminProjectModalOpen] = useState(false);

  // Authentication State
  const [authSession, setAuthSession] = useState(() => {
    try {
      const saved = localStorage.getItem('atpl_auth_session');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.name?.toLowerCase().includes('rajesh') || parsed?.email?.toLowerCase().includes('rajesh')) {
          localStorage.removeItem('atpl_auth_session');
          return null;
        }
        return parsed;
      }
      return null;
    } catch {
      return null;
    }
  });

  // Verify cached admin session token against server so stale tokens force fresh login
  useEffect(() => {
    if (!authSession?.token) return;
    let active = true;
    fetch('/api/admin/verify', {
      headers: { Authorization: `Bearer ${authSession.token}` }
    })
      .then((r) => {
        if (!active) return;
        if (r.status === 401 || r.status === 403 || r.status === 503) {
          setAuthSession(null);
          localStorage.removeItem('atpl_auth_session');
        }
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  const loginAdmin = (userSession, remember = true, targetTab = 'dashboard', openProjectModal = false) => {
    setAuthSession(userSession);
    if (remember) {
      localStorage.setItem('atpl_auth_session', JSON.stringify(userSession));
    }
    setAdminTab(targetTab);
    if (openProjectModal) {
      setAdminProjectModalOpen(true);
    }
    setCurrentView('admin');
  };

  const openAddProjectModal = () => {
    setAdminTab('projects');
    setAdminProjectModalOpen(true);
    setCurrentView('admin');
  };

  const logoutAdmin = () => {
    setAuthSession(null);
    localStorage.removeItem('atpl_auth_session');
    setCurrentView('login');
  };

  const setCurrentView = (view, updateHistory = true) => {
    if (view === 'insights') {
      setCurrentInsightSlug(null);
    setCurrentSoftwareSlug(null);
      setCurrentViewState('insights');
      if (updateHistory && typeof window !== 'undefined') {
        try {
          window.history.pushState({ view: 'insights' }, '', '/insights');
        } catch (e) {}
      }
      return;
    }

    if (view === 'insight-detail') {
      setCurrentViewState('insight-detail');
      return;
    }

    if (view === 'blog') {
      setCurrentInsightSlug(null);
      setCurrentSoftwareSlug(null);
      setCurrentViewState('blog');
      if (updateHistory && typeof window !== 'undefined') {
        try {
          window.history.pushState({ view: 'blog', atplInternal: true }, '', '/blog');
        } catch (e) {}
      }
      return;
    }

    if (view === 'blog-detail') {
      setCurrentViewState('blog-detail');
      return;
    }

    const safeView = normalizeView(view);
    setCurrentViewState(safeView);
    setCurrentInsightSlug(null);
    setCurrentSoftwareSlug(null);

    if (updateHistory && typeof window !== 'undefined') {
      try {
        const path = safeView === 'home' ? '/' : `/${safeView}`;
        if (window.location.pathname !== path) {
          window.history.pushState({ view: safeView, atplInternal: true }, '', path);
        }
      } catch (e) {
        // Fallback for isolated webviews
      }
    }
  };

  const navigateToSoftware = (slug) => {
    setCurrentSoftwareSlug(slug);
    setCurrentInsightSlug(null);
    setCurrentViewState('software-detail');
    if (typeof window !== 'undefined') {
      try {
        const targetPath = `/software/${slug}`;
        if (window.location.pathname !== targetPath) {
          window.history.pushState({ view: 'software-detail', slug, atplInternal: true }, '', targetPath);
        }
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      } catch (e) {}
    }
  };

  const navigateToInsight = (slug) => {
    setCurrentInsightSlug(slug);
    setCurrentViewState('insight-detail');
    if (typeof window !== 'undefined') {
      try {
        const targetPath = `/insights/${slug}`;
        if (window.location.pathname !== targetPath) {
          window.history.pushState({ view: 'insight-detail', slug, atplInternal: true }, '', targetPath);
        }
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      } catch (e) {}
    }
  };

  const navigateToInsights = () => {
    setCurrentView('insights');
  };

  const navigateToBlog = (slug) => {
    if (!slug) {
      setCurrentView('blog');
      return;
    }
    setCurrentInsightSlug(slug);
    setCurrentSoftwareSlug(null);
    setCurrentViewState('blog-detail');
    if (typeof window !== 'undefined') {
      try {
        const targetPath = `/blog/${slug}`;
        if (window.location.pathname !== targetPath) {
          window.history.pushState({ view: 'blog-detail', slug, atplInternal: true }, '', targetPath);
        }
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      } catch (e) {}
    }
  };

  // Seed Home (/) history fallback on direct deep-link arrival & handle browser Back/Forward cleanly
  useEffect(() => {
    if (typeof window !== 'undefined' && initialRoute.view !== 'home' && !window.history.state?.atplInternal) {
      try {
        const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
        window.history.replaceState({ view: 'home', atplHomeGuard: true }, '', '/');
        window.history.pushState({ view: initialRoute.view, slug: initialRoute.slug, atplInternal: true }, '', currentUrl);
      } catch (e) {}
    }

    const handleUrlChange = () => {
      const parsed = parseRouteFromURL();
      setCurrentViewState(parsed.view);
      setCurrentInsightSlug(parsed.view === 'insight-detail' ? parsed.slug : null);
      setCurrentSoftwareSlug(parsed.view === 'software-detail' ? parsed.slug : null);
    };

    window.addEventListener('popstate', handleUrlChange);
    window.addEventListener('hashchange', handleUrlChange);
    return () => {
      window.removeEventListener('popstate', handleUrlChange);
      window.removeEventListener('hashchange', handleUrlChange);
    };
  }, []);

  // Persistent CRM Leads
  const [leads, setLeads] = useState(() => {
    try {
      const saved = localStorage.getItem('atpl_admin_leads');
      return saved ? JSON.parse(saved) : INITIAL_LEADS;
    } catch {
      return INITIAL_LEADS;
    }
  });

  // Persistent Products
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem('atpl_admin_products');
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  // Persistent Projects & Case Studies
  const [projects, setProjects] = useState(() => {
    try {
      const saved = localStorage.getItem('atpl_admin_projects');
      return saved ? JSON.parse(saved) : INITIAL_PROJECTS;
    } catch {
      return INITIAL_PROJECTS;
    }
  });

  // Persistent Service Tickets
  const [tickets, setTickets] = useState(() => {
    try {
      const saved = localStorage.getItem('atpl_admin_tickets');
      return saved ? JSON.parse(saved) : INITIAL_TICKETS;
    } catch {
      return INITIAL_TICKETS;
    }
  });

  // Audit Logs
  const [auditLogs, setAuditLogs] = useState(() => {
    try {
      const saved = localStorage.getItem('atpl_audit_logs');
      return saved ? JSON.parse(saved) : INITIAL_AUDIT_LOGS;
    } catch {
      return INITIAL_AUDIT_LOGS;
    }
  });

  // Factory Telemetry State
  const [stationsState, setStationsState] = useState(FACTORY_STATIONS);
  const [simulationActive, setSimulationActive] = useState(true);
  const [conveyorSpeed, setConveyorSpeed] = useState(1.0);
  const [activeFaultStation, setActiveFaultStation] = useState(null);

  // Site CMS Settings
  const [siteSettings, setSiteSettings] = useState(() => {
    let savedSettings = {};
    try {
      const saved = localStorage.getItem('atpl_site_settings');
      if (saved) {
        savedSettings = JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Failed reading atpl_site_settings from localStorage', e);
    }

    const savedKey = localStorage.getItem('atpl_grok_api_key') || savedSettings?.grokApiKey || '';
    const savedModel = localStorage.getItem('atpl_grok_model') || savedSettings?.grokModel || 'openai/gpt-oss-120b';
    const savedEndpoint = localStorage.getItem('atpl_grok_api_endpoint') || savedSettings?.grokApiEndpoint || 'https://api.groq.com/openai/v1/chat/completions';

    return {
      companyName: 'Archery Technocrats Private Limited (ATPL Group)',
      tagline: 'Target Perfection • Industry 4.0 Digital Transformation',
      phone: '+91 63808 59963',
      email: 'info@atplgroup.com',
      salesEmail: 'sales@atplgroup.com',
      supportEmail: 'support@atplgroup.com',
      bannerActive: true,
      bannerText: '🚀 Explore our live 3D Virtual Factory Tour & Digital Twin in your browser!',
      bannerLink: 'factory-3d',
      erpSyncEnabled: true,
      mqttBroker: 'mqtt://telemetry.atplgroup.internal:1883',
      latencyMs: 14,
      ...savedSettings,
      grokApiKey: savedKey,
      grokModel: savedModel,
      grokApiEndpoint: savedEndpoint
    };
  });

  // Persistent SEO & Keywords Metadata
  const [seoData, setSeoData] = useState(() => {
    try {
      const saved = localStorage.getItem('atpl_seo_data');
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          global: { ...INITIAL_SEO_DATA.global, ...(parsed.global || {}) },
          pages: {
            ...INITIAL_SEO_DATA.pages,
            ...(parsed.pages || {})
          }
        };
      }
      return INITIAL_SEO_DATA;
    } catch (e) {
      console.warn('Failed reading atpl_seo_data from localStorage', e);
      return INITIAL_SEO_DATA;
    }
  });

  // Toast Notifications
  const [toasts, setToasts] = useState([]);

  // Save Site Settings to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('atpl_site_settings', JSON.stringify(siteSettings));
      if (siteSettings?.grokApiKey) {
        localStorage.setItem('atpl_grok_api_key', siteSettings.grokApiKey);
      }
      if (siteSettings?.grokModel) {
        localStorage.setItem('atpl_grok_model', siteSettings.grokModel);
      }
      if (siteSettings?.grokApiEndpoint) {
        localStorage.setItem('atpl_grok_api_endpoint', siteSettings.grokApiEndpoint);
      }
    } catch (e) {
      console.warn('Failed saving atpl_site_settings', e);
    }
  }, [siteSettings]);

  // Save SEO Data to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('atpl_seo_data', JSON.stringify(seoData));
    } catch (e) {
      console.warn('Failed saving atpl_seo_data', e);
    }
  }, [seoData]);

  // Hydrate SEO overrides from Express/PostgreSQL API only when backend API is available
  useEffect(() => {
    const hasApi =
      typeof window !== 'undefined' &&
      (import.meta.env.VITE_ENABLE_CMS_API === 'true' ||
        /^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname) ||
        Boolean(authSession?.token));
    if (!hasApi) return undefined;
    let active = true;
    fetch('/api/seo')
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (!active || !res?.seo?.pages) return;
        setSeoData((prev) => ({
          global: { ...INITIAL_SEO_DATA.global, ...(prev.global || {}), ...(res.seo.global || {}) },
          pages: { ...INITIAL_SEO_DATA.pages, ...(prev.pages || {}), ...res.seo.pages }
        }));
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  // Dynamic Head SEO Tag Injection
  useEffect(() => {
    applyPageSEO(currentView, seoData);
  }, [currentView, seoData]);

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem('atpl_admin_leads', JSON.stringify(leads));
  }, [leads]);

  useEffect(() => {
    localStorage.setItem('atpl_admin_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('atpl_admin_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('atpl_admin_tickets', JSON.stringify(tickets));
  }, [tickets]);

  useEffect(() => {
    localStorage.setItem('atpl_audit_logs', JSON.stringify(auditLogs));
  }, [auditLogs]);

  // Telemetry real-time micro-fluctuations
  useEffect(() => {
    if (!simulationActive) return;

    const interval = setInterval(() => {
      setStationsState(prev => prev.map(st => {
        const tempBase = 21 + Math.sin(Date.now() * 0.001 + st.id.length) * 1.5;
        const oeeBase = 98 + Math.cos(Date.now() * 0.001) * 1.2;
        const isFaulted = activeFaultStation === st.id;

        return {
          ...st,
          stats: {
            ...st.stats,
            oee: isFaulted ? '74.2% (WARN)' : `${oeeBase.toFixed(1)}%`
          },
          telemetry: {
            ...st.telemetry,
            temperature: `${(tempBase + (isFaulted ? 12 : 0)).toFixed(1)}°C`,
            status: isFaulted ? 'DEGRADED / FAULT' : 'OPERATIONAL'
          }
        };
      }));
    }, 2500);

    return () => clearInterval(interval);
  }, [simulationActive, activeFaultStation]);

  const addToast = (title, message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4500);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Lead actions
  const addLead = (leadData, options = {}) => {
    const newId = `LEAD-${1000 + leads.length + 1}`;
    const newLead = {
      id: newId,
      date: new Date().toISOString(),
      status: 'New',
      priority: leadData.priority || 'Medium',
      source: leadData.source || 'Website Enquiry',
      assignedTo: 'Unassigned',
      ...leadData
    };
    setLeads(prev => [newLead, ...prev]);

    // Synchronize lead to backend CRM / PostgreSQL API unless already dispatched by caller
    if (!options.skipRemoteSync) {
      saveLeadToDatabase(newLead).catch((err) => {
        console.warn('CRM lead sync deferred:', err);
      });
    }

    // Log event
    const log = {
      id: `LOG-${Date.now()}`,
      time: 'Just now',
      user: newLead.name,
      action: `New enquiry received from ${newLead.name} (${newLead.email || newLead.phone || 'Direct'})`,
      type: 'inquiry'
    };
    setAuditLogs(prev => [log, ...prev.slice(0, 25)]);

    if (!options.silentToast) {
      addToast('Enquiry Submitted', `Thank you, ${newLead.name}. We will contact you shortly.`, 'success');
    }
    return newLead;
  };

  const updateLead = (id, updates) => {
    setLeads(prev => prev.map(l => l.id === id ? { ...l, ...updates } : l));
    addToast('Lead Updated', `Lead ${id} has been modified successfully.`, 'info');
  };

  const deleteLead = (id) => {
    setLeads(prev => prev.filter(l => l.id !== id));
    addToast('Lead Removed', `Lead ${id} was deleted from database.`, 'warning');
  };

  // Product actions
  const addProduct = (prod) => {
    const newId = `PROD-${prod.category === 'software' ? 'SW' : 'HW'}-${products.length + 1}`;
    const newProduct = {
      id: newId,
      deployments: 1,
      rating: '5.0/5',
      status: 'Active',
      ...prod
    };
    setProducts(prev => [newProduct, ...prev]);
    addToast('Product Published', `${newProduct.name} added to enterprise catalog!`, 'success');
  };

  const updateProduct = (id, updates) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
    addToast('Product Updated', `Catalog entry updated.`, 'info');
  };

  const deleteProduct = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    addToast('Product Deleted', `Item removed from catalog.`, 'warning');
  };

  // Project / Case Study actions
  const addProject = (proj) => {
    const newId = `PROJ-${700 + projects.length + 1}`;
    const newProject = {
      id: newId,
      status: 'Published',
      featured: true,
      ...proj
    };
    setProjects(prev => [newProject, ...prev]);
    addToast('Project Published', `Case study "${newProject.title}" published live!`, 'success');
  };

  const updateProject = (id, updates) => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
    addToast('Project Updated', `Case study updated.`, 'info');
  };

  const deleteProject = (id) => {
    setProjects(prev => prev.filter(p => p.id !== id));
    addToast('Project Removed', `Case study removed.`, 'warning');
  };

  // Service ticket actions
  const addTicket = (ticket) => {
    const newId = `TICK-${800 + tickets.length + 1}`;
    const newTicket = {
      id: newId,
      created: new Date().toISOString(),
      status: 'New',
      slaTime: '4h 00m remaining',
      ...ticket
    };
    setTickets(prev => [newTicket, ...prev]);
    addToast('Service Ticket Logged', `Ticket ${newId} created for ${newTicket.client}.`, 'info');
  };

  const updateTicket = (id, updates) => {
    setTickets(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
    addToast('Ticket Updated', `Ticket ${id} status updated.`, 'info');
  };

  // SEO Management Handlers
  const saveSEOToServer = async (overrideSeoData = null) => {
    const payload = overrideSeoData || seoData;
    if (!authSession?.token) return false;
    try {
      const res = await fetch('/api/seo', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authSession.token}`
        },
        body: JSON.stringify({ seo: payload })
      });
      return res.ok;
    } catch {
      return false;
    }
  };

  const updatePageSEO = (pageId, updatedFields) => {
    setSeoData(prev => {
      const next = {
        ...prev,
        pages: {
          ...prev.pages,
          [pageId]: {
            ...(prev.pages[pageId] || { id: pageId, name: pageId, route: `/${pageId}`, keywords: [], robots: 'index, follow' }),
            ...updatedFields
          }
        }
      };
      return next;
    });
  };

  const addPageSEO = ({ id, name, route, title, description, keywords = [], robots = 'index, follow' }) => {
    const cleanId = String(id || '').trim().toLowerCase().replace(/[^a-z0-9-_]/g, '-').replace(/^-+|-+$/g, '');
    if (!cleanId) return null;
    const normalizedRoute = route ? (route.startsWith('/') ? route : `/${route}`) : `/${cleanId}`;
    const entry = {
      id: cleanId,
      name: (name || cleanId).trim(),
      route: normalizedRoute,
      title: (title || `${name || cleanId} | ATPL Group`).trim(),
      description: (description || '').trim(),
      keywords: Array.isArray(keywords) ? keywords : [],
      canonical: `https://atplgroup.com${normalizedRoute === '/' ? '' : normalizedRoute}`,
      ogTitle: (title || `${name || cleanId} | ATPL Group`).trim(),
      ogDescription: (description || '').trim(),
      ogImage: 'https://atplgroup.com/og-image.png',
      robots
    };
    setSeoData(prev => ({
      ...prev,
      pages: {
        ...prev.pages,
        [cleanId]: entry
      }
    }));
    return cleanId;
  };

  const updateGlobalSEO = (updatedGlobalFields) => {
    setSeoData(prev => ({
      ...prev,
      global: {
        ...prev.global,
        ...updatedGlobalFields
      }
    }));
  };

  const resetPageSEO = (pageId) => {
    if (INITIAL_SEO_DATA.pages[pageId]) {
      setSeoData(prev => ({
        ...prev,
        pages: {
          ...prev.pages,
          [pageId]: { ...INITIAL_SEO_DATA.pages[pageId] }
        }
      }));
    }
  };

  const resetAllSEO = () => {
    setSeoData(INITIAL_SEO_DATA);
  };

  // Reset to initial demo data
  const resetDemoData = () => {
    setLeads(INITIAL_LEADS);
    setProducts(INITIAL_PRODUCTS);
    setProjects(INITIAL_PROJECTS);
    setTickets(INITIAL_TICKETS);
    setAuditLogs(INITIAL_AUDIT_LOGS);
    setSeoData(INITIAL_SEO_DATA);
    localStorage.removeItem('atpl_admin_leads');
    localStorage.removeItem('atpl_admin_products');
    localStorage.removeItem('atpl_admin_projects');
    localStorage.removeItem('atpl_admin_tickets');
    localStorage.removeItem('atpl_audit_logs');
    localStorage.removeItem('atpl_seo_data');
    addToast('Demo Data Reset', 'All records and SEO metadata restored to factory defaults.', 'info');
  };

  const triggerFault = (stationId) => {
    if (activeFaultStation === stationId) {
      setActiveFaultStation(null);
      addToast('Fault Cleared', `Station ${stationId} restored to OPERATIONAL.`, 'success');
    } else {
      setActiveFaultStation(stationId);
      addToast('Fault Injected (Simulation)', `Warning signal active on ${stationId}!`, 'warning');
    }
  };

  const openDemoModal = (prefill = null) => {
    setDemoModalPrefill(prefill);
    setDemoModalOpen(true);
  };

  const closeDemoModal = () => {
    setDemoModalOpen(false);
    setDemoModalPrefill(null);
  };

  return (
    <AppContext.Provider
      value={{
        currentView,
        setCurrentView,
        adminTab,
        setAdminTab,
        selectedStationId,
        setSelectedStationId,
        leads,
        addLead,
        updateLead,
        deleteLead,
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        projects,
        addProject,
        updateProject,
        deleteProject,
        tickets,
        addTicket,
        updateTicket,
        auditLogs,
        stationsState,
        simulationActive,
        setSimulationActive,
        conveyorSpeed,
        setConveyorSpeed,
        activeFaultStation,
        triggerFault,
        siteSettings,
        setSiteSettings,
        seoData,
        updatePageSEO,
        addPageSEO,
        updateGlobalSEO,
        saveSEOToServer,
        resetPageSEO,
        resetAllSEO,
        resetDemoData,
        authSession,
        loginAdmin,
        logoutAdmin,
        toasts,
        addToast,
        removeToast,
        demoModalOpen,
        openDemoModal,
        closeDemoModal,
        demoModalPrefill,
        coPilotOpen,
        setCoPilotOpen,
        openCoPilot,
        closeCoPilot,
        adminProjectModalOpen,
        setAdminProjectModalOpen,
        openAddProjectModal,
        currentInsightSlug,
        setCurrentInsightSlug,
        navigateToInsight,
        navigateToInsights,
        navigateToBlog,
        currentSoftwareSlug,
        setCurrentSoftwareSlug,
        navigateToSoftware
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
