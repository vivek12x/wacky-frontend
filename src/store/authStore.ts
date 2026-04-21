import { create } from 'zustand';

interface AuthState {
    isAuthenticated: boolean;
}

export const useAuthStore = create<AuthState>(() => ({
    isAuthenticated: true, // No auth — always authenticated
}));
