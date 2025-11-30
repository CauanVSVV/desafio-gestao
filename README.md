# Desafio Gestão

Aplicação web moderna para gestão financeira com foco em cálculos de comissão e juros, construída com React, TypeScript, e Vite.

## 🚀 Recursos Principais

- **Cálculo de Comissão**: Sistema de comissão baseado em faixas de valores
- **Cálculo de Juros**: Calculadora de juros diários com base em datas de vencimento
- **Interface Moderna**: Design responsivo com suporte a temas claro/escuro
- **Tipagem Forte**: Desenvolvido com TypeScript para melhor manutenção
- **Testes Unitários**: Cobertura de testes para as funcionalidades principais

## 🛠 Tecnologias

- ⚛️ [React 19](https://react.dev/)
- 🎨 [Tailwind CSS](https://tailwindcss.com/) com suporte a temas
- 🛠 [TypeScript](https://www.typescriptlang.org/)
- ⚡️ [Vite](https://vitejs.dev/) para build e desenvolvimento
- 🗄 [React Query](https://tanstack.com/query/latest) para gerenciamento de estado
- 📝 [React Hook Form](https://react-hook-form.com/) para formulários
- 🎯 [Zod](https://zod.dev/) para validação de esquemas
- 🎨 [shadcn/ui](https://ui.shadcn.com/) para componentes UI acessíveis

## 🚀 Começando

1. **Clonar o repositório**
   \`\`\`bash
   git clone https://github.com/CauanVSVV/desafio-gestao.git
   cd desafio-gestao
   \`\`\`

2. **Instalar dependências**
   \`\`\`bash
   pnpm install
   \`\`\`

3. **Iniciar o servidor de desenvolvimento**
   \`\`\`bash
   pnpm dev
   \`\`\`

   O aplicativo estará disponível em [http://localhost:5173](http://localhost:5173)

## 🧪 Executando Testes

\`\`\`bash
# Executar todos os testes
pnpm test

# Executar testes em modo watch
pnpm test:watch

# Gerar relatório de cobertura
pnpm test:coverage
\`\`\`

## 📦 Scripts Disponíveis

- \`dev\` - Inicia o servidor de desenvolvimento
- \`build\` - Compila a aplicação para produção
- \`preview\` - Previsualiza a build de produção localmente
- \`lint\` - Executa o linter
- \`lint:fix\` - Corrige problemas identificados pelo linter
- \`type-check\` - Verifica tipos TypeScript
- \`test\` - Executa os testes
- \`test:watch\` - Executa os testes em modo watch
- \`test:coverage\` - Gera relatório de cobertura de testes

## 🏗 Estrutura do Projeto

\`\`\`
src/
├── components/     # Componentes reutilizáveis
│   └── ui/        # Componentes UI do shadcn
├── pages/         # Páginas da aplicação
│   ├── Comissao.tsx
│   ├── Estoque.tsx
│   ├── Juros.tsx
│   └── NotFound.tsx
├── hooks/         # Custom hooks
├── lib/           # Utilitários e configurações
│   └── utils.ts
├── data/          # Dados estáticos e mocks
│   └── mockData.ts
└── styles/        # Estilos globais
\`\`\`

## 📝 Padrões de Código

- **Componentes**: Use PascalCase (ex: \`UserProfile.tsx\`)
- **Hooks**: Prefixe com \`use\` (ex: \`useAuth.ts\`)
- **Tipos**: Use \`PascalCase\` para tipos e interfaces
- **Estilos**: Use Tailwind CSS com classes utilitárias


Crie um arquivo `.env.local` baseado no `.env.example` com as seguintes variáveis:

```env
VITE_API_URL=http://localhost:3000/api
# Outras variáveis de ambiente necessárias
```

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Faça commit das suas alterações (`git commit -m 'feat: Add some AmazingFeature'`)
4. Faça push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request


---

Feito com ❤️ por [Cauan Valadares] - [@CauanVSVV](https://github.com/CauanVSVV)
