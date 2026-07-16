const db = require('../config/db');

// 1. GET ALL JOBS (Read)
const getAllJobs = async (req, res) => {
    try {
        const [jobs] = await db.query('SELECT * FROM jobs ORDER BY created_at DESC');
        res.status(200).json(jobs);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching jobs', error });
    }
};

// 2. GET SINGLE JOB (Read One)
const getJobById = async (req, res) => {
    try {
        const { id } = req.params;
        const [job] = await db.query('SELECT * FROM jobs WHERE id = ?', [id]);
        
        if (job.length === 0) return res.status(404).json({ message: 'Job not found' });
        res.status(200).json(job[0]);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching job details', error });
    }
};

// 3. CREATE JOB (Create)
const createJob = async (req, res) => {
    try {
        const { title, company, type, location, salary, description } = req.body;
        const query = 'INSERT INTO jobs (title, company, type, location, salary, description) VALUES (?, ?, ?, ?, ?, ?)';
        const [result] = await db.query(query, [title, company, type, location, salary, description]);
        
        res.status(201).json({ message: 'Job created successfully!', id: result.insertId });
    } catch (error) {
        res.status(500).json({ message: 'Error creating job', error });
    }
};

// 4. UPDATE JOB (Update)
const updateJob = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, company, type, location, salary, description } = req.body;
        const query = 'UPDATE jobs SET title=?, company=?, type=?, location=?, salary=?, description=? WHERE id=?';
        
        await db.query(query, [title, company, type, location, salary, description, id]);
        res.status(200).json({ message: 'Job updated successfully!' });
    } catch (error) {
        res.status(500).json({ message: 'Error updating job', error });
    }
};

// 5. DELETE JOB (Delete)
const deleteJob = async (req, res) => {
    try {
        const { id } = req.params;
        await db.query('DELETE FROM jobs WHERE id = ?', [id]);
        res.status(200).json({ message: 'Job deleted successfully!' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting job', error });
    }
};

module.exports = { getAllJobs, getJobById, createJob, updateJob, deleteJob };