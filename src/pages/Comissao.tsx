import { vendasMock } from "@/data/mockData";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface VendedorComissao {
  vendedor: string;
  totalVendido: number;
  comissaoTotal: number;
}

const calcularComissao = (valor: number): number => {
  if (valor < 100) return 0;
  if (valor >= 100 && valor < 500) return valor * 0.01;
  return valor * 0.05;
};

const Comissao = () => {
  const vendedores: Record<string, VendedorComissao> = {};

  vendasMock.vendas.forEach((venda) => {
    if (!vendedores[venda.vendedor]) {
      vendedores[venda.vendedor] = {
        vendedor: venda.vendedor,
        totalVendido: 0,
        comissaoTotal: 0,
      };
    }
    vendedores[venda.vendedor].totalVendido += venda.valor;
    vendedores[venda.vendedor].comissaoTotal += calcularComissao(venda.valor);
  });

  const resultado = Object.values(vendedores);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Cálculo de Comissão</h1>
        <p className="text-muted-foreground mt-2">
          Análise de vendas e comissões por vendedor
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Resumo de Comissões</CardTitle>
          <CardDescription>
            Regras: &lt; R$ 100 = 0% | R$ 100-499,99 = 1% | ≥ R$ 500 = 5%
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vendedor</TableHead>
                <TableHead className="text-right">Total Vendido</TableHead>
                <TableHead className="text-right">Comissão Total</TableHead>
                <TableHead className="text-right">Taxa Média</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {resultado.map((vendedor) => {
                const taxaMedia = (vendedor.comissaoTotal / vendedor.totalVendido) * 100;
                return (
                  <TableRow key={vendedor.vendedor}>
                    <TableCell className="font-medium">{vendedor.vendedor}</TableCell>
                    <TableCell className="text-right">
                      {vendedor.totalVendido.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </TableCell>
                    <TableCell className="text-right text-primary font-semibold">
                      {vendedor.comissaoTotal.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground">
                      {taxaMedia.toFixed(2)}%
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default Comissao;
