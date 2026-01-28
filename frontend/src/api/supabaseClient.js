import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'http://localhost:8500'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiYW5vbiIsImlzcyI6InN1cGFiYXNlIiwiaWF0IjoxNzY5NDkwMDAwLCJleHAiOjE5MjcyNTY0MDB9.TI65gOacfyMEVfmhG1rK2uBIEzi1nT-u7JPGXnYZ_hY'

export const supabase = createClient(
    supabaseUrl,
    supabaseKey
)
