import api from './auth.js'

export const copilotApi = {
  chat: (message, confirmation = null) => api.post('/copilot/chat', { message, confirmation }),
}

export default copilotApi
