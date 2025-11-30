export interface ResultadoJuros {
  diasAtraso: number;
  valorJuros: number;
  valorFinal: number;
}

export interface JurosFormData {
  valorOriginal: string;
  dataVencimento: string;
  dataPagamento: string;
}

export interface JurosState {
  resultado: ResultadoJuros | null;
  loading: boolean;
  formData: JurosFormData;
}

export type JurosAction =
  | { type: 'SET_RESULTADO'; payload: ResultadoJuros }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'UPDATE_FORM_DATA'; payload: Partial<JurosFormData> }
  | { type: 'RESET_FORM' };
