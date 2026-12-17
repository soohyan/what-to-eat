'use client';

import {
    createContext,
    useContext,
    useEffect,
    useState,
} from 'react';

const FavoritesContext = createContext(null);

const STORAGE_KEY = 'what-to-eat-favorites';

export function FavoritesProvider({ children }) {
    const [favoriteIds, setFavoriteIds] = useState([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const [storageError, setStorageError] = useState('');

    useEffect(() => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (saved !== null) {
        const parsed = JSON.parse(saved);

        if (
            !Array.isArray(parsed) ||
            !parsed.every((id) => Number.isInteger(id))
        ) {
            throw new Error('저장된 찜 목록 형식이 올바르지 않습니다.');
        }

        setFavoriteIds([...new Set(parsed)]);
        }
    } catch {
        setStorageError(
        '저장된 찜 목록을 읽지 못했어요. 이번에 찜한 내용은 저장되지 않을 수 있어요.'
        );
    } finally {
        setIsLoaded(true);
    }
    }, []);

    useEffect(() => {
    // 저장된 목록을 읽기 전에 빈 배열로 덮어쓰는 일을 방지해요.
    if (!isLoaded || storageError) {
        return;
    }

    try {
        localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(favoriteIds)
        );
    } catch {
        setStorageError(
        '브라우저에 찜 목록을 저장하지 못했어요. 새로고침하면 변경 내용이 사라질 수 있어요.'
        );
    }
    }, [favoriteIds, isLoaded, storageError]);

    function toggleFavorite(recipeId) {
    if (!isLoaded) {
        return;
    }

    setFavoriteIds((previousIds) =>
        previousIds.includes(recipeId)
        ? previousIds.filter((id) => id !== recipeId)
        : [...previousIds, recipeId]
    );
    }

    return (
    <FavoritesContext.Provider
        value={{
        favoriteIds,
        toggleFavorite,
        isLoaded,
        storageError,
        }}
    >
        {children}
    </FavoritesContext.Provider>
    );
}

export function useFavorites() {
    const context = useContext(FavoritesContext);

    if (context === null) {
    throw new Error(
        'useFavorites는 FavoritesProvider 안에서 사용해야 합니다.'
    );
    }

    return context;
}