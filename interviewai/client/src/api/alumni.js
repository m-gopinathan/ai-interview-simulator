import api from './auth.js'

export const alumniApi = {
  onboardProfile: (data) => api.post('/alumni/profile', data),
  verifyProfile: (id, data) => api.patch(`/alumni/${id}/verify`, data),
  getDirectory: (params) => api.get('/alumni/directory', { params }),
  matchMentors: (data) => api.post('/alumni/match', data),
  publishSlot: (data) => api.post('/alumni/slots', data),
  listSlots: (params) => api.get('/alumni/slots', { params }),
  bookSlot: (id, data) => api.post(`/alumni/slots/${id}/book`, data),
  submitScorecard: (data) => api.post('/alumni/scorecard', data),
  submitExperience: (data) => api.post('/alumni/experiences', data),
  moderateExperience: (id, data) => api.patch(`/alumni/experiences/${id}/moderate`, data),
  listExperiences: (params) => api.get('/alumni/experiences', { params }),
  postReferral: (data) => api.post('/alumni/referrals', data),
  listReferrals: (params) => api.get('/alumni/referrals', { params }),
  applyForReferral: (id, data) => api.post(`/alumni/referrals/${id}/apply`, data),
  getOutcomes: () => api.get('/alumni/analytics/outcomes'),
}

export default alumniApi
