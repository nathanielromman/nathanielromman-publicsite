import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Aquí creamos el cliente de Supabase que usaremos en toda la app
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
