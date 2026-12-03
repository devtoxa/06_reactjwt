export async function fetchWithAuth(endpoint: string, options: RequestInit = {}) {
  //body 가 FormData 인지 확인
  const isFormData = options.body instanceof FormData

  //저장소에서 토큰 가져오기
  const token = typeof window !== 'undefined'
    ? localStorage.getItem('accessToken') : null;

  return fetch(endpoint, {
    ...options,
    headers: {
      //FormData가 아닐 때만 기본 Content-Type 지정 
      ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
      //토큰이 존재 하면 Authorization 헤더 추가
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    }
  })
}

export async function logoutApi() {
  return fetchWithAuth('/api/auth/logout',
    { method: 'POST' }
  )

}
export async function signupApi(payload: {
  name: string
  email: string
  password: string
}) {
  return fetchWithAuth('/api/auth/signup', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}