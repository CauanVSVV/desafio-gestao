// __tests__/Estoque.test.tsx
import { render, screen } from '@testing-library/react';
import Estoque from '@/pages/Estoque';
import { describe, expect, it } from 'vitest';

describe('Estoque', () => {
  it('renderiza título e descrição principais', () => {
    render(<Estoque />);
    expect(screen.getByText('Controle de Estoque')).toBeInTheDocument();
    expect(screen.getByText(/Gerencie entradas e saídas de produtos/)).toBeInTheDocument();
    expect(screen.getByText('Registrar Movimentação')).toBeInTheDocument();
    expect(screen.getByText('Estoque Atual')).toBeInTheDocument();
    expect(screen.getByText('Histórico de Movimentações')).toBeInTheDocument();
  });

  it('renderiza produtos do mock', () => {
    render(<Estoque />);
    expect(screen.getByText('Caneta Azul')).toBeInTheDocument();
    expect(screen.getByText('Caderno Universitário')).toBeInTheDocument();
    expect(screen.getByText('Borracha Branca')).toBeInTheDocument();
    expect(screen.getByText('Lápis Preto HB')).toBeInTheDocument();
    expect(screen.getByText('Marcador de Texto Amarelo')).toBeInTheDocument();
  });

  it('mostra mensagem quando não há movimentações', () => {
    render(<Estoque />);
    expect(
      screen.getByText('Nenhuma movimentação registrada ainda')
    ).toBeInTheDocument();
  });

});
