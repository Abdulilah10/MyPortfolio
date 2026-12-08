const express = require('express');
const router = express.Router();

const referencesController = require('../controllers/reference');
const auth = require('../middleware/auth');

// GET all references
router.get('/', referencesController.getReferences);

// GET reference by ID
router.get('/:id', referencesController.getReferenceById);

// POST new reference
router.post('/', auth, referencesController.addReference);

// PUT update reference
router.put('/:id', auth, referencesController.updateReference);

// DELETE reference
router.delete('/:id', auth, referencesController.deleteReference);

module.exports = router;