# Desafio Gestão

Aplicação web moderna para gestão de tarefas e projetos, construída com React, TypeScript, e Vite.

## 🚀 Tecnologias

- ⚡️ [React 19](https://react.dev/)
- 🎨 [Tailwind CSS](https://tailwindcss.com/) com suporte a temas
- 🛠 [TypeScript](https://www.typescriptlang.org/)
- ⚡️ [Vite](https://vitejs.dev/) para build e desenvolvimento
- 🗄 [React Query](https://tanstack.com/query/latest) para gerenciamento de estado
- 📝 [React Hook Form](https://react-hook-form.com/) para formulários
- 🎯 [Zod](https://zod.dev/) para validação de esquemas
- 🎨 [shadcn/ui](https://ui.shadcn.com/) para componentes UI acessíveis

## 📦 Pré-requisitos

- Node.js >= 16.0.0
- pnpm (recomendado) ou npm/yarn

## 🛠 Instalação

1. **Clonar o repositório**
   ```bash
   git clone https://github.com/seu-usuario/desafio-gestao.git
   cd desafio-gestao
   ```

2. **Instalar dependências**
   ```bash
   pnpm install
   # ou
   npm install
   # ou
   yarn install
   ```

3. **Configurar variáveis de ambiente**
   ```bash
   cp .env.example .env.local
   ```
   Edite o arquivo `.env.local` com suas configurações.

4. **Iniciar o servidor de desenvolvimento**
   ```bash
   pnpm dev
   # ou
   npm run dev
   # ou
   yarn dev
   ```

   O aplicativo estará disponível em [http://localhost:5173](http://localhost:5173)

## 🏗 Scripts disponíveis

- `dev` - Inicia o servidor de desenvolvimento
- `build` - Compila a aplicação para produção
- `preview` - Previsualiza a build de produção localmente
- `lint` - Executa o linter
- `lint:fix` - Corrige problemas identificados pelo linter
- `type-check` - Verifica tipos TypeScript
- `test` - Executa os testes
- `test:watch` - Executa os testes em modo watch

## 🏗 Estrutura do Projeto

```
src/
├── components/     # Componentes reutilizáveis
├── pages/         # Páginas da aplicação
├── hooks/         # Custom hooks
├── lib/           # Utilitários e configurações
├── styles/        # Estilos globais
└── data/          # Dados estáticos e mocks
```

## 🛠 Desenvolvimento

### Convenções de Código

- **Componentes**: Use PascalCase (ex: `UserProfile.tsx`)
- **Hooks**: Prefixe com `use` (ex: `useAuth.ts`)
- **Tipos**: Use `PascalCase` para tipos e interfaces
- **Estilos**: Use Tailwind CSS com classes utilitárias

### Padrões de Commit

Utilizamos [Conventional Commits](https://www.conventionalcommits.org/):

- `feat`: Nova funcionalidade
- `fix`: Correção de bug
- `docs`: Atualizações na documentação
- `style`: Formatação, ponto e vírgula, etc.
- `refactor`: Refatoração de código
- `test`: Adição ou modificação de testes
- `chore`: Atualizações de build, configurações, etc.

### Variáveis de Ambiente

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

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

Feito com ❤️ por [Seu Nome] - [@seu-usuario](https://github.com/seu-usuario)
