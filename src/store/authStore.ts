import { create } from 'zustand';
import { persist, devtools } from 'zustand/middleware';

export interface User {
  username: string;
  role: 'admin' | 'user';
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (credentials: { username: string }) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  devtools(
    persist(
      (set) => ({
        user: null,
        isAuthenticated: false,
        login: (credentials) => {
          const mockUser: User = {
            username: credentials.username || 'admin',
            role: credentials.username === 'admin' ? 'admin' : 'user',
          };
          set({ user: mockUser, isAuthenticated: true });
        },
        logout: () => {
          set({ user: null, isAuthenticated: false });
        },
      }),
      {
        name: 'app_auth_store',
      }
    ),
    { name: 'AuthStore' }
  )
);
