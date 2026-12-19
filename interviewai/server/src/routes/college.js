const express = require('express')
const {
  getCollegeOverview,
  updateCollegeProfile,
  getStudents,
  uploadRoster,
  getSampleCsvTemplate,
  getDrives,
  createDrive,
  getDriveDetails,
  getCollegeAnalytics,
  exportRecruiterList,
  submitDriveMock,
  getStudentAssignedDrives
} = require('../controllers/collegeController')
const { authenticateToken } = require('../middleware/auth')

const router = express.Router()

// College Overview & Profile (authenticated)
router.get('/overview', authenticateToken, getCollegeOverview)
router.put('/profile', authenticateToken, updateCollegeProfile)

// Student Database & Roster
router.get('/students', authenticateToken, getStudents)
router.post('/students/upload', authenticateToken, uploadRoster)
router.get('/sample-csv', getSampleCsvTemplate)

// Mock Drives
router.get('/drives', authenticateToken, getDrives)
router.post('/drives', authenticateToken, createDrive)
router.get('/drives/:driveId', authenticateToken, getDriveDetails)

// Institutional Analytics
router.get('/analytics', authenticateToken, getCollegeAnalytics)

// Recruiter Export (supports Authorization header or ?token= query param)
router.get('/export-recruiter', authenticateToken, exportRecruiterList)

// Student Drive Actions
router.post('/submit-mock', authenticateToken, submitDriveMock)
router.get('/student-assigned-drives', authenticateToken, getStudentAssignedDrives)

module.exports = router
