import api from './auth.js'

export const advancedAiApi = {
  queryRag: (data) => api.post('/ai/rag/query', data),
  generateLearningPath: (data) => api.post('/ai/learning-path', data),
  adaptiveStep: (data) => api.post('/ai/adaptive/step', data),
  analyzeDelivery: (data) => api.post('/ai/delivery/analyze', data),
  sanitizeGuardrails: (data) => api.post('/ai/guardrails/sanitize', data),
  explainScore: (data) => api.post('/ai/scoring/explain', data),
  getFairnessReport: () => api.get('/ai/scoring/fairness'),
  rankCandidates: (data) => api.post('/ai/recruiter/rank', data),
  deleteMyData: () => api.delete('/ai/privacy/my-data'),
}

export default advancedAiApi
