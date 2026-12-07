import { useState } from 'react';
import { Calendar, DollarSign } from 'lucide-react';
import Agenda from './pages/Agenda';
import Resumo from './pages/Resumo';

function App() {
  const [telaAtiva, setTelaAtiva] = useState('agenda');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', backgroundColor: '#fafafa' }}>
      
      {/* Área que muda de tela */}
      <div style={{ flex: 1, overflow: 'hidden' }}>
        {telaAtiva === 'agenda' ? <Agenda /> : <Resumo />}
      </div>

      {/* Barra de Navegação Inferior */}
      <nav style={styles.nav}>
        <button 
          onClick={() => setTelaAtiva('agenda')} 
          style={{ ...styles.navButton, color: telaAtiva === 'agenda' ? '#e91e63' : '#888' }}
        >
          <Calendar size={24} />
          <span style={styles.navLabel}>Agenda</span>
        </button>

        <button 
          onClick={() => setTelaAtiva('resumo')} 
          style={{ ...styles.navButton, color: telaAtiva === 'resumo' ? '#e91e63' : '#888' }}
        >
          <DollarSign size={24} />
          <span style={styles.navLabel}>Resumo</span>
        </button>
      </nav>
    </div>
  );
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    borderTop: '1px solid #eee',
    paddingBottom: 'env(safe-area-inset-bottom)', // Suporte para iPhone
    height: '70px',
    alignItems: 'center',
  },
  navButton: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'transparent',
    border: 'none',
    width: '100%',
    height: '100%',
    gap: '4px',
  },
  navLabel: {
    fontSize: '12px',
    fontWeight: '600',
  }
};

export default App;