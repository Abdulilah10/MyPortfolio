const express = require('express');
const router = express.Router();

const servicesController = require('../controllers/services');
const auth = require('../middleware/auth');

// GET all services
router.get('/', servicesController.getServices);

// GET service by ID
router.get('/:id', servicesController.getServiceById);

// POST new service
router.post('/', auth, servicesController.addService);

// PUT update service
router.put('/:id', auth, servicesController.updateService);

// DELETE service
router.delete('/:id', auth, servicesController.deleteService);

module.exports = router;