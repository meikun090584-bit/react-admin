import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://nlukbyqrrlphsffaegvl.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5sdWtieXFycmxwaHNmZmFlZ3ZsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIxNzcyOTcsImV4cCI6MjA5Nzc1MzI5N30.XLUi14UX5XhUEGJyNaPPGaCtBXqOtE4mV4jgWElFOcA';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);