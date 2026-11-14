/**
 * Cloudflare Pages Function - Order Form Submission Handler
 * Handles form submissions and stores them in Cloudflare D1 database
 */

export async function onRequestPost(context) {
  const { request, env } = context;
  
  try {
    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Method not allowed' }), {
        status: 405,
        headers: { 'Content-Type': 'application/json', 'Allow': 'POST' }
      });
    }
    
    const formData = await request.formData();
    const requiredFields = ['firstName', 'lastName', 'email', 'packageType', 'acceptTerms'];
    const missingFields = requiredFields.filter(field => {
      const value = formData.get(field);
      return !value || (typeof value === 'string' && value.trim() === '');
    });
    
    if (missingFields.length > 0) {
      return new Response(JSON.stringify({ error: 'Ontbrekende verplichte velden', missing: missingFields }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }
    
    const orderData = {
      first_name: sanitizeString(formData.get('firstName')),
      last_name: sanitizeString(formData.get('lastName')),
      email: sanitizeEmail(formData.get('email')),
      phone: sanitizeString(formData.get('phone') || ''),
      package_type: sanitizeString(formData.get('packageType')),
      domain_name: sanitizeString(formData.get('domainName') || ''),
      custom_domain: formData.get('customDomain') ? sanitizeString(formData.get('customDomain')) : null,
      color_scheme: sanitizeString(formData.get('colorScheme') || 'dark'),
      include_analytics: formData.get('includeAnalytics') === 'true',
      custom_icons: formData.get('customIcons') === 'true',
      message: sanitizeString(formData.get('message') || ''),
      status: 'pending',
      setup_fee: 35.00,
      first_year_monthly: 3.50,
      subsequent_year_monthly: 2.25,
      total_first_year: 79.00
    };
    
    if (!isValidEmail(orderData.email)) {
      return new Response(JSON.stringify({ error: 'Ongeldig e-mailadres' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }
    
    const db = env.DB;
    const insertQuery = `INSERT INTO orders (first_name, last_name, email, phone, package_type, domain_name, custom_domain, color_scheme, include_analytics, custom_icons, message, status, setup_fee, first_year_monthly, subsequent_year_monthly, total_first_year) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    
    const values = [
      orderData.first_name, orderData.last_name, orderData.email, orderData.phone,
      orderData.package_type, orderData.domain_name, orderData.custom_domain,
      orderData.color_scheme, orderData.include_analytics ? 1 : 0, orderData.custom_icons ? 1 : 0,
      orderData.message, orderData.status, orderData.setup_fee, orderData.first_year_monthly,
      orderData.subsequent_year_monthly, orderData.total_first_year
    ];
    
    const result = await db.prepare(insertQuery).bind(...values).run();
    
    if (result.success && result.meta.changes === 1) {
      return new Response(JSON.stringify({ success: true, message: 'Bestelling succesvol ontvangen', orderId: result.meta.last_row_id }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    } else {
      return new Response(JSON.stringify({ error: 'Fout bij opslaan van bestelling' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Interne serverfout', details: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

function sanitizeString(str) { if (!str || typeof str !== 'string') return ''; return str.trim().replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#x27;'}[m]))); }
function sanitizeEmail(email) { if (!email || typeof email !== 'string') return ''; return email.trim().toLowerCase().replace(/[<>]/g, ''); }
function isValidEmail(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }

export async function onRequest(context) {
  const { request } = context;
  if (request.method === 'POST') return onRequestPost(context);
  return new Response(JSON.stringify({ error: 'Method not allowed' }), {
    status: 405,
    headers: { 'Content-Type': 'application/json', 'Allow': 'POST' }
  });
}
