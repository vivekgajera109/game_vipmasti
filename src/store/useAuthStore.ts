import { create } from 'zustand';
import { supabase } from '../utils/supabase';
import { User } from '@supabase/supabase-js';

interface AuthState {
    user: User | null;
    loading: boolean;
    authModalOpen: boolean;
    setUser: (user: User | null) => void;
    setLoading: (loading: boolean) => void;
    setAuthModalOpen: (open: boolean) => void;
    signOut: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    loading: true,
    authModalOpen: false,
    setUser: (user) => set({ user }),
    setLoading: (loading) => set({ loading }),
    setAuthModalOpen: (open) => set({ authModalOpen: open }),
    signOut: async () => {
        await supabase.auth.signOut();
        set({ user: null });
    },
}));

// Initialize auth session and listener
supabase.auth.getSession().then(({ data: { session } }) => {
    useAuthStore.getState().setUser(session?.user ?? null);
    useAuthStore.getState().setLoading(false);
});

supabase.auth.onAuthStateChange((_event, session) => {
    useAuthStore.getState().setUser(session?.user ?? null);
    useAuthStore.getState().setLoading(false);
});
