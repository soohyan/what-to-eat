export const apiClient = {
  /** 서버에서 JSON 데이터를 조회해요. */
    async get(path, { signal } = {}) {
    const response = await fetch(path, {
        signal,
        cache: 'no-store',
    });

    if (!response.ok) {
        throw new Error(
        `데이터 요청에 실패했어요. (상태 코드: ${response.status})`
        );
    }

    return response.json();
    },
};