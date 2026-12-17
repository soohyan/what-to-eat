import { apiClient } from '@/services/apiClient';

export const recipeApi = {
  /** 전체 레시피 목록을 조회해요. */
    getAll: (options) => apiClient.get('/api/recipes', options),
};