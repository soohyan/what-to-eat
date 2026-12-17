'use client';

import { useEffect, useState } from 'react';
import RecipeCard from '@/components/RecipeCard';
import { recipeApi } from '@/services/recipeApi';

const categories = ['전체', '한식', '양식', '간편식', '간식'];

export default function RecipesPage() {
    const [recipes, setRecipes] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [retryCount, setRetryCount] = useState(0);

    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('전체');

    useEffect(() => {
    const controller = new AbortController();

    async function loadRecipes() {
        setIsLoading(true);
        setError('');

        try {
        const data = await recipeApi.getAll({
            signal: controller.signal,
        });

        if (!Array.isArray(data)) {
            throw new Error('레시피 데이터 형식이 올바르지 않아요.');
        }

        if (!controller.signal.aborted) {
            setRecipes(data);
        }
        } catch (err) {
        if (!controller.signal.aborted) {
            setError(
            err instanceof Error
                ? err.message
                : '레시피를 불러오지 못했어요.'
            );
        }
        } finally {
        if (!controller.signal.aborted) {
            setIsLoading(false);
        }
        }
    }

    loadRecipes();

    return () => {
        controller.abort();
    };
    }, [retryCount]);

    const filteredRecipes = recipes.filter((recipe) => {
    const matchesSearch = recipe.name
        .toLowerCase()
        .includes(search.trim().toLowerCase());

    const matchesCategory =
        category === '전체' || recipe.category === category;

    return matchesSearch && matchesCategory;
    });

    function resetFilters() {
    setSearch('');
    setCategory('전체');
    }

    function retryLoading() {
    setIsLoading(true);
    setError('');
    setRetryCount((count) => count + 1);
    }

    return (
    <section>
        <div className="page-heading">
        <span className="badge">RECIPES</span>
        <h1>레시피 둘러보기</h1>
        <p>오늘 만들고 싶은 요리를 찾아보세요.</p>
        </div>

        {isLoading ? (
        <div className="empty-state" role="status">
            <span className="empty-icon" aria-hidden="true">
            🍳
            </span>

            <h2>레시피를 불러오는 중이에요</h2>
            <p>잠시만 기다려주세요.</p>
        </div>
        ) : error ? (
        <div className="empty-state">
            <div role="alert">
            <span className="empty-icon" aria-hidden="true">
                ⚠️
            </span>

            <h2>레시피를 불러오지 못했어요</h2>
            <p>{error}</p>
            </div>

            <button
            type="button"
            className="primary-button reset-button"
            onClick={retryLoading}
            >
            다시 시도
            </button>
        </div>
        ) : recipes.length === 0 ? (
        <div className="empty-state">
            <span className="empty-icon" aria-hidden="true">
            🍽️
            </span>

            <h2>아직 등록된 레시피가 없어요</h2>
            <p>새로운 레시피가 등록되면 이곳에 표시됩니다.</p>
        </div>
        ) : (
        <>
            <div className="filter-panel">
            <label
                htmlFor="recipe-search"
                className="search-label"
            >
                요리 이름 검색
            </label>

            <input
                id="recipe-search"
                className="search-input"
                type="search"
                placeholder="예: 김치, 계란, 파스타"
                value={search}
                onChange={(event) =>
                setSearch(event.target.value)
                }
            />

            <div
                className="category-buttons"
                aria-label="음식 종류"
            >
                {categories.map((item) => (
                <button
                    key={item}
                    type="button"
                    className={
                    category === item
                        ? 'category-button active'
                        : 'category-button'
                    }
                    aria-pressed={category === item}
                    onClick={() => setCategory(item)}
                >
                    {item}
                </button>
                ))}
            </div>
            </div>

            <p className="result-count" role="status">
            총 <strong>{filteredRecipes.length}</strong>개의
            레시피
            </p>

            {filteredRecipes.length > 0 ? (
            <div className="recipe-grid">
                {filteredRecipes.map((recipe) => (
                <RecipeCard
                    key={recipe.id}
                    recipe={recipe}
                />
                ))}
            </div>
            ) : (
            <div className="empty-state">
                <span className="empty-icon" aria-hidden="true">
                🔍
                </span>

                <h2>검색 결과가 없어요</h2>
                <p>
                다른 검색어를 입력하거나 카테고리를 바꿔보세요.
                </p>

                <button
                type="button"
                className="primary-button reset-button"
                onClick={resetFilters}
                >
                전체 레시피 보기
                </button>
            </div>
            )}
        </>
        )}
    </section>
    );
}