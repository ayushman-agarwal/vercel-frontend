const pdfParse = require('pdf-parse');
const generateInterviewReport = require("../services/ai.service");
const InterviewReportModel = require('../models/InterviewReport.model');

async function generateInterviewReportController(req, res) {
  try {
    const { selfDescription, jobDescription } = req.body;
    const resumeFile = req.file;

    if (!resumeFile || !selfDescription || !jobDescription) {
      return res.status(400).json({ message: 'Please provide resume (PDF), selfDescription, and jobDescription' });
    }
    if (selfDescription.length > 2000) {
      return res.status(400).json({ message: 'Self description must be under 2000 characters' });
    }
    if (jobDescription.length > 5000) {
      return res.status(400).json({ message: 'Job description must be under 5000 characters' });
    }

    const { text: resumeContent } = await pdfParse(resumeFile.buffer);

    if (!resumeContent || resumeContent.trim().length === 0) {
      return res.status(400).json({ message: 'Could not extract text from the PDF. Please upload a text-based PDF.' });
    }

    const interviewReport = await generateInterviewReport({
      resume: resumeContent,
      selfDescription,
      jobDescription
    });

    if (interviewReport.error) {
      return res.status(500).json({ message: interviewReport.error });
    }

    const newInterviewReport = await InterviewReportModel.create({
      user: req.user._id,
      jobDescription,
      selfDescription,
      resume: resumeContent,
      matchScore: interviewReport.matchScore,
      technicalQuestion: interviewReport.technicalQuestions,
      behaviouralQuestion: interviewReport.behavioralQuestions,
      skillGap: interviewReport.skillGaps,
      preparationPlan: interviewReport.preparationPlan,
    });

    return res.status(201).json({
      message: "Interview report generated successfully",
      interviewReport: newInterviewReport
    });
  } catch (error) {
    return res.status(500).json({ message: 'Server error generating report' });
  }
}

module.exports = { generateInterviewReportController };
