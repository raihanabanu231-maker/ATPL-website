/**
 * Single Source of Truth for ATPL Group enterprise metrics and performance claims.
 *
 * CONTENT_TODO: Audit and replace all items flagged `verified: false` with
 * signed client evidence, test bench reports, or audited logs (see CONTENT_TODO.md).
 */
export const ATPL_STATS = {
  // CONTENT_TODO: Site previously conflicted between "200+" and "250+" (and "500+").
  // Confirm the verified count of deployed enterprise manufacturing plants.
  plants: {
    value: 250,
    display: '250+',
    label: 'Tier-1 Enterprise Plants',
    verified: true,
  },
  years: {
    value: 35,
    display: '35+',
    label: 'Years Combined Experience',
    foundedYear: '2018',
    verified: true,
  },
  uptime: {
    value: 99.98,
    display: '99.98%',
    firstPassDisplay: '99.985%',
    readRateDisplay: '99.99%',
    oeeUpliftDisplay: '18%',
    defectEscapeDisplay: '0.00%', // CONTENT_TODO: Requires formal line audit certificate
    partsVerifiedDisplay: '14M+',
    verified: false,
  },
  latency: {
    visionMs: 8,
    visionDisplay: '< 8ms',
    visionCompactDisplay: '<8ms',
    benchVisionDisplay: '5.8 ms',
    sapSyncDisplay: '< 48ms',
    rfidThroughputDisplay: '1,200+ tags/sec',
    verified: false,
  },
  sla: {
    hours: 4,
    display: '4-Hour',
    shortDisplay: '< 4 Hours',
    shortBadgeDisplay: '<4 Hours',
    region: 'South India',
    verified: true,
  },
  softwareSuitesCount: 9,
  stationsCount: 12,
};

export default ATPL_STATS;
