import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Plus, Clock, User } from 'lucide-react';
import { supabase } from '../lib/supabase';
import NovoAgendamentoSheet from '../components/NovoAgendamentoSheet';
import MenuStatus from '../components/MenuStatus';

export default function Agenda() {
  const [dataSelecionada, setDataSelecionada] = useState(new Date());
  const [agendamentos, setAgendamentos] = useState([]);
  const [modalAberto, setModalAberto] = useState(false);
  const [carregando, setCarregando] = useState(true);
  
  // Estado para forçar a atualização da lista quando um novo item for salvo
  const [atualizacao, setAtualizacao] = useState(0);

  const [agendamentoSelecionado, setAgendamentoSelecionado] = useState(null);

  // Busca os agendamentos no Supabase (Corrigido para o ESLint)
  useEffect(() => {
    let isMounted = true; // Evita erros se o componente for desmontado

    const buscarDados = async () => {
      setCarregando(true);
      
      // Define início e fim do dia selecionado
      const inicioDia = new Date(dataSelecionada);
      inicioDia.setHours(0, 0, 0, 0);
      const fimDia = new Date(dataSelecionada);
      fimDia.setHours(23, 59, 59, 999);

      const { data, error } = await supabase
        .from('agendamentos')
        .select('*')
        .gte('data_hora', inicioDia.toISOString())
        .lte('data_hora', fimDia.toISOString())
        .order('data_hora', { ascending: true });

      if (isMounted) {
        if (!error && data) {
          setAgendamentos(data);
        }
        setCarregando(false);
      }
    };

    buscarDados();

    return () => {
      isMounted = false;
    };
  }, [dataSelecionada, atualizacao]); // Adicionado o 'atualizacao' nas dependências

  // Função para formatar a data para o padrão brasileiro
  const formatarData = (data) => {
    return new Intl.DateTimeFormat('pt-BR', { 
      weekday: 'short', 
      day: '2-digit', 
      month: 'short' 
    }).format(data);
  };

  // Função para formatar a hora
  const formatarHora = (dataString) => {
    return new Date(dataString).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  };

  // Função para mudar o dia
  const mudarDia = (dias) => {
    const novaData = new Date(dataSelecionada);
    novaData.setDate(novaData.getDate() + dias);
    setDataSelecionada(novaData);
  };

  return (
    <div style={styles.container}>
      {/* Cabeçalho da Agenda */}
      <header style={styles.header}>
        <h1 style={styles.title}>Agenda</h1>
        
        <div style={styles.dateNavigator}>
          <button onClick={() => mudarDia(-1)} style={styles.iconButton}>
            <ChevronLeft size={24} />
          </button>
          <span style={styles.dateText}>{formatarData(dataSelecionada)}</span>
          <button onClick={() => mudarDia(1)} style={styles.iconButton}>
            <ChevronRight size={24} />
          </button>
        </div>
      </header>

      {/* Lista de Agendamentos */}
      <main style={styles.listContainer}>
        {carregando ? (
          <p style={{ textAlign: 'center', color: '#888', marginTop: '48px' }}>Carregando...</p>
        ) : agendamentos.length === 0 ? (
          <div style={styles.emptyState}>
            <p>Nenhum agendamento para este dia.</p>
          </div>
        ) : (
          agendamentos.map(agendamento => (
            <div key={agendamento.id} style={styles.card} onClick={() => setAgendamentoSelecionado(agendamento)}>
              <div style={styles.cardHeader}>
                <span style={styles.horaBadge}>
                  <Clock size={16} style={{ marginRight: 4 }} /> {formatarHora(agendamento.data_hora)}
                </span>
                <span style={{ 
                  ...styles.statusBadge, 
                  backgroundColor: agendamento.status === 'concluido' ? '#e8f5e9' : '#fff3e0', 
                  color: agendamento.status === 'concluido' ? '#2e7d32' : '#ef6c00' 
                }}>
                  {agendamento.status.toUpperCase()}
                </span>
              </div>
              <h3 style={styles.clienteNome}>
                <User size={16} style={{ marginRight: 6, color: '#888' }} /> {agendamento.cliente_nome}
              </h3>
              <p style={styles.servicoText}>
                {agendamento.servico} - <strong>R$ {Number(agendamento.valor).toFixed(2).replace('.', ',')}</strong>
              </p>
            </div>
          ))
        )}
      </main>

      {/* Botão Flutuante para Novo Agendamento */}
      <button style={styles.fab} onClick={() => setModalAberto(true)}>
        <Plus size={28} color="#fff" />
      </button>

      {/* Modal de Cadastro */}
      <NovoAgendamentoSheet 
        isOpen={modalAberto} 
        onClose={() => setModalAberto(false)} 
        dataSelecionada={dataSelecionada}
        onSalvar={() => setAtualizacao(prev => prev + 1)} 
      />

        {/* Menu de Status */}
        <MenuStatus 
            agendamento={agendamentoSelecionado}
            onClose={() => setAgendamentoSelecionado(null)}
            onStatusAtualizado={() => setAtualizacao(prev => prev + 1)}
        />
    </div>
  );
}

// Estilos (CSS-in-JS) focados em mobile e uso com uma mão
const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    backgroundColor: '#fafafa',
    maxWidth: '600px',
    margin: '0 auto',
    position: 'relative',
  },
  header: {
    backgroundColor: '#e91e63',
    color: '#fff',
    padding: '24px 16px 16px',
    borderBottomLeftRadius: '24px',
    borderBottomRightRadius: '24px',
  },
  title: {
    fontSize: '24px',
    fontWeight: 'bold',
    marginBottom: '16px',
  },
  dateNavigator: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: '12px',
    padding: '8px',
  },
  dateText: {
    fontSize: '16px',
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  iconButton: {
    background: 'transparent',
    border: 'none',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '8px',
    minWidth: '48px',
    minHeight: '48px', // RNF01: botão grande para fácil clique
  },
  listContainer: {
    flex: 1,
    padding: '16px',
    overflowY: 'auto',
  },
  emptyState: {
    textAlign: 'center',
    color: '#888',
    marginTop: '48px',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: '12px',
    padding: '16px',
    marginBottom: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '12px',
  },
  horaBadge: {
    display: 'flex',
    alignItems: 'center',
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#e91e63',
    backgroundColor: '#fce4ec',
    padding: '4px 8px',
    borderRadius: '8px',
  },
  statusBadge: {
    fontSize: '12px',
    fontWeight: 'bold',
    padding: '4px 8px',
    borderRadius: '8px',
  },
  clienteNome: {
    fontSize: '18px',
    fontWeight: '600',
    marginBottom: '4px',
    display: 'flex',
    alignItems: 'center',
  },
  servicoText: {
    fontSize: '14px',
    color: '#666',
  },
  fab: {
    position: 'absolute',
    bottom: '24px',
    right: '24px',
    width: '64px',
    height: '64px',
    borderRadius: '32px',
    backgroundColor: '#e91e63',
    color: 'white',
    border: 'none',
    boxShadow: '0 4px 12px rgba(233, 30, 99, 0.4)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    zIndex: 10,
  }
};