const mongoose = require('mongoose');

const fieldSchema = new mongoose.Schema({
  id: { type: String, required: true },
  type: { 
    type: String, 
    required: true, 
    enum: ['text', 'textarea', 'number', 'email', 'select', 'radio', 'checkbox', 'date'] 
  },
  label: { type: String, required: true },
  placeholder: { type: String },
  required: { type: Boolean, default: false },
  options: [{ type: String }], // For select, radio, checkbox
});

const stylingSchema = new mongoose.Schema({
  primaryColor: { type: String, default: '#3b82f6' },
  backgroundColor: { type: String, default: '#ffffff' },
  textColor: { type: String, default: '#1f2937' },
  buttonText: { type: String, default: 'Submit' },
  fontFamily: { type: String, default: 'Inter, sans-serif' }
});

const formSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  fields: [fieldSchema],
  styling: { type: stylingSchema, default: () => ({}) },
  creator: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isPublished: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Form', formSchema);
