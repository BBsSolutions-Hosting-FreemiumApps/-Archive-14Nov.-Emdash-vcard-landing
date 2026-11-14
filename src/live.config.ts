import type { LiveConfig } from "emdash";

// Live updates configuration for EmDash CMS
export default {
  // Enable live updates in development
  enabled: import.meta.env.DEV,
  
  // Collections to watch for changes
  collections: [
    "siteSettings",
    "hero",
    "features",
    "showcase",
    "pricing",
    "testimonials",
    "pages",
  ],
  
  // WebSocket endpoint for live updates
  // This will be automatically configured by EmDash
  endpoint: import.meta.env.EMDASH_LIVE_ENDPOINT || "/_emdash/live",
} satisfies LiveConfig;