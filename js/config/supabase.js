/**
 * Supabase Frontend Configuration
 * Kashinathsa Y. Khatawate Jewellers (KYK Since 1937)
 * 
 * Secure configuration for client-side Supabase integration.
 * In production, values can be provided via window.SUPABASE_CONFIG or replaced during CI/CD.
 */

export const SUPABASE_CONFIG = {
  // Public project URL (e.g. "https://xyzcompany.supabase.co")
  url: (typeof window !== 'undefined' && window.SUPABASE_CONFIG?.url) ? window.SUPABASE_CONFIG.url : "https://rfhtcdlklabbsnmlplrm.supabase.co",

  // Public Publishable Key (safe for browser frontend; protected by RLS)
  // NEVER use the service_role key here!
  anonKey: (typeof window !== 'undefined' && window.SUPABASE_CONFIG?.anonKey) ? window.SUPABASE_CONFIG.anonKey : "sb_publishable_Q8t5ivSFFGMjv9buDfqRTg_y9rfTseH",

  // Deployed Supabase Edge Function URL for server-validated inquiries + Resend email alerts
  edgeFunctionUrl: (typeof window !== 'undefined' && window.SUPABASE_CONFIG?.edgeFunctionUrl) ? window.SUPABASE_CONFIG.edgeFunctionUrl : "https://rfhtcdlklabbsnmlplrm.supabase.co/functions/v1/submit-inquiry",

  // Indicates whether live credentials have been supplied
  isConfigured: function () {
    return (
      this.url &&
      this.anonKey &&
      !this.url.includes("your-project.supabase.co") &&
      !this.anonKey.includes("placeholder")
    );
  }
};

export default SUPABASE_CONFIG;
