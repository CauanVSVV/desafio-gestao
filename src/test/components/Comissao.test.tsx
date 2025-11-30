import { render, screen } from '@testing-library/react';
import Comissao from '@/pages/Comissao';
import { describe, expect, it, vi } from 'vitest';

vi.mock('@/data/mockData', () => ({
  vendasMock: {
    vendas: [
      { vendedor: 'João Teste', valor: 200 }, // 1% = 2
      { vendedor: 'Maria Teste', valor: 600 }, // 5% = 30
      { vendedor: 'João Teste', valor: 800 }, // 5% = 40
    ],
  },
}));

describe('Comissao', () => {
  it('renderiza título e descrição principais', () => {
    render(<Comissao />);
    expect(screen.getByText('Cálculo de Comissão')).toBeInTheDocument();
    expect(screen.getByText(/Análise de vendas e comissões/)).toBeInTheDocument();
    expect(screen.getByText(/Resumo de Comissões/)).toBeInTheDocument();
    expect(screen.getByText(/Regras:.*0%.*1%.*5%/)).toBeInTheDocument();
  });

  it('renderiza tabela com os valores e cálculos corretos', () => {
    render(<Comissao />);
    // João Teste: 200 + 800 = 1000, comissão = 2 + 40 = 42, taxa média = 4.2%
    // Maria Teste: 600, comissão = 30, taxa média = 5.0%
    expect(screen.getByText('João Teste')).toBeInTheDocument();
    expect(screen.getByText('Maria Teste')).toBeInTheDocument();
    // Total vendido
    expect(screen.getByText((content) => content.replace(/\s/g, '') === 'R$1.000,00')).toBeInTheDocument();
    expect(screen.getByText((content) => content.replace(/\s/g, '') === 'R$600,00')).toBeInTheDocument();
    // Comissão total
    expect(screen.getByText((content) => content.replace(/\s/g, '') === 'R$42,00')).toBeInTheDocument();
    expect(screen.getByText((content) => content.replace(/\s/g, '') === 'R$30,00')).toBeInTheDocument();
    // Taxa média
    expect(screen.getByText('4.20%')).toBeInTheDocument();
    expect(screen.getByText('5.00%')).toBeInTheDocument();
    // Cabeçalhos principais
    expect(screen.getByText('Vendedor')).toBeInTheDocument();
    expect(screen.getByText('Total Vendido')).toBeInTheDocument();
    expect(screen.getByText('Comissão Total')).toBeInTheDocument();
    expect(screen.getByText('Taxa Média')).toBeInTheDocument();
  });
});
