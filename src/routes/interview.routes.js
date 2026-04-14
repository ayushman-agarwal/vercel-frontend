const express = require('express');
const interviewRouter = express.Router();
const interviewController = require('../controllers/interview.controller');
const upload = require('../middlewares/file.middleware');

const { generateInterviewReportController } = require('../controllers/interview.controller');
const authMiddleware = require('../middlewares/auth.middleware');

/**
 * @route POST api/interview/generate-report
 * @desc Generate new interview report on the basis of user self description, resume pdf and job description
 * @access Private
 */
interviewRouter.post('/generate-report', authMiddleware.authUser, upload.single('resume'), interviewController.generateInterviewReportController);

module.exports = interviewRouter;
