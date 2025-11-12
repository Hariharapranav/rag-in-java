const API_BASE_URL = '/api'

interface UploadResponse {
  id?: number | string
  message?: string
  title?: string
  error?: string
}

export const uploadPDF = async (formData: FormData): Promise<UploadResponse> => {
  const response = await fetch(`${API_BASE_URL}/upload`, {
    method: 'POST',
    body: formData,
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || 'Upload failed')
  }

  return data
}

export const addURL = async (url: string): Promise<UploadResponse> => {
  const response = await fetch(`${API_BASE_URL}/add-url`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ url }),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || 'Failed to add URL')
  }

  return data
}

export const askQuestion = async (query: string): Promise<string> => {
  const response = await fetch(`${API_BASE_URL}/ask?query=${encodeURIComponent(query)}`, {
    method: 'GET',
  })

  if (!response.ok) {
    throw new Error('Failed to get answer')
  }

  return await response.text()
}
