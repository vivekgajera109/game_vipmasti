import { supabase } from './supabase';

export const syncFavorites = async (userId: string, gameId: string | number, title: string) => {
    // 1. Check if already exists
    const { data, error: fetchError } = await supabase
        .from('favorites')
        .select('*')
        .eq('user_id', userId)
        .eq('game_id', String(gameId))
        .single();

    if (fetchError && fetchError.code !== 'PGRST116') return { error: fetchError };

    if (data) {
        // Remove if exists
        const { error } = await supabase
            .from('favorites')
            .delete()
            .eq('user_id', userId)
            .eq('game_id', String(gameId));
        return { action: 'removed', error };
    } else {
        // Add if not exists
        const { error } = await supabase
            .from('favorites')
            .insert([{ user_id: userId, game_id: String(gameId), game_title: title }]);
        return { action: 'added', error };
    }
};

export const getRemoteFavorites = async (userId: string) => {
    const { data, error } = await supabase
        .from('favorites')
        .select('game_id')
        .eq('user_id', userId);

    return { data: data?.map(f => f.game_id) || [], error };
};
