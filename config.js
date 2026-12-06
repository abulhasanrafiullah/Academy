// Add your Supabase project details here after creating the project.
// Never put a service_role key in browser code. Only the public anon/publishable key belongs here.
window.RAFI_CONFIG = {
  SUPABASE_URL: "https://YOUR-PROJECT.supabase.co",
  SUPABASE_ANON_KEY: "YOUR_SUPABASE_ANON_OR_PUBLISHABLE_KEY",
  CONTACT_EMAIL: "abulhasanrafiullah@gmail.com"
};
window.raFiSupabaseReady = () =>
  window.supabase && window.RAFI_CONFIG &&
  !window.RAFI_CONFIG.SUPABASE_URL.includes("YOUR-PROJECT") &&
  !window.RAFI_CONFIG.SUPABASE_ANON_KEY.includes("YOUR_SUPABASE");
