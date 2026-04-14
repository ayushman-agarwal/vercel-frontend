const mongoose = require ('mongoose');

/**
 * job description schema : String
 * resume text : String
 * Self Description : String
 * 
 * matchScore : Number
 * 
 * Technical Question : [{
 *   question : String,
 *   answer : String,
 *   intention : String
 * }]
 * 
 * Behavioural Question : [{
 *  question : String,
*   answer : String,
*   intention : String}]

 * Skill Gap : [{
 *  skill : String,
 *  severity : {type : String,
 *  enum : ["low", "medium", "high"]    
 * }
 * }]
 * Prepration plan : [{
 *   day : Number,
 *   Focus : String
 *   tasks : [String]
 * }]
 */


const technicalQuestionSchema = new mongoose.Schema({
    question : {
        type : String,
        required : [true, 'Technical question is required']
    },
    answer : {
        type : String,
        required : [true, 'Answer to technical question is required']
    },
    intention : {
        type : String,
        required : [true, 'Intention behind technical question is required']
    }
}, {   
        _id : false
    })

const behaviouralQuestionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: [true, 'Behavioural question is required']
    },
    answer: {
        type: String,
        required: [true, 'Answer to behavioural question is required']
    },
    intention: {
        type: String,
        required: [true, 'Intention behind behavioural question is required']
    }
}, {
    _id: false
});

const skillGapSchema = new mongoose.Schema({
    skill : {
        type : String,
        required : [true, 'Skill gap is required']
    },
    severity : {
        type : String,
        enum : ["low", "medium", "high"],
        required : [true, 'Severity of skill gap is required']
    }
}, {   
        _id : false
    })

const preparationPlanSchema = new mongoose.Schema({
    day : {
        type : Number,
        required : [true, 'Day number in preparation plan is required']
    },
    focus : {
        type : String,
        required : [true, 'Focus area for preparation plan is required']
    },
    tasks : [{
        type : String,
        required : [true, 'Task in preparation plan is required']
    }]
}, {   
        _id : false
    })
 

const interviewReportSchema = new mongoose.Schema({
    jobDescription: {
        type: String,
        required: [true, 'Job description is required']
    },
    resume : {
        type: String,
    },
    selfDescription : {
        type: String,
    },
    matchScore : {
        type: Number,
        min : 0,
        max : 100
    }, 
    technicalQuestion : [technicalQuestionSchema],
    behaviouralQuestion : [behaviouralQuestionSchema],
    skillGap : [skillGapSchema],
    preparationPlan : [preparationPlanSchema],
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User'
    }
}, {
    timestamps : true
})

const InterviewReport = mongoose.model('InterviewReport', interviewReportSchema);

module.exports = InterviewReport;