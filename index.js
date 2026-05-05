import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://jnhtzayyuppyrcjtjkbj.supabase.co'
const supabaseKey = 'sb_publishable_lDYS-GGSZ7pJNDhpmqsASw_-wUCo59B'
const supabase = createClient(supabaseUrl, supabaseKey)

async function obtenerestudiantes() {
    const { data, error } = await supabase
        .from('estudiantes')
        .select('*')

    if (error) {
        console.log('Error:', error)
    } else {
        console.log('Datos:', data)
    }
}

obtenerestudiantes()