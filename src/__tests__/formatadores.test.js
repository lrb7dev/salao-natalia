import { describe, it, expect } from 'vitest';

const formatarDinheiro = (valor) => {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};

// Função auxiliar que troca espaços estranhos por espaços normais para o teste passar
const normalizarTexto = (texto) => texto.replace(/\u00A0/g, ' ');

describe('Formatador de Valores', () => {
  it('deve formatar um valor inteiro em Reais', () => {
    expect(normalizarTexto(formatarDinheiro(150))).toBe('R$ 150,00');
  });

  it('deve formatar um valor com centavos em Reais', () => {
    expect(normalizarTexto(formatarDinheiro(45.90))).toBe('R$ 45,90');
  });

  it('deve formatar zero corretamente', () => {
    expect(normalizarTexto(formatarDinheiro(0))).toBe('R$ 0,00');
  });
});