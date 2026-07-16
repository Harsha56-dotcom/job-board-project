const db = require('../config/db');

// CREATE NEW APPLICATION
const applyForJob = async (req, res) => {
    try {
        const { job_id, applicant_name, applicant_email, resume_link } = req.body;
        
        const query = 'INSERT INTO applications (job_id, applicant_name, applicant_email, resume_link) VALUES (?, ?, ?, ?)';
        await db.query(query, [job_id, applicant_name, applicant_email, resume_link]);
        
        res.status(201).json({ message: 'Application submitted successfully!' });
    } catch (error) {
        console.error("Database error:", error);
        res.status(500).json({ message: 'Error submitting application', error });
    }
};

module.exports = { applyForJob };