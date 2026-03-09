import { create } from 'zustand';
import { getRemoteFavorites, syncFavorites as apiSyncFavorites } from '../utils/gameSync';

interface FavoriteState {
    favorites: string[];
    loading: boolean;
    loadFavorites: (userId?: string | null) => Promise<void>;
    toggleFavorite: (id: string | number, title: string, userId?: string | null) => Promise<void>;
}

export const useFavoriteStore = create<FavoriteState>((set, get) => ({
    favorites: JSON.parse(localStorage.getItem("favorites") || "[]"),
    loading: false,
    loadFavorites: async (userId) => {
        set({ loading: true });
        if (userId) {
            const { data } = await getRemoteFavorites(userId);
            if (data) {
                set({ favorites: data, loading: false });
                localStorage.setItem("favorites", JSON.stringify(data));
            } else {
                set({ loading: false });
            }
        } else {
            const stored = JSON.parse(localStorage.getItem("favorites") || "[]");
            set({ favorites: stored, loading: false });
        }
    },
    toggleFavorite: async (id, title = "", userId) => {
        const idStr = String(id);
        const { favorites } = get();

        // Optimistic Update
        const isCurrentlyFav = favorites.includes(idStr);
        const updated = isCurrentlyFav
            ? favorites.filter(f => f !== idStr)
            : [...favorites, idStr];

        set({ favorites: updated });
        localStorage.setItem("favorites", JSON.stringify(updated));

        // Background Sync if user is logged in
        if (userId) {
            try {
                await apiSyncFavorites(userId, id, title);
            } catch (error) {
                console.error("Failed to sync favorite:", error);
            }
        }
    },
}));
