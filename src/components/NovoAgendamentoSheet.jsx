import { useState } from 'react';
import { X } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function NovoAgendamentoSheet({ isOpen, onClose, dataSelecionada, onSalvar }) {
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [servico, setServico] = useState('');
  const [valor, setValor] = useState('');
  const [hora, setHora] = useState('09:00'); // Hora padrão
  const [salvando, setSalvando] = useState(false);

  if (!isOpen) return null;

  const handleSalvar = async (e) => {
    e.preventDefault();
    setSalvando(true);

    // Junta a data selecionada com a hora digitada
    const [horas, minutos] = hora.split(':');
    const dataHora = new Date(dataSelecionada);
    dataHora.setHours(horas, minutos, 0, 0);

    // Salva no Supabase
    const { error } = await supabase.from('agendamentos').insert([{
      cliente_nome: nome,
      cliente_telefone: telefone,
      servico: servico,
      valor: parseFloat(valor.replace(',', '.')), // Aceita vírgula ou ponto
      data_hora: dataHora.toISOString(),
      status: 'pendente'
    }]);

    setSalvando(false);

    if (error) {
      alert('Erro ao salvar: ' + error.message);
    } else {
      // Limpa o formulário e fecha
      setNome(''); setTelefone(''); setServico(''); setValor(''); setHora('09:00');
      onSalvar(); // Avisa a tela pai para recarregar a lista
      onClose();
    }
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.sheet}>
        <div style={styles.header}>
          <h2 style={styles.title}>Novo Agendamento</h2>
          <button onClick={onClose} style={styles.closeButton}><X size={24} /></button>
        </div>

        <form onSubmit={handleSalvar} style={styles.form}>
          <label style={styles.label}>Nome da Cliente *</label>
          <input required style={styles.input} value={nome} onChange={e => setNome(e.target.value)} placeholder="Ex: Maria Silva" />

          <label style={styles.label}>WhatsApp</label>
          <input style={styles.input} value={telefone} onChange={e => setTelefone(e.target.value)} placeholder="(11) 99999-9999" type="tel" />

          <label style={styles.label}>Serviço *</label>
          <input required style={styles.input} value={servico} onChange={e => setServico(e.target.value)} placeholder="Ex: Corte + Escova" />

          <div style={styles.row}>
            <div style={{ flex: 1 }}>
              <label style={styles.label}>Valor (R$) *</label>
              <input required style={styles.input} value={valor} onChange={e => setValor(e.target.value)} placeholder="0,00" type="text" inputMode="decimal" />
            </div>
            <div style={{ flex: 1 }}>
              <label style={styles.label}>Horário *</label>
              <input required style={styles.input} value={hora} onChange={e => setHora(e.target.value)} type="time" />
            </div>
          </div>

          <button type="submit" style={styles.submitButton} disabled={salvando}>
            {salvando ? 'Salvando...' : 'Salvar Agendamento'}
          </button>
        </form>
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
    maxHeight: '90vh',
    overflowY: 'auto',
    animation: 'slideUp 0.3s ease-out'
  },
  header: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px'
  },
  title: { fontSize: '20px', fontWeight: 'bold' },
  closeButton: { background: 'none', border: 'none', padding: '8px', cursor: 'pointer' },
  form: { display: 'flex', flexDirection: 'column', gap: '16px' },
  label: { fontSize: '14px', fontWeight: '600', color: '#444', marginBottom: '-8px' },
  input: {
    width: '100%', padding: '14px', fontSize: '16px',
    borderRadius: '8px', border: '1px solid #ccc', outline: 'none',
  },
  row: { display: 'flex', gap: '16px' },
  submitButton: {
    marginTop: '16px', padding: '16px', fontSize: '18px', fontWeight: 'bold',
    backgroundColor: '#e91e63', color: '#fff', border: 'none', borderRadius: '12px',
    cursor: 'pointer', minHeight: '56px'
  }
};