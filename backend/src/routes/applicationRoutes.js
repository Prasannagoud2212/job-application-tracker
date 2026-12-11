const express = require('express');
const router = express.Router();

const {
  createApplication,
  getApplications,
  getApplicationById,
  updateApplication,
  deleteApplication
} = require('../controllers/applicationController');

/**
 * POST /          – createApplication
 * GET  /          – getApplications
 * GET  /:id       – getApplicationById
 * PUT  /:id       – updateApplication
 * DELETE /:id     – deleteApplication
 */
router.post('/', createApplication);
router.get('/', getApplications);
router.get('/:id', getApplicationById);
router.put('/:id', updateApplication);
router.delete('/:id', deleteApplication);

module.exports = router;