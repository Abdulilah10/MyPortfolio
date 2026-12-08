const express = require('express');
const router = express.Router();

const projectsController = require('../controllers/projects');
const auth = require('../middleware/auth');

// GET all projects
router.get('/', projectsController.getProjects);

// GET project by ID
router.get('/:id', projectsController.getProjectById);

// POST new project
router.post('/', auth, projectsController.addProject);

// PUT update project
router.put('/:id', auth, projectsController.updateProject);

// DELETE project
router.delete('/:id', auth, projectsController.deleteProject);

module.exports = router;