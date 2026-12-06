const router = require('express').Router();
const { getAllJobs, getJobById, createJob, createJobApplication,getAllApplications } = require('../controller/job_application.controller');
const authMiddleware = require('../middleware/auth.middleware');
const upload = require('../config/multer');
const cloudinary = require('../config/cloudinary');


router.get('/jobs', authMiddleware, getAllJobs);
router.get('/jobs/:id', authMiddleware, getJobById);
router.post('/jobs', authMiddleware, createJob);

//job application routes
router.post('/job-application', authMiddleware, upload.single("resume"), createJobApplication);
router.get('/job-applications', authMiddleware, getAllApplications);


module.exports = router;