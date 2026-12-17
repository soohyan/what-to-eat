import Link from 'next/link';
import { notFound } from 'next/navigation';
import { recipes } from '@/data/recipes';
import FavoriteButton from '@/components/FavoriteButton';

export default async function RecipeDetailPage({ params }) {
    const { id } = await params;

    const recipe = recipes.find(
    (item) => item.id === Number(id)
    );

    if (!recipe) {
    notFound();
    }

    return (
    <article className="recipe-detail">
        <Link href="/recipes" className="back-link">
        ← 레시피 목록으로
        </Link>

        <header className="detail-header">
        <div className="detail-emoji" aria-hidden="true">
            {recipe.emoji}
        </div>

        <div>
            <span className="category-badge">
            {recipe.category}
            </span>

            <h1>{recipe.name}</h1>

            <p className="detail-description">
            {recipe.description}
            </p>

            <p className="detail-time">
            ⏱ 예상 조리 시간: {recipe.time}분
            </p>


            <FavoriteButton recipeId={recipe.id} />
        </div>
        </header>

        <div className="detail-grid">
        <section className="detail-panel">
            <h2>🥬 준비 재료</h2>

            <ul className="ingredient-list">
            {recipe.ingredients.map((ingredient) => (
                <li key={ingredient}>
                {ingredient}
                </li>
            ))}
            </ul>
        </section>

        <section className="detail-panel">
            <h2>🍳 조리 순서</h2>

            <ol className="step-list">
            {recipe.steps.map((step) => (
                <li key={step}>
                {step}
                </li>
            ))}
            </ol>
        </section>
        </div>
    </article>
    );
}