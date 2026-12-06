const multer = require('multer');
const cloudinary = require('./cloudinary');
const {CloudinaryStorage} = require('multer-storage-cloudinary');

const storage = new CloudinaryStorage({
    cloudinary,
    params: {
        folder: 'resume',
        resource_type: 'auto',
        allowed_formats: ['pdf', 'doc', 'docx'],
    },
});



const upload = multer({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB
    },
});

module.exports = upload;