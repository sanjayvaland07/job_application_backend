const router = require('express').Router();
const { getAllJobs, getJobById, createJob } = require('../controller/job_application.controller');
const authMiddleware = require('../middleware/auth.middleware');


router.get('/jobs',authMiddleware, getAllJobs);
router.get('/jobs/:id',authMiddleware, getJobById);
router.post('/jobs',authMiddleware, createJob);

module.exports = router;