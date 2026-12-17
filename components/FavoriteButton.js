'use client';

import { useFavorites } from '@/contexts/FavoritesContext';

export default function FavoriteButton({ recipeId }) {
    const {
    favoriteIds,
    toggleFavorite,
    isLoaded,
    storageError,
    } = useFavorites();

    const isFavorite = favoriteIds.includes(recipeId);

    return (
    <div className="favorite-control">
        <button
        type="button"
        className={
            isFavorite
            ? 'favorite-button is-favorite'
            : 'favorite-button'
        }
        disabled={!isLoaded}
        aria-pressed={isFavorite}
        onClick={() => toggleFavorite(recipeId)}
        >
        {!isLoaded
            ? '찜 목록 확인 중…'
            : isFavorite
            ? '♥ 찜 해제'
            : '♡ 찜하기'}
        </button>

        {storageError && (
        <p className="storage-message" role="status">
            {storageError}
        </p>
        )}
    </div>
    );
}