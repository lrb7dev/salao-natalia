import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Agenda from '../pages/Agenda';

// Mock do Supabase para não precisar de internet durante o teste
vi.mock('../lib/supabase', () => ({
  supabase: {
    from: vi.fn(() => ({
      select: vi.fn(() => ({
        gte: vi.fn(() => ({
          lte: vi.fn(() => ({
            order: vi.fn(() => Promise.resolve({ data: [], error: null }))
          }))
        }))
      }))
    }))
  }
}));

describe('Tela de Agenda', () => {
  it('deve renderizar o título "Agenda"', () => {
    render(<Agenda />);
    expect(screen.getByText('Agenda')).toBeInTheDocument();
  });

  it('deve exibir a mensagem de estado vazio quando não há agendamentos', async () => {
    render(<Agenda />);
    expect(await screen.findByText(/Nenhum agendamento para este dia/i)).toBeInTheDocument();
  });
});