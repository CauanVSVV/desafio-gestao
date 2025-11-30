import { render, screen } from '@testing-library/react';
import Juros from '@/pages/Juros';
import { describe, expect, it } from 'vitest';

describe('Juros', () => {
  it('renderiza título e instrução principais', () => {
    render(<Juros />);
    expect(screen.getByText('Cálculo de Juros Diários')).toBeInTheDocument();
    expect(screen.getByText(/Calcule juros de atraso/)).toBeInTheDocument();
    expect(screen.getByText('Dados do Pagamento')).toBeInTheDocument();
    expect(screen.getByText('Resultado do Cálculo')).toBeInTheDocument();
  });

  it('renderiza campos de input principais', () => {
    render(<Juros />);
    expect(screen.getByLabelText('Valor Original (R$)')).toBeInTheDocument();
    expect(screen.getByLabelText('Data de Vencimento')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Calcular Juros' })).toBeInTheDocument();
  });

  it('exibe mensagem aguardando cálculo inicialmente', () => {
    render(<Juros />);
    expect(screen.getByText('Aguardando cálculo...')).toBeInTheDocument();
    expect(screen.getByText(/Preencha os campos ao lado e clique em calcular/)).toBeInTheDocument();
  });
});
