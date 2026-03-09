/**
 * Generates deterministic but seemingly random "realistic" stats for games.
 * Using a simple hash of the game ID ensures the same game always shows the same stats.
 */
export const getGameStats = (gameId: string | number) => {
    const idStr = String(gameId);

    // Simple hash function
    let hash = 0;
    for (let i = 0; i < idStr.length; i++) {
        hash = (hash << 5) - hash + idStr.charCodeAt(i);
        hash |= 0; // Convert to 32bit integer
    }

    const absHash = Math.abs(hash);

    // Rating: Range between 3.8 and 5.0
    const ratingBase = (absHash % 13) / 10; // 0.0 to 1.2
    const rating = (3.8 + ratingBase).toFixed(1);

    // Player Count: Range between 1,000 and 50,000
    const playerCount = 1000 + (absHash % 49000);
    const formattedPlayers = new Intl.NumberFormat().format(playerCount);

    // Stars string (for rendering)
    const starCount = Math.round(parseFloat(rating));
    const stars = "⭐".repeat(starCount) + "⬜".repeat(Math.max(0, 5 - starCount));

    return {
        rating,
        players: formattedPlayers,
        stars
    };
};
