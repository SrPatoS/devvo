import { useState } from 'react';

interface LoginCredentials {
  email: string;
  password: string;
}

interface User {
  id: string;
  name: string;
  email: string;
  token: string;
}

interface UseLoginResult {
  login: (credentials: LoginCredentials) => Promise<void>;
  isLoading: boolean;
  error: string | null;
  user: User | null;
}

export function useLogin(): UseLoginResult {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);

  const login = async ({ email, password }: LoginCredentials) => {
    setIsLoading(true);
    setError(null);

    try {
      // MOCK API: simula atraso e retorno
      await new Promise(resolve => setTimeout(resolve, 1500));

      if (email === 'teste@teste.com' && password === '123456') {
        const mockUser: User = {
          id: '1',
          name: 'Vinicius',
          email,
          token: 'fake-jwt-token',
        };
        setUser(mockUser);
      } else {
        throw new Error('Credenciais inválidas');
      }

    } catch (err: any) {
      setError(err.message || 'Erro desconhecido');
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  return { login, isLoading, error, user };
}
