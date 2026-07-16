const express = require('express');
const router = express.Router();
const { applyForJob } = require('../controllers/applicationController');

// This handles POST requests to /api/applications
router.post('/', applyForJob);

module.exports = router;