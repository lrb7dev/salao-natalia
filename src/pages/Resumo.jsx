import { useState, useEffect } from 'react';
import { DollarSign, CalendarDays, TrendingUp } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function Resumo() {
  const [totalDia, setTotalDia] = useState(0);
  const [totalSemana, setTotalSemana] = useState(0);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const buscarFinanceiro = async () => {
      setCarregando(true);
      const hoje = new Date();
      
      // Início do dia
      const inicioDia = new Date(hoje);
      inicioDia.setHours(0, 0, 0, 0);
      
      // Início da semana (domingo)
      const inicioSemana = new Date(hoje);
      inicioSemana.setDate(hoje.getDate() - hoje.getDay());
      inicioSemana.setHours(0, 0, 0, 0);

      // Fim da semana (sábado)
      const fimSemana = new Date(inicioSemana);
      fimSemana.setDate(inicioSemana.getDate() + 6);
      fimSemana.setHours(23, 59, 59, 999);

      // Busca os dados do banco (apenas concluídos)
      const { data, error } = await supabase
        .from('agendamentos')
        .select('valor, data_hora')
        .eq('status', 'concluido')
        .gte('data_hora', inicioSemana.toISOString())
        .lte('data_hora', fimSemana.toISOString());

      if (isMounted) {
        if (!error && data) {
          let somaDia = 0;
          let somaSemana = 0;

          data.forEach(item => {
            const dataItem = new Date(item.data_hora);
            somaSemana += Number(item.valor);
            
            // Se o item for de hoje, soma no dia
            if (dataItem >= inicioDia && dataItem <= hoje) {
              somaDia += Number(item.valor);
            }
          });

          setTotalDia(somaDia);
          setTotalSemana(somaSemana);
        }
        setCarregando(false);
      }
    };

    buscarFinanceiro();

    return () => {
      isMounted = false;
    };
  }, []);

  // Formata os valores para R$ (ex: 150.50 -> R$ 150,50)
  const formatarDinheiro = (valor) => {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Resumo Financeiro</h1>
        <p style={styles.subtitle}>Apenas atendimentos concluídos</p>
      </header>

      <main style={styles.listContainer}>
        {carregando ? (
          <p style={{ textAlign: 'center', color: '#888' }}>Carregando...</p>
        ) : (
          <div style={styles.cardsContainer}>
            
            {/* Card do Dia */}
            <div style={styles.card}>
              <div style={styles.cardHeader}>
                <CalendarDays size={24} color="#e91e63" />
                <span style={styles.cardTitle}>Hoje</span>
              </div>
              <h2 style={styles.valueText}>{formatarDinheiro(totalDia)}</h2>
            </div>

            {/* Card da Semana */}
            <div style={{ ...styles.card, backgroundColor: '#e91e63', color: '#fff' }}>
              <div style={styles.cardHeader}>
                <TrendingUp size={24} color="#fff" />
                <span style={{...styles.cardTitle, color: '#fff'}}>Esta Semana</span>
              </div>
              <h2 style={styles.valueText}>{formatarDinheiro(totalSemana)}</h2>
            </div>

          </div>
        )}
      </main>
    </div>
  );
}

const styles = {
  container: { display: 'flex', flexDirection: 'column', height: '100vh', backgroundColor: '#fafafa', maxWidth: '600px', margin: '0 auto' },
  header: { backgroundColor: '#fff', padding: '24px 16px', borderBottom: '1px solid #eee' },
  title: { fontSize: '24px', fontWeight: 'bold', color: '#333' },
  subtitle: { fontSize: '14px', color: '#888', marginTop: '4px' },
  listContainer: { flex: 1, padding: '16px', overflowY: 'auto' },
  cardsContainer: { display: 'flex', flexDirection: 'column', gap: '16px' },
  card: { 
    backgroundColor: '#fff', 
    borderRadius: '16px', 
    padding: '24px', 
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
  },
  cardHeader: { display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' },
  cardTitle: { fontSize: '16px', fontWeight: '600', color: '#666' },
  valueText: { fontSize: '36px', fontWeight: 'bold' },
};