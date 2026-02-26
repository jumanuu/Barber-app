import mongoose from 'mongoose';

const workerSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  franchiseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Franchise',
    required: true
  },
  specialties: [{
    type: String,
    trim: true
  }],
  photo: {
    type: String,
    default: ''
  },
  studies: {
    type: String,
    default: ''
  },
  experience: {
    type: String,
    default: ''
  },
  schedule: {
    monday: { start: String, end: String, enabled: Boolean },
    tuesday: { start: String, end: String, enabled: Boolean },
    wednesday: { start: String, end: String, enabled: Boolean },
    thursday: { start: String, end: String, enabled: Boolean },
    friday: { start: String, end: String, enabled: Boolean },
    saturday: { start: String, end: String, enabled: Boolean },
    sunday: { start: String, end: String, enabled: Boolean }
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

const Worker = mongoose.model('Worker', workerSchema);

export default Worker;
