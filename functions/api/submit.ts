// Cloudflare Pages Function to handle order form submissions
// Writes to the ORDERS_DB D1 database

import type { RequestHandler } from '@cloudflare/workers-types/experimental';

interface OrderData {
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  company?: string;
  package_type: string;
  domain_name?: string;
  domain_provider?: string;
  use_existing_domain: boolean;
  accept_terms: boolean;
  accept_privacy?: boolean;
  message?: string;
}

interface Env {
  ORDERS_DB: D1Database;
}

export const onRequest: RequestHandler<Env> = async (context) => {
  const { request, env } = context;
  
  // Only allow POST requests
  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ success: false, error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json', 'Allow': 'POST' },
    });
  }
  
  try {
    // Parse form data
    const formData = await request.formData();
    
    // Extract and validate fields
    const firstName = formData.get('firstName') as string;
    const lastName = formData.get('lastName') as string;
    const email = formData.get('email') as string;
    const phone = formData.get('phone') as string | undefined;
    const company = formData.get('company') as string | undefined;
    const packageType = formData.get('packageType') as string;
    const domainName = formData.get('domainName') as string | undefined;
    const domainProvider = formData.get('domainProvider') as string | undefined;
    const useExistingDomain = formData.get('useExistingDomain') === 'true';
    const acceptTerms = formData.get('acceptTerms') === 'true';
    const acceptPrivacy = formData.get('acceptPrivacy') === 'true';
    const message = formData.get('message') as string | undefined;
    
    // Validation
    const errors: string[] = [];
    
    if (!firstName || firstName.trim() === '') {
      errors.push('First name is required');
    }
    
    if (!lastName || lastName.trim() === '') {
      errors.push('Last name is required');
    }
    
    if (!email || email.trim() === '') {
      errors.push('Email is required');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.push('Invalid email format');
    }
    
    if (!packageType || packageType.trim() === '') {
      errors.push('Package type is required');
    }
    
    if (!acceptTerms) {
      errors.push('You must accept the terms and conditions');
    }
    
    if (errors.length > 0) {
      return new Response(JSON.stringify({ success: false, errors }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    
    // Sanitize inputs to prevent XSS
    const sanitize = (value: string | undefined): string => {
      if (!value) return '';
      return value.trim().replace(/</g, '&lt;').replace(/>/g, '&gt;');
    };
    
    const orderData: OrderData = {
      first_name: sanitize(firstName),
      last_name: sanitize(lastName),
      email: sanitize(email),
      phone: sanitize(phone),
      company: sanitize(company),
      package_type: sanitize(packageType),
      domain_name: sanitize(domainName),
      domain_provider: sanitize(domainProvider),
      use_existing_domain: useExistingDomain,
      accept_terms: acceptTerms,
      accept_privacy: acceptPrivacy || false,
      message: sanitize(message),
    };
    
    // Calculate pricing based on package type
    // All packages have the same pricing structure
    const setupFee = 35.00;
    const monthlyFeeYear1 = 3.50;
    const monthlyFeeAfterYear1 = 2.25;
    const totalFirstYear = setupFee + (monthlyFeeYear1 * 12);
    
    // Insert into D1 database using prepared statement to prevent SQL injection
    const stmt = env.ORDERS_DB.prepare(`
      INSERT INTO orders (
        first_name, last_name, email, phone, company, 
        package_type, domain_name, domain_provider, use_existing_domain,
        accept_terms, accept_privacy, message,
        setup_fee, monthly_fee_year1, monthly_fee_after_year1, total_first_year, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    
    const result = await stmt.bind(
      orderData.first_name,
      orderData.last_name,
      orderData.email,
      orderData.phone || null,
      orderData.company || null,
      orderData.package_type,
      orderData.domain_name || null,
      orderData.domain_provider || null,
      orderData.use_existing_domain ? 1 : 0,
      orderData.accept_terms ? 1 : 0,
      orderData.accept_privacy ? 1 : 0,
      orderData.message || null,
      setupFee,
      monthlyFeeYear1,
      monthlyFeeAfterYear1,
      totalFirstYear,
      'pending'
    ).run();
    
    // Log the insertion
    console.log(`Order submitted: ${orderData.first_name} ${orderData.last_name} <${orderData.email}>`);
    console.log(`Order ID: ${result.lastInsertRowid}`);
    
    // Return success response
    return new Response(JSON.stringify({
      success: true,
      orderId: result.lastInsertRowid,
      message: 'Order received successfully'
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
    
  } catch (error) {
    console.error('Error processing order:', error);
    
    return new Response(JSON.stringify({
      success: false,
      error: 'An error occurred while processing your order. Please try again later.'
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

export default onRequest;
