import api from './auth.js'

export const campusApi = {
  importRosterCsv: (data) => api.post('/campus/onboard/csv', data),
  verifyStudent: (id, data) => api.patch(`/campus/students/${id}/verify`, data),
  createDrive: (data) => api.post('/campus/drives', data),
  listDrives: (params) => api.get('/campus/drives', { params }),
  getEligibleDrives: () => api.get('/campus/drives/eligible'),
  applyForDrive: (id, data) => api.post(`/campus/drives/${id}/apply`, data),
  getApplications: (params) => api.get('/campus/applications', { params }),
  updateApplicationStage: (id, data) => api.patch(`/campus/applications/${id}/stage`, data),
  getCohortAnalytics: (params) => api.get('/campus/analytics/cohort', { params }),
  createAssignment: (data) => api.post('/campus/assignments', data),
  listAssignments: (params) => api.get('/campus/assignments', { params }),
  testAtsMatch: (data) => api.post('/campus/ats/match', data),
}

export default campusApi
