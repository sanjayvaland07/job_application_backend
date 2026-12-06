const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
    },
    userId: {
        type: String,
        required: true,
    },
    jobId: {
        type: String,
        required: true,
    },
    resume_url: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    }
})

const Applications = mongoose.model('Applications', applicationSchema);
module.exports = Applications;