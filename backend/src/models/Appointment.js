import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  workerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Worker',
    required: true
  },
  franchiseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Franchise',
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  time: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'completed', 'cancelled'],
    default: 'pending'
  },
  service: {
    type: String,
    trim: true,
    default: 'Corte de cabello'
  },
  notes: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

appointmentSchema.index({ workerId: 1, date: 1, time: 1 });

const Appointment = mongoose.model('Appointment', appointmentSchema);

export default Appointment;
