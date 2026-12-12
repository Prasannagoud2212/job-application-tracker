
const mongoose = require('mongoose');
const Application = require('../models/Application');

// Create application
async function createApplication(req, res) {
  try {
    const {
      companyName,
      jobRole,
      applicantName,
      appliedDate,
      status,
      notes
    } = req.body;

    if (!companyName || !companyName.trim()) {
      return res.status(400).json({ error: 'Company name cannot be empty' });
    }

    if (!jobRole || !jobRole.trim()) {
      return res.status(400).json({ error: 'Job role cannot be empty' });
    }

    if (!applicantName || !applicantName.trim()) {
      return res.status(400).json({ error: 'Applicant name cannot be empty' });
    }

    const application = new Application({
      user: req.user._id,
      companyName: companyName.trim(),
      jobRole: jobRole.trim(),
      applicantName: applicantName.trim(),
      appliedDate,
      status,
      notes
    });

    const saved = await application.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

// Get logged-in user's applications
async function getApplications(req, res) {
  try {
    const applications = await Application.find({
      user: req.user._id
    }).sort({ createdAt: -1 });

    res.json(applications);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// Get one application
async function getApplicationById(req, res) {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid application ID format' });
    }

    const application = await Application.findOne({
      _id: id,
      user: req.user._id
    });

    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    res.json(application);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// Update application
async function updateApplication(req, res) {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid application ID format' });
    }

    const allowedFields = [
      'companyName',
      'jobRole',
      'applicantName',
      'appliedDate',
      'status',
      'notes'
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    if (typeof updates.companyName === 'string') {
      updates.companyName = updates.companyName.trim();
    }

    if (typeof updates.jobRole === 'string') {
      updates.jobRole = updates.jobRole.trim();
    }

    if (typeof updates.applicantName === 'string') {
      updates.applicantName = updates.applicantName.trim();
    }

    const application = await Application.findOneAndUpdate(
      { _id: id, user: req.user._id },
      updates,
      { new: true, runValidators: true }
    );

    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    res.json(application);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

// Delete application
async function deleteApplication(req, res) {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid application ID format' });
    }

    const application = await Application.findOneAndDelete({
      _id: id,
      user: req.user._id
    });

    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    res.json({ message: 'Application deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = {
  createApplication,
  getApplications,
  getApplicationById,
  updateApplication,
  deleteApplication
};
