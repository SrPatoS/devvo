import { useState } from 'react';
import * as SecureStore from 'expo-secure-store';
import api from "@/libs/axios";

interface LoginCredentials {
  email: string;
  password: string;
}

interface UseLoginResult {
  login: (credentials: LoginCredentials) => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

export function useLogin(): UseLoginResult {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async ({ email, password }: LoginCredentials) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await api.post('/auth/login', { email, password });
      const { token, refreshToken } = response.data.data;

      await SecureStore.setItemAsync('token', token);
      await SecureStore.setItemAsync('refreshToken', refreshToken);
      console.log(token)

    } catch (err: any) {
      if (err.response) {
        const serverErrors = err.response.data?.errors;
        if (serverErrors && serverErrors.length > 0) {
          setError(serverErrors[0].message);
        } else {
          setError(err.response.data?.message || 'Erro desconhecido do servidor');
        }
      } else if (err.request) {
        console.log('Erro request:', err.request);
        setError('Sem resposta do servidor');
      } else {
        console.log('Erro mensagem:', err.message);
        setError(err.message || 'Erro desconhecido');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return { login, isLoading, error };
}
