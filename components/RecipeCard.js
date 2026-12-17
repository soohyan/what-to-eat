import Link from 'next/link';

export default function RecipeCard({ recipe }) {
    return (
    <article className="recipe-card">
        <Link
        href={`/recipes/${recipe.id}`}
        className="recipe-card-link"
        >
        <div className="recipe-emoji" aria-hidden="true">
            {recipe.emoji}
        </div>

        <div className="recipe-card-content">
            <div className="recipe-meta">
            <span className="category-badge">
                {recipe.category}
            </span>

            <span>⏱ {recipe.time}분</span>
            </div>

            <h2>{recipe.name}</h2>

            <p>{recipe.description}</p>

            <span className="detail-link-text">
            레시피 보기 →
            </span>
        </div>
        </Link>
    </article>
    );
}