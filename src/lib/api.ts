// fetchWithAuth는 API 요청을 보낼 때 인증 토큰과 적절한 헤더를 자동으로 붙여 주는 fetch 래퍼 함수입니다.
export async function fetchWithAuth(endpoint: string, options: RequestInit = {}) {
    const isFormData = options.body instanceof FormData
    const token = typeof window !== 'undefined' ? localStorage.getItem('') : null;
    return fetch(endpoint, {
        ...options,
        headers: {
            ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...options.headers,
        }
    })
}