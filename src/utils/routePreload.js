/**
 * Centralized lazy-import map and hover preloader for ATPL routes and modals.
 * Ensures React.lazy() and link hover/focus preloading share identical chunk loaders.
 */
export const ROUTE_LOADERS = {
  software: () => import('../pages/SoftwareView'),
  'software-detail': () => import('../pages/SoftwareDetailView'),
  hardware: () => import('../pages/HardwareView'),
  partners: () => import('../pages/PartnersView'),
  demos: () => import('../pages/DigitalTwinDemosView'),
  resources: () => import('../pages/DigitalTwinDemosView'),
  'factory-3d': () => import('../pages/Factory3DView'),
  services: () => import('../pages/ServicesView'),
  customers: () => import('../pages/CustomersView'),
  about: () => import('../pages/AboutView'),
  contact: () => import('../pages/ContactView'),
  privacy: () => import('../pages/PrivacyView'),
  terms: () => import('../pages/TermsView'),
  insights: () => import('../pages/InsightsListingView'),
  'insight-detail': () => import('../pages/InsightDetailView'),
  blog: () => import('../pages/BlogView'),
  'blog-detail': () => import('../pages/BlogView'),
  login: () => import('../components/admin/AdminLogin'),
  admin: () => import('../components/admin/AdminLayout'),
};

const preloadedViews = new Set();

/**
 * Preloads the JavaScript chunk for a route when the user hovers or focuses a nav link.
 * @param {string} viewId
 */
export function preloadRoute(viewId) {
  if (!viewId || preloadedViews.has(viewId)) return;
  const loader = ROUTE_LOADERS[viewId];
  if (loader) {
    preloadedViews.add(viewId);
    loader().catch(() => {
      preloadedViews.delete(viewId);
    });
  }
}
