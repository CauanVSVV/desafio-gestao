import { useState } from "react";
import { estoqueMock } from "@/data/mockData";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Package, ArrowUp, ArrowDown } from "lucide-react";

interface Produto {
  codigoProduto: number;
  descricaoProduto: string;
  estoque: number;
}

interface Movimentacao {
  id: string;
  codigoProduto: number;
  descricao: string;
  quantidade: number;
  tipo: "entrada" | "saida";
  data: string;
}

const Estoque = () => {
  const [produtos, setProdutos] = useState<Produto[]>(estoqueMock.estoque);
  const [movimentacoes, setMovimentacoes] = useState<Movimentacao[]>([]);
  const [produtoSelecionado, setProdutoSelecionado] = useState<string>("");
  const [tipoMovimentacao, setTipoMovimentacao] = useState<"entrada" | "saida">("entrada");
  const [quantidade, setQuantidade] = useState<string>("");
  const [descricao, setDescricao] = useState<string>("");

  const handleMovimentacao = () => {
    if (!produtoSelecionado || !quantidade || !descricao) {
      toast.error("Preencha todos os campos!", {
        style: {
          background: 'hsl(214, 95%, 45%)',
          color: 'white',
          border: 'none'
        }
      });
      return;
    }

    const qtd = parseInt(quantidade);
    if (qtd <= 0) {
      toast.error("Quantidade deve ser maior que zero!", {
        style: {
          background: 'hsl(0, 84%, 60%)',
          color: 'white',
          border: 'none'
        }
      });
      return;
    }

    const codigoProduto = parseInt(produtoSelecionado);
    const produto = produtos.find((p) => p.codigoProduto === codigoProduto);

    if (!produto) return;

    if (tipoMovimentacao === "saida" && produto.estoque < qtd) {
      toast.error("Estoque insuficiente!", {
        style: {
          background: 'hsl(0, 84%, 60%)',
          color: 'white',
          border: 'none'
        }
      });
      return;
    }

    const novaMovimentacao: Movimentacao = {
      id: Date.now().toString(),
      codigoProduto,
      descricao,
      quantidade: qtd,
      tipo: tipoMovimentacao,
      data: new Date().toLocaleString("pt-BR"),
    };

    const novoEstoque = tipoMovimentacao === "entrada" 
      ? produto.estoque + qtd 
      : produto.estoque - qtd;

    setProdutos(
      produtos.map((p) =>
        p.codigoProduto === codigoProduto ? { ...p, estoque: novoEstoque } : p
      )
    );

    setMovimentacoes([novaMovimentacao, ...movimentacoes]);

    toast.success(`${tipoMovimentacao === "entrada" ? "Entrada" : "Saída"} registrada!`, {
      style: {
        background: 'hsl(142.1, 76.2%, 36.3%)',
        color: 'white',
        border: 'none'
      }
    });

    setQuantidade("");
    setDescricao("");
  };

  const produtoAtual = produtos.find((p) => p.codigoProduto === parseInt(produtoSelecionado));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Controle de Estoque</h1>
        <p className="text-muted-foreground mt-2">
          Gerencie entradas e saídas de produtos
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Registrar Movimentação</CardTitle>
            <CardDescription>Adicione entradas ou saídas de produtos</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="produto">Produto</Label>
              <Select value={produtoSelecionado} onValueChange={setProdutoSelecionado}>
                <SelectTrigger id="produto">
                  <SelectValue placeholder="Selecione um produto" />
                </SelectTrigger>
                <SelectContent>
                  {produtos.map((produto) => (
                    <SelectItem
                      key={produto.codigoProduto}
                      value={produto.codigoProduto.toString()}
                    >
                      {produto.descricaoProduto} (Est. atual: {produto.estoque})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {produtoAtual && (
              <div className="p-3 bg-accent rounded-lg">
                <div className="flex items-center gap-2 text-sm">
                  <Package className="h-4 w-4 text-accent-foreground" />
                  <span className="text-accent-foreground">
                    Estoque atual: <strong>{produtoAtual.estoque}</strong> unidades
                  </span>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="tipo">Tipo de Movimentação</Label>
              <Select
                value={tipoMovimentacao}
                onValueChange={(value) => setTipoMovimentacao(value as "entrada" | "saida")}
              >
                <SelectTrigger id="tipo">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="entrada">Entrada</SelectItem>
                  <SelectItem value="saida">Saída</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="quantidade">Quantidade</Label>
              <Input
                id="quantidade"
                type="number"
                placeholder="0"
                min="1"
                step="1"
                value={quantidade}
                onChange={(e) => {
                  const value = e.target.value;
                  // Only allow numbers and empty string
                  if (value === '' || /^\d+$/.test(value)) {
                    setQuantidade(value);
                  }
                }}
                onKeyPress={(e) => {
                  // Prevent typing non-numeric characters
                  if (!/[0-9]/.test(e.key)) {
                    e.preventDefault();
                  }
                }}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="descricao">Descrição da Movimentação</Label>
              <Input
                id="descricao"
                placeholder="Ex: Compra de fornecedor X"
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
              />
            </div>

            <Button onClick={handleMovimentacao} className="w-full">
              Registrar
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Estoque Atual</CardTitle>
            <CardDescription>Visão geral de todos os produtos</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {produtos.map((produto) => (
                <div
                  key={produto.codigoProduto}
                  className="flex items-center justify-between p-3 border border-border rounded-lg"
                >
                  <div>
                    <p className="font-medium">{produto.descricaoProduto}</p>
                    <p className="text-sm text-muted-foreground">
                      Cód: {produto.codigoProduto}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-primary">{produto.estoque}</p>
                    <p className="text-xs text-muted-foreground">unidades</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Histórico de Movimentações</CardTitle>
          <CardDescription>Últimas movimentações registradas</CardDescription>
        </CardHeader>
        <CardContent>
          {movimentacoes.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              Nenhuma movimentação registrada ainda
            </p>
          ) : (
            <div className="space-y-2">
              {movimentacoes.map((mov) => {
                const produto = produtos.find((p) => p.codigoProduto === mov.codigoProduto);
                return (
                  <div
                    key={mov.id}
                    className="flex items-center justify-between p-3 border border-border rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-2 rounded-lg ${
                          mov.tipo === "entrada"
                            ? "bg-green-100 text-green-600"
                            : "bg-red-100 text-red-600"
                        }`}
                      >
                        {mov.tipo === "entrada" ? (
                          <ArrowUp className="h-4 w-4" />
                        ) : (
                          <ArrowDown className="h-4 w-4" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium">{produto?.descricaoProduto}</p>
                        <p className="text-sm text-muted-foreground">{mov.descricao}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">
                        {mov.tipo === "entrada" ? "+" : "-"}
                        {mov.quantidade}
                      </p>
                      <p className="text-xs text-muted-foreground">{mov.data}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Estoque;
