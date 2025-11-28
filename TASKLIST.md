# Guia para Criação do Projeto semelhante ao finan-as-estoque-hub

## 📋 Visão Geral
Este guia detalha os passos necessários para configurar um projeto React com TypeScript, Vite, Tailwind CSS, shadcn/ui, React Router e React Query, seguindo a estrutura do projeto de referência.

## 🚀 Configuração Inicial

- [ ] **Criar um novo projeto Vite**
  ```bash
  pnpm create vite@latest desafio-gestao -- --template react-ts
  cd desafio-gestao
  ```

- [ ] **Instalar dependências básicas**
  ```bash
  pnpm add @tanstack/react-query react-router-dom date-fns class-variance-authority clsx tailwind-merge lucide-react
  ```

## 🎨 Configuração do Tailwind CSS

- [ ] **Instalar o Tailwind CSS e suas dependências**
  ```bash
  pnpm add -D tailwindcss postcss autoprefixer
  pnpm dlx tailwindcss init -p
  ```

- [ ] **Configurar o `tailwind.config.ts`**
  - Criar o arquivo com as configurações de tema, cores e plugins
  - Configurar o dark mode
  - Adicionar fontes personalizadas (se necessário)

- [ ] **Configurar o arquivo CSS global**
  - Importar as diretivas do Tailwind no arquivo CSS principal
  - Definir variáveis de cores e estilos globais

## 🧩 shadcn/ui Setup

- [] **Inicializar o shadcn**
  ```bash
  pnpm dlx shadcn@latest init
  ```
  - Configuração concluída com TypeScript e CSS Variables

- [] **Componentes já adicionados**
  ```bash
  # Componentes básicos
  pnpm dlx shadcn@latest add button
  pnpm dlx shadcn@latest add dropdown-menu
  pnpm dlx shadcn@latest add form
  pnpm dlx shadcn@latest add input
  pnpm dlx shadcn@latest add label
  pnpm dlx shadcn@latest add select
  pnpm dlx shadcn@latest add separator
  pnpm dlx shadcn@latest add sheet
  pnpm dlx shadcn@latest add sidebar
  pnpm dlx shadcn@latest add skeleton
  pnpm dlx shadcn@latest add sonner
  pnpm dlx shadcn@latest add table
  pnpm dlx shadcn@latest add tooltip
  
  # Componentes adicionais
  pnpm dlx shadcn@latest add accordion
  pnpm dlx shadcn@latest add alert
  pnpm dlx shadcn@latest add alert-dialog
  pnpm dlx shadcn@latest add aspect-ratio
  pnpm dlx shadcn@latest add avatar
  pnpm dlx shadcn@latest add badge
  pnpm dlx shadcn@latest add breadcrumb
  pnpm dlx shadcn@latest add calendar
  pnpm dlx shadcn@latest add card
  pnpm dlx shadcn@latest add carousel
  pnpm dlx shadcn@latest add chart
  pnpm dlx shadcn@latest add checkbox
  pnpm dlx shadcn@latest add collapsible
  pnpm dlx shadcn@latest add command
  pnpm dlx shadcn@latest add context-menu
  pnpm dlx shadcn@latest add dialog
  pnpm dlx shadcn@latest add drawer
  pnpm dlx shadcn@latest add hover-card
  pnpm dlx shadcn@latest add input-otp
  pnpm dlx shadcn@latest add menubar
  pnpm dlx shadcn@latest add navigation-menu
  pnpm dlx shadcn@latest add pagination
  pnpm dlx shadcn@latest add popover
  pnpm dlx shadcn@latest add progress
  pnpm dlx shadcn@latest add radio-group
  pnpm dlx shadcn@latest add resizable
  pnpm dlx shadcn@latest add scroll-area
  pnpm dlx shadcn@latest add slider
  pnpm dlx shadcn@latest add switch
  pnpm dlx shadcn@latest add tabs
  pnpm dlx shadcn@latest add textarea
  pnpm dlx shadcn@latest add toast
  pnpm dlx shadcn@latest add toggle
  pnpm dlx shadcn@latest add toggle-group
  ```

- [ ] **Próximos passos**
  - [ ] Criar páginas e componentes da aplicação
  - [ ] Implementar autenticação
  - [ ] Configurar roteamento
  - [ ] Adicionar temas personalizados (se necessário)
  - [ ] Configurar testes
  pnpm dlx shadcn@latest add popover
  pnpm dlx shadcn@latest add progress
  pnpm dlx shadcn@latest add radio-group
  pnpm dlx shadcn@latest add resizable
  pnpm dlx shadcn@latest add scroll-area
  pnpm dlx shadcn@latest add slider
  pnpm dlx shadcn@latest add switch
  pnpm dlx shadcn@latest add tabs
  pnpm dlx shadcn@latest add textarea
  pnpm dlx shadcn@latest add toast
  pnpm dlx shadcn@latest add toggle
  pnpm dlx shadcn@latest add toggle-group
  pnpm dlx shadcn@latest add tooltip
  ```

## 🛣️ Configuração de Rotas

- [ ] **Configurar o React Router**
  - Criar o componente `RouterProvider`
  - Definir as rotas principais
  - Configurar rotas protegidas (se necessário)

- [ ] **Criar a estrutura de pastas**
  ```
  src/
  ├── components/    # Componentes reutilizáveis
  │   ├── ui/       # Componentes do shadcn/ui
  │   └── layout/   # Componentes de layout
  ├── pages/        # Páginas da aplicação
  ├── hooks/        # Custom hooks
  ├── lib/          # Utilitários e configurações
  │   ├── api/      # Configuração de API
  │   └── utils/    # Funções utilitárias
  ├── data/         # Dados estáticos
  ├── styles/       # Estilos globais
  └── types/        # Tipos TypeScript
  ```

## 🔄 Gerenciamento de Estado

- [ ] **Configurar o React Query**
  - Criar o `QueryClient`
  - Configurar o `QueryClientProvider`
  - Criar hooks personalizados para consultas e mutações

- [ ] **Configurar API Client**
  - Criar um cliente HTTP (Axios/fetch wrapper)
  - Configurar interceptores para autenticação
  - Definir tipos para as respostas da API

## 🧭 Navegação e Layout

- [ ] **Criar o componente Sidebar**
  - Implementar navegação
  - Adicionar itens de menu dinâmicos
  - Configurar estado recolhível

- [ ] **Criar o Layout principal**
  - Header com usuário e notificações
  - Container principal com rolagem
  - Footer (se necessário)

## 🎨 Tema e Estilização

- [ ] **Configurar tema escuro/claro**
  - Usar `next-themes` para gerenciamento de tema
  - Criar um provedor de tema personalizado
  - Adicionar botão de alternância de tema

- [ ] **Estilização consistente**
  - Definir variáveis CSS para cores e espaçamentos
  - Criar classes utilitárias personalizadas
  - Implementar breakpoints responsivos

## 🧪 Testes

- [ ] **Configurar ambiente de teste**
  ```bash
  pnpm add -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event
  ```

- [ ] **Criar testes para componentes**
  - Testes unitários para componentes críticos
  - Testes de integração para fluxos principais
  - Mocks para chamadas de API

## 🚀 Implantação

- [ ] **Configurar variáveis de ambiente**
  - Criar arquivos `.env` para diferentes ambientes
  - Configurar variáveis de API e configurações

- [ ] **Scripts de build**
  - Configurar build de produção
  - Otimizações de bundle
  - Geração de sitemap (se necessário)

## 📝 Documentação

- [ ] **Documentar componentes**
  - Adicionar JSDoc para funções e componentes
  - Criar exemplos de uso

- [ ] **README.md**
  - Instruções de instalação
  - Guia de desenvolvimento
  - Scripts disponíveis
  - Estrutura do projeto

## 🔄 CI/CD (Opcional)

- [ ] Configurar GitHub Actions
  - Linting e testes automatizados
  - Deploy automático em produção/staging
  - Verificação de tipos

## 📅 Próximos Passos

- [ ] Revisar e ajustar configurações
- [ ] Adicionar autenticação (se necessário)
- [ ] Implementar funcionalidades específicas do domínio
- [ ] Otimizar desempenho
- [ ] Adicionar analytics e monitoramento

## 🛠️ Comandos Úteis

- Desenvolvimento: `pnpm dev`
- Build: `pnpm build`
- Testes: `pnpm test`
- Lint: `pnpm lint`
- Formatação: `pnpm format`

## 📚 Recursos

- [Documentação do Vite](https://vitejs.dev/)
- [Documentação do React](https://react.dev/)
- [Documentação do Tailwind CSS](https://tailwindcss.com/)
- [Documentação do shadcn/ui](https://ui.shadcn.com/)
- [Documentação do React Query](https://tanstack.com/query/latest)
- [Documentação do React Router](https://reactrouter.com/)
