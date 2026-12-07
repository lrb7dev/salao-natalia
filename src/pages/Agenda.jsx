import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'; // Ícones

export default function Agenda() {
  // Estado para controlar a data selecionada (inicia com a data de hoje)
  const [dataSelecionada, setDataSelecionada] = useState(new Date());

  // Função para formatar a data para o padrão brasileiro
  const formatarData = (data) => {
    return new Intl.DateTimeFormat('pt-BR', { 
      weekday: 'short', 
      day: '2-digit', 
      month: 'short' 
    }).format(data);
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
        <div style={styles.emptyState}>
          <p>Nenhum agendamento para este dia.</p>
        </div>
      </main>

      {/* Botão Flutuante para Novo Agendamento */}
      <button style={styles.fab}>
        <Plus size={28} color="#fff" />
      </button>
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
  }
};