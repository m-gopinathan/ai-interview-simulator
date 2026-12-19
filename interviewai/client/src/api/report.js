import api from './auth.js'

export const reportApi = {
  getHistory: () => api.get('/report/history'),
  generate: (sessionId, data = {}) => api.post(`/interviews/${sessionId}/reports`, data),
}
