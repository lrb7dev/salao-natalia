import { CheckCircle, XCircle, AlertCircle, Clock } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function MenuStatus({ agendamento, onClose, onStatusAtualizado }) {
  if (!agendamento) return null;

  const mudarStatus = async (novoStatus) => {
    const { error } = await supabase
      .from('agendamentos')
      .update({ status: novoStatus })
      .eq('id', agendamento.id);

    if (error) {
      alert('Erro ao atualizar status: ' + error.message);
    } else {
      onStatusAtualizado(); // Avisa a tela pai para recarregar
      onClose(); // Fecha o menu
    }
  };

  const opcoes = [
    { id: 'pendente', label: 'Pendente', cor: '#ff9800', icone: <Clock size={20} /> },
    { id: 'confirmado', label: 'Confirmado', cor: '#2196f3', icone: <CheckCircle size={20} /> },
    { id: 'concluido', label: 'Concluído', cor: '#4caf50', icone: <CheckCircle size={20} /> },
    { id: 'falta', label: 'Falta', cor: '#f44336', icone: <AlertCircle size={20} /> },
    { id: 'cancelado', label: 'Cancelado', cor: '#9e9e9e', icone: <XCircle size={20} /> },
  ];

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.sheet} onClick={e => e.stopPropagation()}>
        <h3 style={styles.title}>Atualizar Status</h3>
        <p style={styles.subtitle}>{agendamento.cliente_nome} - {agendamento.servico}</p>

        <div style={styles.grid}>
          {opcoes.map(opcao => (
            <button
              key={opcao.id}
              onClick={() => mudarStatus(opcao.id)}
              style={{
                ...styles.optionButton,
                backgroundColor: agendamento.status === opcao.id ? opcao.cor : '#f5f5f5',
                color: agendamento.status === opcao.id ? '#fff' : '#333',
              }}
            >
              {opcao.icone}
              <span style={{ marginLeft: '8px', fontWeight: '600' }}>{opcao.label}</span>
            </button>
          ))}
        </div>

        <button onClick={onClose} style={styles.closeButton}>
          Cancelar
        </button>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
    zIndex: 1000,
  },
  sheet: {
    backgroundColor: '#fff',
    width: '100%',
    maxWidth: '600px',
    borderTopLeftRadius: '24px',
    borderTopRightRadius: '24px',
    padding: '24px',
    animation: 'slideUp 0.3s ease-out',
  },
  title: { fontSize: '20px', fontWeight: 'bold', marginBottom: '8px' },
  subtitle: { fontSize: '14px', color: '#666', marginBottom: '24px' },
  grid: { display: 'flex', flexDirection: 'column', gap: '12px' },
  optionButton: {
    display: 'flex', alignItems: 'center', padding: '16px',
    borderRadius: '12px', border: 'none', fontSize: '16px',
    cursor: 'pointer', transition: 'all 0.2s',
    minHeight: '56px', // RNF01: botão grande
  },
  closeButton: {
    marginTop: '24px', padding: '16px', fontSize: '16px', fontWeight: 'bold',
    backgroundColor: 'transparent', color: '#666', border: '1px solid #ccc',
    borderRadius: '12px', cursor: 'pointer', width: '100%',
  }
};