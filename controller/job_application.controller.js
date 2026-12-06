const Jobs = require('../models/jobs.model');
const Applications = require("../models/applications.model")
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
        const job = await Jobs.findById(req.params.id);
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

const createJobApplication = async (req, res) => {
    try{
        console.log(req.user)
        const {job_id} = req.body;
        const newApplication = new Applications({
            id : uuid.v4(),
            userId: req.user.id,
            jobId: job_id,
            resume_url : req.file.path,
        });
        await newApplication.save();
        res.status(201).json(newApplication);
    }catch(error){
        res.status(500).json({ message: error.message });
    }
}

const getAllApplications = async (req, res) => {
    try{
        const applications = await Applications.find();
        res.status(200).json(applications);
    }catch(error){
        res.status(500).json({ message: error.message });
    }
}

module.exports = {
    getAllJobs,
    getJobById,
    createJob,
    createJobApplication,
    getAllApplications
};