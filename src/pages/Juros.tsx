import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "lucide-react";
import { toast } from "sonner";
import { ResultadoJuros } from "@/types/juros";

const Juros = () => {
  const [valorInput, setValorInput] = useState<string>("");
  const [dataVencimento, setDataVencimento] = useState<string>("");
  const [resultado, setResultado] = useState<ResultadoJuros | null>(null);
  const [valorOriginal, setValorOriginal] = useState<number>(0);

  const formatCurrencyDisplay = (value: string): string => {
    // Remove all non-digit characters
    const onlyNumbers = value.replace(/\D/g, '');
    
    // If empty, return empty string with R$
    if (!onlyNumbers) return 'R$ ';
    
    // Convert to number and divide by 100 to get the decimal value
    const number = parseFloat(onlyNumbers) / 100;
    
    // Format as Brazilian currency
    return number.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  const parseCurrencyInput = (value: string): number => {
    // Remove all non-digit characters
    const onlyNumbers = value.replace(/\D/g, '');
    
    // If empty, return 0
    if (!onlyNumbers) return 0;
    
    // Convert to number and divide by 100 to get the decimal value
    return parseFloat(onlyNumbers) / 100;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Get the input value and remove any non-digit characters
    const inputValue = e.target.value.replace(/\D/g, '');
    
    // Limit to 13 digits (trillions) to prevent overflow
    const limitedValue = inputValue.slice(0, 13);
    
    // Format the value for display
    const formattedValue = formatCurrencyDisplay(limitedValue);
    
    // Update the input value
    setValorInput(formattedValue);
  };

  const calcularJuros = () => {
    if (!valorInput || !dataVencimento) {
      toast.error("Preencha todos os campos!", {
        style: {
          background: "hsl(214, 95%, 45%)",
          color: "white",
          border: "none",
        },
      });
      return;
    }

    const valor = parseCurrencyInput(valorInput);
    
    // Verifica se o valor é zero
    if (valor === 0) {
      toast.error("O valor original não pode ser zero!", {
        style: {
          background: "hsl(0, 84.2%, 60.2%)",
          color: "white",
          border: "none",
        },
      });
      setResultado(null);
      return;
    }

    setValorOriginal(valor);
    const vencimento = new Date(dataVencimento);
    const hoje = new Date();

    // Zerando as horas para calcular apenas dias completos
    vencimento.setHours(0, 0, 0, 0);
    hoje.setHours(0, 0, 0, 0);

    let diffTime = hoje.getTime() - vencimento.getTime();
    let diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    // Se for o mesmo dia ou data futura, não há atraso
    if (diffDays <= 0) {
      setResultado({
        diasAtraso: 0,
        valorJuros: 0,
        valorFinal: valor,
      });
      toast.success("Sem atraso! Nenhum juro foi aplicado.", {
        style: {
          background: "hsl(142.1, 76.2%, 36.3%)",
          color: "white",
          border: "none",
        },
      });
      return;
    }

    const taxaJurosDiaria = 0.025; // 2,5% ao dia
    // Subtrai 1 dia se houver atraso, já que o dia do vencimento não conta
    const diasAtraso = diffDays > 0 ? diffDays - 1 : 0;
    const valorJuros = valor * taxaJurosDiaria * diasAtraso;
    const valorFinal = valor + valorJuros;

    setResultado({
diasAtraso: diasAtraso,
      valorJuros,
      valorFinal,
    });

    toast.success(`Juros calculados para ${diffDays} dias de atraso!`, {
      style: {
        background: "hsl(142.1, 76.2%, 36.3%)",
        color: "white",
        border: "none",
      },
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">
          Cálculo de Juros Diários
        </h1>
        <p className="text-muted-foreground mt-2">
          Calcule juros de atraso com taxa de 2,5% ao dia
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Dados do Pagamento</CardTitle>
            <CardDescription>
              Informe o valor e a data de vencimento
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="valor">Valor Original (R$)</Label>
              <Input
                id="valor"
                type="text"
                inputMode="decimal"
                placeholder="R$ 0,00"
                value={valorInput}
                onChange={handleInputChange}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="vencimento">Data de Vencimento</Label>
              <div className="relative">
                <Input
                  id="vencimento"
                  type="date"
                  value={dataVencimento}
                  onChange={(e) => setDataVencimento(e.target.value)}
                />
                <Calendar className="absolute right-3 top-3 h-4 w-4 text-muted-foreground pointer-events-none" />
              </div>
            </div>

            <Button onClick={calcularJuros} className="w-full">
              Calcular Juros
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Resultado do Cálculo</CardTitle>
            <CardDescription>
              {resultado
                ? "Resumo dos valores calculados"
                : "Aguardando cálculo..."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {resultado ? (
              <div className="space-y-6">
                <div className="space-y-4">
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">
                      Dias de Atraso
                    </p>
                    <p className="text-2xl font-bold text-foreground">
                      {resultado.diasAtraso}{" "}
                      {resultado.diasAtraso === 1 ? "dia" : "dias"}
                    </p>
                  </div>

                  <div className="p-4 bg-accent rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">
                      Valor Original
                    </p>
                    <p className="text-xl font-semibold text-foreground">
                      {valorOriginal.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </p>
                  </div>

                  <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">
                      Juros Acumulados (2,5%/dia)
                    </p>
                    <p className="text-xl font-semibold text-destructive">
                      +{" "}
                      {resultado.valorJuros.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </p>
                  </div>

                  <div className="p-4 bg-primary/10 border-2 border-primary rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">
                      Valor Total a Pagar
                    </p>
                    <p className="text-3xl font-bold text-primary">
                      {resultado.valorFinal.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </p>
                  </div>
                </div>

                {resultado.diasAtraso === 0 && (
                  <div className="p-3 bg-green-100 text-green-800 rounded-lg text-sm text-center">
                    ✓ Pagamento no prazo ou sem atraso
                  </div>
                )}
              </div>
            ) : (
              <div className="py-12 text-center text-muted-foreground">
                <Calendar className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>Preencha os campos ao lado e clique em calcular</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Juros;
