const express = require('express');
const Response = require('../models/Response');
const Form = require('../models/Form');
const auth = require('../middleware/auth');
const router = express.Router();

// Submit a form response
router.post('/:formId', async (req, res) => {
  try {
    const { answers } = req.body;
    const form = await Form.findById(req.params.formId);
    if (!form) return res.status(404).json({ message: 'Form not found' });

    const newResponse = new Response({
      formId: req.params.formId,
      answers
    });
    const response = await newResponse.save();
    res.status(201).json(response);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all responses for a specific form (Admin only)
router.get('/:formId', auth, async (req, res) => {
  try {
    const form = await Form.findById(req.params.formId);
    if (!form) return res.status(404).json({ message: 'Form not found' });

    if (form.creator.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    const responses = await Response.find({ formId: req.params.formId }).sort({ submittedAt: -1 });
    res.json(responses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
