const API_BASE = import.meta.env.VITE_API_BASE || ''

export async function http(path, { method = 'GET', body, token } = {}) {
  const headers = {}
  if (body) headers['Content-Type'] = 'application/json'
  if (token) headers.Authorization = `Bearer ${token}`

  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  })

  if (!response.ok) {
    const text = await response.text()
    throw new Error(text || `Request failed with status ${response.status}`)
  }

  const contentType = response.headers.get('content-type') || ''
  if (contentType.includes('application/json')) return response.json()
  return response.text()
}

export async function registerUser(payload) {
  return http('/api/auth/register', {
    method: 'POST',
    body: payload,
  })
}

export async function loginUser(payload) {
  return http('/api/auth/login', {
    method: 'POST',
    body: payload,
  })
}

export async function createQuiz({ category, numQ, title, token }) {
  const query = new URLSearchParams({
    category,
    numQ: String(numQ),
    title,
  })
  return http(`/quiz/create?${query.toString()}`, {
    method: 'POST',
    token,
  })
}

export async function getQuizQuestions(id, token) {
  return http(`/quiz/get/${id}`, {
    token,
  })
}

export async function submitQuiz(id, responses, token) {
  return http(`/quiz/submit/${id}`, {
    method: 'POST',
    body: responses,
    token,
  })
}
