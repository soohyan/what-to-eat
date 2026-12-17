'use client';

import Link from 'next/link';
import RecipeCard from '@/components/RecipeCard';
import FavoriteButton from '@/components/FavoriteButton';
import { useFavorites } from '@/contexts/FavoritesContext';
import { recipes } from '@/data/recipes';

export default function FavoritesPage() {
    const {
    favoriteIds,
    isLoaded,
    storageError,
    } = useFavorites();

    const favoriteRecipes = recipes.filter((recipe) =>
    favoriteIds.includes(recipe.id)
    );

    return (
    <section>
        <div className="page-heading">
        <span className="badge">FAVORITES</span>
        <h1>찜한 레시피</h1>
        <p>다음에 만들고 싶은 요리를 모아보세요.</p>
        </div>

        {storageError && (
        <p className="storage-message" role="status">
            {storageError}
        </p>
        )}

        {!isLoaded ? (
        <p role="status">찜 목록을 불러오는 중이에요…</p>
        ) : favoriteRecipes.length > 0 ? (
        <>
            <p className="result-count" role="status">
            총 <strong>{favoriteRecipes.length}</strong>개의
            찜한 레시피
            </p>

            <div className="recipe-grid">
            {favoriteRecipes.map((recipe) => (
                <div
                key={recipe.id}
                className="favorite-item"
                >
                <RecipeCard recipe={recipe} />

                <FavoriteButton recipeId={recipe.id} />
                </div>
            ))}
            </div>
        </>
        ) : (
        <div className="empty-state">
            <span className="empty-icon" aria-hidden="true">
            🤍
            </span>

            <h2>아직 찜한 레시피가 없어요</h2>
            <p>마음에 드는 요리를 찾아 찜해보세요.</p>

            <Link href="/recipes" className="primary-button">
            레시피 둘러보기
            </Link>
        </div>
        )}
    </section>
    );
}