import api from './auth.js'

export const auditApi = {
  getLogs: (params) => api.get('/audit/logs', { params }),
}

export default auditApi
