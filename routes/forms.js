const express = require('express');
const Form = require('../models/Form');
const auth = require('../middleware/auth');
const router = express.Router();

// Create a new form
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, fields, styling } = req.body;
    const newForm = new Form({
      title,
      description,
      fields,
      styling,
      creator: req.user.id
    });
    const form = await newForm.save();
    res.status(201).json(form);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all forms for the admin
router.get('/', auth, async (req, res) => {
  try {
    const forms = await Form.find({ creator: req.user.id }).sort({ createdAt: -1 });
    res.json(forms);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get a single form (Public/Admin)
router.get('/:id', async (req, res) => {
  try {
    const form = await Form.findById(req.params.id);
    if (!form) return res.status(404).json({ message: 'Form not found' });
    res.json(form);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update a form
router.put('/:id', auth, async (req, res) => {
  try {
    const { title, description, fields, styling, isPublished } = req.body;
    let form = await Form.findById(req.params.id);
    if (!form) return res.status(404).json({ message: 'Form not found' });
    
    // Check ownership
    if (form.creator.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    form = await Form.findByIdAndUpdate(
      req.params.id,
      { $set: { title, description, fields, styling, isPublished } },
      { new: true }
    );
    res.json(form);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete a form
router.delete('/:id', auth, async (req, res) => {
  try {
    const form = await Form.findById(req.params.id);
    if (!form) return res.status(404).json({ message: 'Form not found' });

    if (form.creator.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await Form.findByIdAndDelete(req.params.id);
    res.json({ message: 'Form deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
