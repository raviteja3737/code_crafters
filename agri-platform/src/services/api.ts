import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Check if Supabase credentials are actually configured (not empty or placeholder)
const isPlaceholder = (val: string) => !val || val.startsWith('YOUR_') || val.trim() === '';

export const isDemoMode = isPlaceholder(supabaseUrl) || isPlaceholder(supabaseAnonKey);

let supabase: SupabaseClient;

if (isDemoMode) {
    console.warn(
        '%c🌾 DEMO MODE — No Supabase database connected. Using mock data.',
        'color: #FBBF24; font-size: 14px; font-weight: bold;'
    );
    // Create a dummy client that won't actually connect but won't crash on import.
    // All actual calls are guarded by isDemoMode checks in the consuming code.
    supabase = null as unknown as SupabaseClient;
} else {
    supabase = createClient(supabaseUrl, supabaseAnonKey);
}

export { supabase };
