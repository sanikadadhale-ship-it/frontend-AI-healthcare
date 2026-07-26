import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, ApiConfig } from '../types';
import { mockUser } from '../utils/mockData';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, pass: string, role?: 'patient' | 'doctor') => Promise<{ success: boolean; error?: string }>;
  register: (name: string, email: string, pass: string, role?: 'patient' | 'doctor') => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateProfile: (updatedData: Partial<User>) => void;
  apiConfig: ApiConfig;
  updateApiConfig: (config: Partial<ApiConfig>) => void;
  testFastApiConnection: () => Promise<{ success: boolean; message: string }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Helper to generate a client-side JWT auth token
function generateAuthToken(userPayload: User): string {
  try {
    const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const payload = btoa(
      JSON.stringify({
        sub: userPayload.id,
        email: userPayload.email,
        name: userPayload.name,
        role: userPayload.role || 'patient',
        iat: Math.floor(Date.now() / 1000),
        exp: Math.floor(Date.now() / 1000) + 7 * 24 * 60 * 60, // 7 days expiration
      })
    );
    const signature = btoa(`medimind_sig_${userPayload.id}_${Date.now()}`);
    return `${header}.${payload}.${signature}`;
  } catch {
    return `medimind_token_${Date.now()}`;
  }
}

function parseAndValidateToken(tokenStr: string): boolean {
  if (!tokenStr) return false;
  try {
    const parts = tokenStr.split('.');
    if (parts.length !== 3) return false;
    const payload = JSON.parse(atob(parts[1]));
    if (payload.exp && payload.exp * 1000 < Date.now()) {
      return false; // Expired session
    }
    return true;
  } catch {
    return false;
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => {
    const savedToken = localStorage.getItem('medimind_auth_token');
    if (savedToken && parseAndValidateToken(savedToken)) {
      return savedToken;
    }
    return null;
  });

  const [user, setUser] = useState<User | null>(() => {
    const savedToken = localStorage.getItem('medimind_auth_token');
    const savedUser = localStorage.getItem('medimind_user');
    if (savedToken && savedUser && parseAndValidateToken(savedToken)) {
      try {
        return JSON.parse(savedUser);
      } catch {
        return null;
      }
    }
    // Clean up stale session if token missing/invalid
    localStorage.removeItem('medimind_auth_token');
    localStorage.removeItem('medimind_user');
    return null; // Unauthenticated by default so Login page opens first
  });

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [apiConfig, setApiConfig] = useState<ApiConfig>(() => {
    const savedConfig = localStorage.getItem('medimind_api_config');
    if (savedConfig) {
      try {
        return JSON.parse(savedConfig);
      } catch {
        // ignore
      }
    }
    return {
      useFastApi: false,
      fastApiBaseUrl: 'http://localhost:8000',
      status: 'mock_mode',
    };
  });

  useEffect(() => {
    if (user && token) {
      localStorage.setItem('medimind_user', JSON.stringify(user));
      localStorage.setItem('medimind_auth_token', token);
    } else {
      localStorage.removeItem('medimind_user');
      localStorage.removeItem('medimind_auth_token');
    }
  }, [user, token]);

  useEffect(() => {
    localStorage.setItem('medimind_api_config', JSON.stringify(apiConfig));
  }, [apiConfig]);

  const login = async (email: string, pass: string, role: 'patient' | 'doctor' = 'patient') => {
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      if (!email || !pass) {
        setIsLoading(false);
        return { success: false, error: 'Please enter both email and password.' };
      }
      const isDoc = role === 'doctor' || email.includes('dr.') || email.includes('doctor');
      const newUser: User = {
        ...mockUser,
        email: email,
        name: isDoc ? (email.includes('dr.') ? 'Dr. Sarah Jenkins' : `Dr. ${email.split('@')[0]}`) : (email.split('@')[0].replace('.', ' ') || 'Alex Morgan'),
        role: isDoc ? 'doctor' : 'patient',
        avatar: isDoc
          ? 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=250&q=80'
          : mockUser.avatar,
      };

      const jwtToken = generateAuthToken(newUser);
      setToken(jwtToken);
      setUser(newUser);
      setIsLoading(false);
      return { success: true };
    } catch {
      setIsLoading(false);
      return { success: false, error: 'Failed to authenticate. Please try again.' };
    }
  };

  const register = async (name: string, email: string, pass: string, role: 'patient' | 'doctor' = 'patient') => {
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      if (!name || !email || !pass) {
        setIsLoading(false);
        return { success: false, error: 'All fields are required for registration.' };
      }
      const newUser: User = {
        id: `usr_${Date.now()}`,
        name: name,
        email: email,
        role: role,
        avatar: role === 'doctor'
          ? 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=250&q=80'
          : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=250&q=80',
        bloodType: 'A+',
        age: 28,
        gender: 'Not specified',
        heightCm: 172,
        weightKg: 68,
        allergies: [],
        chronicConditions: [],
      };

      const jwtToken = generateAuthToken(newUser);
      setToken(jwtToken);
      setUser(newUser);
      setIsLoading(false);
      return { success: true };
    } catch {
      setIsLoading(false);
      return { success: false, error: 'Registration failed.' };
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('medimind_auth_token');
    localStorage.removeItem('medimind_user');
  };

  const updateProfile = (updatedData: Partial<User>) => {
    setUser((prev) => (prev ? { ...prev, ...updatedData } : null));
  };

  const updateApiConfig = (newConfig: Partial<ApiConfig>) => {
    setApiConfig((prev) => ({ ...prev, ...newConfig }));
  };

  const testFastApiConnection = async (): Promise<{ success: boolean; message: string }> => {
    try {
      const response = await fetch(`${apiConfig.fastApiBaseUrl}/health`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });
      if (response.ok) {
        updateApiConfig({ status: 'connected', useFastApi: true });
        return { success: true, message: 'FastAPI Backend connected successfully!' };
      } else {
        updateApiConfig({ status: 'disconnected' });
        return { success: false, message: `FastAPI server returned status ${response.status}` };
      }
    } catch {
      updateApiConfig({ status: 'mock_mode' });
      return {
        success: false,
        message: 'Could not connect to FastAPI server. Running in Intelligent Gemini / Mock Mode.',
      };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user && !!token,
        isLoading,
        login,
        register,
        logout,
        updateProfile,
        apiConfig,
        updateApiConfig,
        testFastApiConnection,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

