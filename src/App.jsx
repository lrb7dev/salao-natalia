import { useEffect } from 'react'
import { supabase } from './lib/supabase'

function App() {
  useEffect(() => {
    supabase.from('agendamentos').select('*').limit(1).then(({ error }) => {
      if (error) console.error('ERRO:', error)
      else console.log('✅ Supabase conectado!')
    })
  }, [])
  return <h1 style={{ padding: 24 }}>Salão da Natália</h1>
}
export default App