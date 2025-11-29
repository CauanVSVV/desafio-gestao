# Documentação de Componentes

Este documento fornece diretrizes para documentar componentes React usando JSDoc.

## Estrutura Básica de um Componente

```tsx
/**
 * Nome do Componente
 * 
 * @component
 * @example
 * ```tsx
 * <Componente 
 *   prop1="valor1"
 *   prop2={42}
 *   onClick={handleClick}
 * />
 * ```
 * 
 * @param {Object} props - As propriedades do componente
 * @param {string} props.prop1 - Descrição da prop1
 * @param {number} props.prop2 - Descrição da prop2
 * @param {Function} props.onClick - Função chamada quando o evento ocorre
 * @returns {JSX.Element} O componente renderizado
 */
const MeuComponente = ({ prop1, prop2, onClick }) => {
  // Implementação do componente
}

export default MeuComponente;
```

## Diretrizes para Documentação

### 1. Tipos de Propriedades

Use TypeScript para definir os tipos das props. Para props complexas, crie interfaces separadas.

```tsx
interface UserProfileProps {
  /** Nome completo do usuário */
  name: string;
  
  /** Idade do usuário */
  age: number;
  
  /** Se o usuário está ativo */
  isActive?: boolean;
  
  /** Função chamada quando o perfil é clicado */
  onClick?: () => void;
  
  /** Estilos personalizados */
  style?: React.CSSProperties;
}

/**
 * Exibe o perfil de um usuário
 * @component
 */
const UserProfile: React.FC<UserProfileProps> = ({ 
  name, 
  age, 
  isActive = false,
  onClick,
  style 
}) => {
  // Implementação
};
```

### 2. Componentes com Hooks

```tsx
/**
 * Hook personalizado para buscar dados do usuário
 * 
 * @param {string} userId - ID do usuário
 * @returns {Object} Dados e estado do usuário
 * @property {User | null} user - Dados do usuário
 * @property {boolean} isLoading - Se está carregando
 * @property {Error | null} error - Erro, se houver
 */
const useUser = (userId: string) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  // Implementação do hook
  
  return { user, isLoading, error };
};
```

### 3. Componentes de Contexto

```tsx
interface AuthContextType {
  /** Usuário autenticado */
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
