# Guia para Criação do Projeto semelhante ao finan-as-estoque-hub

## 📋 Visão Geral
Este guia detalha os passos necessários para configurar um projeto React com TypeScript, Vite, Tailwind CSS, shadcn/ui, React Router e React Query, seguindo a estrutura do projeto de referência.

## 🚀 Configuração Inicial

- [X] **Criar um novo projeto Vite**
  ```bash
  pnpm create vite@latest desafio-gestao -- --template react-ts
  cd desafio-gestao
  ```

- [X] **Instalar dependências básicas**
  ```bash
  pnpm add @tanstack/react-query react-router-dom date-fns class-variance-authority clsx tailwind-merge lucide-react
  ```

## 🎨 Configuração do Tailwind CSS

- [X] **Instalar o Tailwind CSS e suas dependências**
  ```bash
  pnpm add -D tailwindcss postcss autoprefixer
  pnpm dlx tailwindcss init -p
  ```

- [X] **Configurar o `tailwind.config.ts`**
  - Criar o arquivo com as configurações de tema, cores e plugins
  - Configurar o dark mode
  - Adicionar fontes personalizadas (se necessário)

- [X] **Configurar o arquivo CSS global**
  - Importar as diretivas do Tailwind no arquivo CSS principal
  - Definir variáveis de cores e estilos globais

## 🧩 shadcn/ui Setup

- [X] **Inicializar o shadcn**
  ```bash
  pnpm dlx shadcn@latest init
  ```
  - Configuração concluída com TypeScript e CSS Variables

- [X] **Componentes já adicionados**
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
  pnpm dlx shandcn@latest add badge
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

## 🛣️ Configuração de Rotas

- [X] **Configurar o React Router**
  - Criar o componente `BrowserRouter`
  - Definir as rotas principais
  - Rotas protegidas não são necessárias

## 🔄 Gerenciamento de Estado

- [X] **Configurar o React Query**
  - Criar o `QueryClient`
  - Configurar o `QueryClientProvider`
  - Criar hooks personalizados para consultas e mutações

## 🧭 Navegação e Layout

- [X] **Criar o componente Sidebar**
  - [X] Implementar navegação
  - [X] Adicionar itens de menu dinâmicos
  - [X] Configurar estado recolhível

- [X] **Criar o Layout principal**
  - [X] Header com botão para recolher/expandir sidebar
  - [X] Container principal com rolagem

## 🎨 Tema e Estilização

- [X] **Configurar tema escuro/claro**
  - [X] Usar `next-themes` para gerenciamento de tema
  - [X] Criar um provedor de tema personalizado
  - [X] Adicionar botão de alternância de tema

- [X] **Estilização consistente**
  - [X] Definir variáveis CSS para cores e espaçamentos
  - [X] Criar classes utilitárias personalizadas
  - [X] Implementar breakpoints responsivos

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

- [X] **Configurar variáveis de ambiente**
  - [X] Criar arquivos `.env` para diferentes ambientes
  - [X] Configurar variáveis de API e configurações

- [X] **Scripts de build**
  - [X] Configuração avançada do Vite para produção
  - [X] Otimizações de bundle com code-splitting
  - [X] Geração de sitemap automática
  - [X] Compactação Gzip e Brotli
  - [X] Configuração de PWA (Progressive Web App)
  - [X] Suporte a navegadores antigos com @vitejs/plugin-legacy
  - [X] Scripts adicionais para análise de bundle

## 📝 Documentação

- [ ] **Documentar componentes**
  - Adicionar JSDoc para funções e componentes
  - Criar exemplos de uso

- [ ] **README.md**
  - Instruções de instalação
  - Guia de desenvolvimento
  - Scripts disponíveis
  - Estrutura do projeto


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
