import { createClient } from '@supabase/supabase-js';

// ✅ Replace these with your actual Supabase project details!
// You can find them in your Supabase Project Settings > API
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://liynulryxxrwaglwaegv.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_ciArqTcaNclG1BnIUP6Aew_5YQ3tC3C';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
