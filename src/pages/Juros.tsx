import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "lucide-react";

interface Resultado {
  diasAtraso: number;
  valorJuros: number;
  valorFinal: number;
}

const Juros = () => {
  const [valorOriginal, setValorOriginal] = useState<string>("");
  const [dataVencimento, setDataVencimento] = useState<string>("");
  const [resultado, setResultado] = useState<Resultado | null>(null);

  const calcularJuros = () => {
    if (!valorOriginal || !dataVencimento) {
      return;
    }

    const valor = parseFloat(valorOriginal);
    const vencimento = new Date(dataVencimento);
    const hoje = new Date();
    
    // Zerando as horas para calcular apenas dias completos
    vencimento.setHours(0, 0, 0, 0);
    hoje.setHours(0, 0, 0, 0);

    const diffTime = hoje.getTime() - vencimento.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays <= 0) {
      setResultado({
        diasAtraso: 0,
        valorJuros: 0,
        valorFinal: valor,
      });
      return;
    }

    const taxaJurosDiaria = 0.025; // 2,5% ao dia
    const valorJuros = valor * taxaJurosDiaria * diffDays;
    const valorFinal = valor + valorJuros;

    setResultado({
      diasAtraso: diffDays,
      valorJuros,
      valorFinal,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Cálculo de Juros Diários</h1>
        <p className="text-muted-foreground mt-2">
          Calcule juros de atraso com taxa de 2,5% ao dia
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Dados do Pagamento</CardTitle>
            <CardDescription>Informe o valor e a data de vencimento</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="valor">Valor Original (R$)</Label>
              <Input
                id="valor"
                type="number"
                step="0.01"
                placeholder="0,00"
                value={valorOriginal}
                onChange={(e) => setValorOriginal(e.target.value)}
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
              {resultado ? "Resumo dos valores calculados" : "Aguardando cálculo..."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {resultado ? (
              <div className="space-y-6">
                <div className="space-y-4">
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Dias de Atraso</p>
                    <p className="text-2xl font-bold text-foreground">
                      {resultado.diasAtraso} {resultado.diasAtraso === 1 ? "dia" : "dias"}
                    </p>
                  </div>

                  <div className="p-4 bg-accent rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Valor Original</p>
                    <p className="text-xl font-semibold text-foreground">
                      {parseFloat(valorOriginal).toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </p>
                  </div>

                  <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Juros Acumulados (2,5%/dia)</p>
                    <p className="text-xl font-semibold text-destructive">
                      +{" "}
                      {resultado.valorJuros.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </p>
                  </div>

                  <div className="p-4 bg-primary/10 border-2 border-primary rounded-lg">
                    <p className="text-sm text-muted-foreground mb-1">Valor Total a Pagar</p>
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
