// Worker Configuration Types for Cloudflare Bindings
// Auto-generated - edit wrangler.json to update these types

declare global {
  interface Env {
    // D1 Databases
    DB: D1Database;
    ORDERS_DB: D1Database;
    
    // R2 Buckets
    MEDIA: R2Bucket;
    
    // Durable Objects
    EMDASH_ROOMS: DurableObjectNamespace;
    
    // Environment Variables
    EMDASH_SITE_URL: string;
    EMDASH_ENABLE_SIGNUP: string;
  }
}

export {};