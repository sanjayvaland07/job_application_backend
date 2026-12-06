const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
    },
    title:{
        type: String,
        required: true,
    },
    createdAt:{
        type: Date,
        default: Date.now,
    }
})

const Jobs = mongoose.model('Jobs', jobSchema);
module.exports = Jobs;