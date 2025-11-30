# Documentação de Componentes

## Componentes Principais

### 1. Comissao
**Arquivo:** \`src/pages/Comissao.tsx\`  
**Descrição:** Exibe o cálculo de comissão por vendedor.

**Props:**
- Não recebe props

**Exemplo de Uso:**
\`\`\`tsx
<Comissao />
\`\`\`

### 2. Juros
**Arquivo:** \`src/pages/Juros.tsx\`  
**Descrição:** Calculadora de juros diários.

**Props:**
- Não recebe props

**Exemplo de Uso:**
\`\`\`tsx
<Juros />
\`\`\`

## Hooks Personalizados

### useComissao
**Arquivo:** \`src/hooks/useComissao.ts\`  
**Descrição:** Lógica de cálculo de comissão.

**Retorno:**
- \`calcularComissao(valor: number): number\` - Calcula o valor da comissão

### useJuros
**Arquivo:** \`src/hooks/useJuros.ts\`  
**Descrição:** Lógica de cálculo de juros.

**Retorno:**
- \`calcularJuros(valor: number, diasAtraso: number): number\` - Calcula juros

## Utilitários

### formatadores.ts
**Arquivo:** \`src/lib/formatadores.ts\`  
**Funções:**
- \`formatarMoeda(valor: number): string\` - Formata número para moeda BRL
- \`formatarData(data: Date): string\` - Formata data para formato legível

## Estrutura de Dados

### Venda
\`\`\`typescript
interface Venda {
  vendedor: string;
  valor: number;
  data: Date;
}
\`\`\`

### ResultadoComissao
\`\`\`typescript
interface ResultadoComissao {
  vendedor: string;
  totalVendido: number;
  comissaoTotal: number;
  taxaMedia: number;
}
\`\`\`

## Padrões de Desenvolvimento

### Convenções de Nomenclatura
- Componentes: PascalCase (\`MeuComponente.tsx\`)
- Hooks: useNomeDoHook (\`useComissao.ts\`)
- Utilitários: camelCase (\`formatadores.ts\`)

### Estilização
- Use classes do Tailwind CSS
- Para estilos complexos, use \`@apply\` no arquivo CSS global
- Mantenha a consistência com o design system existente

## Testes

### Estrutura de Pastas
\`\`\`
src/
  test/
    components/    # Testes de componentes
    utils/         # Testes de utilitários
    __mocks__/     # Mocks para testes
\`\`\`

### Executando Testes
\`\`\`bash
# Executar todos os testes
pnpm test

# Executar testes específicos
pnpm test NomeDoTeste

# Gerar relatório de cobertura
pnpm test:coverage
\`\`\`
  user: User | null;
  
  /** Função de login */
  login: (email: string, password: string) => Promise<void>;
  
  /** Função de logout */
  logout: () => void;
}

/**
 * Contexto de autenticação
 * 
 * @see {@link AuthProvider} para o provedor do contexto
 */
const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * Provedor de autenticação
 * 
 * @component
 * @example
 * ```tsx
 * <AuthProvider>
 *   <App />
 * </AuthProvider>
 * ```
 */
const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Implementação do provedor
};
```

### 4. Componentes de Página

```tsx
/**
 * Página de perfil do usuário
 * 
 * @component
 * @example
 * ```tsx
 * <UserProfilePage />
 * ```
 * 
 * @returns {JSX.Element} A página de perfil do usuário
 */
const UserProfilePage = () => {
  // Implementação da página
};
```

## Boas Práticas

1. **Documente todas as props** - Inclua tipo e descrição
2. **Use exemplos** - Mostre como usar o componente
3. **Documente callbacks** - Explique quando são chamados e com quais parâmetros
4. **Mantenha a documentação atualizada** - Atualize a documentação ao alterar o componente
5. **Use TypeScript** - Aproveite a tipagem estática para melhor documentação

## Gerando Documentação

Para gerar documentação automaticamente, você pode configurar o TypeDoc no futuro. Por enquanto, mantenha a documentação atualizada manualmente seguindo as diretrizes deste documento.
