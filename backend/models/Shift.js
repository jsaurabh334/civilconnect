const mongoose = require('mongoose');

const ShiftSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  notes: { type: String },
  status: { type: String, enum: ['open','in_progress','completed','cancelled'], default: 'open' },
}, { timestamps: true });

module.exports = mongoose.model('Shift', ShiftSchema);
