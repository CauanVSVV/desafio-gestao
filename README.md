# Desafio Gestão

Aplicação com três rotinas administrativas: comissão de vendedores, controle de estoque e juros por atraso.

**[Abrir o site](https://desafio-gestao.vercel.app)**

![Tela de controle de estoque do Desafio Gestão](docs/capa.webp)

## O que faz

- **Comissão:** soma as vendas de cada vendedor e mostra o total vendido, a comissão e a taxa média.
- **Estoque:** registra entradas e saídas, atualiza o saldo e mantém o histórico de movimentações.
- **Juros:** calcula os dias de atraso e o valor final a partir do valor original e do vencimento.
- **Temas claro e escuro.**

## Regras de negócio

| Valor da venda | Comissão |
| --- | --- |
| Abaixo de R$ 100 | Sem comissão |
| De R$ 100 a R$ 499,99 | 1% |
| A partir de R$ 500 | 5% |

- Os juros são simples, de 2,5% ao dia. Sem atraso, nada é cobrado.
- Uma saída maior que o saldo do produto é recusada com um aviso.

Os dados são de exemplo, ficam em `src/data/mockData.ts` e voltam ao início ao recarregar a página.

## Tecnologias

React 19, TypeScript, Vite, Tailwind CSS, shadcn/ui, React Router, Vitest e Testing Library.

## Rodando localmente

```bash
git clone https://github.com/CauanVSVV/desafio-gestao.git
cd desafio-gestao
pnpm install
pnpm dev
```

O projeto abre em http://localhost:5173. Não é preciso configurar variáveis de ambiente.

## Testes

```bash
pnpm test
```

Os testes conferem o cálculo da comissão e a renderização das três telas. Eles ficam em `src/test`.
