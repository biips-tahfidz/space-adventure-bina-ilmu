import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://eyjnhadvfjyvwaausclz.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_qMFBTojNGOT8OjjpUPFnIA_OV2fipXg';

export const supabase = (SUPABASE_URL.startsWith('http'))
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

