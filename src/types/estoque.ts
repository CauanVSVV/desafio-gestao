import { LucideIcon } from "lucide-react";

export interface Produto {
  codigoProduto: number;
  descricaoProduto: string;
  estoque: number;
}

export interface Movimentacao {
  id: string;
  codigoProduto: number;
  descricao: string;
  quantidade: number;
  tipo: "entrada" | "saida";
  data: string;
}

export interface EstoqueProps {
  // Add any props if needed
}

export type TipoMovimentacao = "entrada" | "saida";

export interface EstoqueAction {
  type: string;
  payload?: any;
}

export interface EstoqueState {
  produtos: Produto[];
  movimentacoes: Movimentacao[];
  loading: boolean;
  selectedProduct: Produto | null;
  movimentacao: {
    tipo: TipoMovimentacao;
    quantidade: string;
    descricao: string;
  };
}
