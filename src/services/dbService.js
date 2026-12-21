export const CRM_API_URL = 'https://perfectflow360.atplgroup.org/api/marketing/public/enquiry';

/**
 * Submit public website enquiry directly to PerfectFlow360 CRM (triggers CRM lead & notifications)
 */
export const submitWebsiteEnquiry = async (formData) => {
  const response = await fetch(CRM_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      fullName: formData.fullName,
      company: formData.company,
      email: formData.email || '',
      phoneNumber: formData.phoneNumber,
      ourProducts: formData.ourProducts || 'Hardware',
      hardwareProduct: formData.product || '',
      cityLocation: formData.cityLocation || '',
      message: formData.message || ''
    })
  });

  const result = await response.json().catch(() => ({}));
  if (!response.ok || !result.success) {
    throw new Error(result.message || 'Failed to submit enquiry');
  }
  return result;
};

/**
 * Save new lead via backend API (keeps database credentials off the client)
 */
export const saveLeadToDatabase = async (leadData) => {
  try {
    const res = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(leadData)
    });
    if (res.ok) {
      const data = await res.json();
      if (data?.success) {
        return {
          success: true,
          id: data.id,
          crmConfigured: Boolean(data.crmConfigured),
          crmSynced: Boolean(data.crmSynced)
        };
      }
    }
    return { success: false };
  } catch (err) {
    return { success: false, error: err?.message };
  }
};

/**
 * Save contact inquiry via backend API
 */
export const saveInquiryToDatabase = async (inquiryData) => {
  try {
    const res = await fetch('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(inquiryData)
    });
    if (res.ok) {
      const data = await res.json();
      if (data?.success) return { success: true, id: data.id };
    }
    return { success: false };
  } catch (err) {
    return { success: false, error: err?.message };
  }
};

/**
 * Subscribe email to newsletter via backend API
 */
export const subscribeNewsletter = async (email) => {
  try {
    const res = await fetch('/api/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: String(email || '').trim().toLowerCase() })
    });
    if (res.ok) {
      const data = await res.json();
      if (data?.success) return { success: true };
    }
    return { success: false };
  } catch (err) {
    return { success: false, error: err?.message };
  }
};
