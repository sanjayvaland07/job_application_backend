const router = require('express').Router();
const { getAllJobs, getJobById, createJob, createJobApplication } = require('../controller/job_application.controller');
const authMiddleware = require('../middleware/auth.middleware');
const upload = require('../config/multer');
const cloudinary = require('../config/cloudinary');


router.get('/jobs', authMiddleware, getAllJobs);
router.get('/jobs/:id', authMiddleware, getJobById);
router.post('/jobs', authMiddleware, createJob);

//job application routes
router.post('/job-application', authMiddleware, upload.single("resume"), createJobApplication);

router.get('/test-cloudinary', async (req, res) => {
    try {
        const result = await cloudinary.uploader.upload(
            "https://res.cloudinary.com/demo/image/upload/sample.jpg",
            { folder: "resume", resource_type: "image" }
        );
        res.status(200).json({ message: "Cloudinary is working fine" })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: error.message });
    }
})

module.exports = router;