import Link from 'next/link';

export default function RecipeNotFound() {
    return (
    <section className="empty-state">
        <span className="empty-icon" aria-hidden="true">
        🍽️
        </span>

        <h1>레시피를 찾을 수 없어요</h1>

        <p>
        주소가 올바른지 확인하거나 다른 레시피를 찾아보세요.
        </p>

        <Link href="/recipes" className="primary-button">
        레시피 목록으로
        </Link>
    </section>
    );
}