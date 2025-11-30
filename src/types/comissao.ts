export interface VendedorComissao {
  vendedor: string;
  totalVendido: number;
  comissaoTotal: number;
}

export type CalcularComissaoFn = (valor: number) => number;
