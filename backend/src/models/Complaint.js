import mongoose from 'mongoose';

const complaintSchema = new mongoose.Schema({
  complaintId: {
    type: String,
    required: true,
    unique: true,
  },
  submittedAt: {
    type: Date,
    default: Date.now,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
  },
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  company: {
    type: String,
    required: true,
  },
  issue: {
    type: String,
    required: true,
  },
  amount: {
    type: Number,
    default: 0,
  },
  incidentDate: {
    type: String,
    default: null,
  },
  suggestedLaws: [String],
  lawsDetected: {
    type: Number,
    default: 0,
  },
  aiAnalysis: {
    summary: String,
    legalStrength: {
      type: String,
      enum: ['Strong', 'Moderate', 'Weak', null],
    },
    applicableLaws: [{
      name: String,
      section: String,
      relevance: String,
    }],
    recommendedActions: [String],
    forumToApproach: String,
    timeLimit: String,
  },
  hasAIAnalysis: {
    type: Boolean,
    default: false,
  },
  complaintText: {
    type: String,
  }
}, { timestamps: true });

const Complaint = mongoose.model('Complaint', complaintSchema);

export default Complaint;
