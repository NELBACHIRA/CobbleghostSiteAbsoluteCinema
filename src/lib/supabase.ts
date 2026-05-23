
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://qjlyahhikiwgiwnettvf.supabase.com';
const supabaseKey = 'sb_publishable_mABRanGpVSiuBn6sUNwF9A_JvvQfBme';

export const supabase = createClient(supabaseUrl, supabaseKey);
