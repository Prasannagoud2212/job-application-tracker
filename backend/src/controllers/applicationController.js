const Application = require('../models/Application');

/**
 * createApplication – POST /api/applications
 * Creates a new job application.
 */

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
      return res.status(400).json({
        error: 'Company name cannot be empty'
      });
    }

    if (!jobRole || !jobRole.trim()) {
      return res.status(400).json({
        error: 'Job role cannot be empty'
      });
    }

    if (!applicantName || !applicantName.trim()) {
      return res.status(400).json({
        error: 'Applicant name cannot be empty'
      });
    }

    const application = new Application({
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


/**
 * getApplications – GET /api/applications
 * Retrieves all job applications.
 */
async function getApplications(req, res) {
  try {
    const applications = await Application.find().sort({ createdAt: -1 });
    res.json(applications);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

/**
 * getApplicationById – GET /api/applications/:id
 * Retrieves one application by ID.
 */
async function getApplicationById(req, res) {
  try {
    const { id } = req.params;
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ error: 'Invalid application ID format' });
    }
    const application = await Application.findById(id);
    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }
    res.json(application);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

/**
 * updateApplication – PUT /api/applications/:id
 * Updates an existing application by ID.
 */
async function updateApplication(req, res) {
  try {
    const { id } = req.params;
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ error: 'Invalid application ID format' });
    }
    const application = await Application.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    });
    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }
    res.json(application);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

/**
 * deleteApplication – DELETE /api/applications/:id
 * Deletes an application by ID.
 */
async function deleteApplication(req, res) {
  try {
    const { id } = req.params;
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ error: 'Invalid application ID format' });
    }
    const application = await Application.findByIdAndDelete(id);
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
