const Jobs = require('../models/jobs.model');
const uuid = require('uuid');

const getAllJobs = async (req, res) => {
    try {
        const jobs = await Jobs.find();
        res.status(200).json(jobs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getJobById = async (req, res) => {
    try{
        const job = await jobs.findById(req.params.id);
        if(!job){
            return res.status(404).json({ message: 'Job not found' });
        }
        res.status(200).json(job);
    }
    catch(error){
        res.status(500).json({ message: error.message });
    }
};

const createJob = async (req, res) => {
    try{
        const {title } = req.body;
        const newJob = new Jobs({
            id : uuid.v4(),
            title,
        });
        await newJob.save();
        res.status(201).json(newJob);
    }catch(error){
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAllJobs,
    getJobById,
    createJob
};