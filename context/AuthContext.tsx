import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiFetch, setApiSessionId } from '../lib/api';

interface User {
  id: string;
  email: string;
  fullName: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  sessionId: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  register: (data: any) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initial load - check for existing session (e.g. from storage)
    // For now, just finish loading
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    const result = await apiFetch<{ user: User; sessionId: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    if (result.ok && result.data) {
      const { user, sessionId } = result.data;
      setUser(user);
      setSessionId(sessionId);
      setApiSessionId(sessionId);
      return { ok: true };
    }

    return { ok: false, error: result.error };
  };

  const register = async (data: any) => {
    const result = await apiFetch<{ sessionId: string }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });

    if (result.ok && result.data) {
      setSessionId(result.data.sessionId);
      setApiSessionId(result.data.sessionId);
      await refreshProfile();
      return { ok: true };
    }

    return { ok: false, error: result.error };
  };

  const logout = () => {
    setUser(null);
    setSessionId(null);
    setApiSessionId(null);
  };

  const refreshProfile = async () => {
    const result = await apiFetch<User>('/auth/me');
    if (result.ok && result.data) {
      setUser(result.data);
    } else if (result.status === 401) {
      logout();
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        sessionId,
        isLoading,
        login,
        register,
        logout,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
