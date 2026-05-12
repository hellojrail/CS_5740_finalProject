import express from 'express';
import { body, param, validationResult } from 'express-validator';
import mongoose from 'mongoose';
import Project from '../models/Project.js';

const router = express.Router();

const projectValidationRules = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required.')
    .isLength({ max: 100 })
    .withMessage('Title cannot be more than 100 characters.'),
  body('category')
    .trim()
    .notEmpty()
    .withMessage('Category is required.')
    .isLength({ max: 80 })
    .withMessage('Category cannot be more than 80 characters.'),
  body('tools')
    .isArray({ min: 1 })
    .withMessage('Tools must be a non-empty array.'),
  body('tools.*')
    .trim()
    .notEmpty()
    .withMessage('Each tool must be a non-empty value.'),
  body('description')
    .trim()
    .notEmpty()
    .withMessage('Description is required.')
    .isLength({ max: 600 })
    .withMessage('Description cannot be more than 600 characters.'),
  body('image')
    .trim()
    .notEmpty()
    .withMessage('Image path is required.'),
];

const validateProjectId = [
  param('id').custom((value) => {
    if (!mongoose.Types.ObjectId.isValid(value)) {
      throw new Error('Invalid project ID.');
    }
    return true;
  }),
];

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  next();
};

// READ all projects
router.get('/', async (req, res, next) => {
  try {
    const projects = await Project.find().sort({ createdAt: 1 });
    res.json(projects);
  } catch (error) {
    next(error);
  }
});

// READ one project
router.get('/:id', validateProjectId, handleValidationErrors, async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }

    res.json(project);
  } catch (error) {
    next(error);
  }
});

// CREATE a project
router.post('/', projectValidationRules, handleValidationErrors, async (req, res, next) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json({ success: true, project });
  } catch (error) {
    next(error);
  }
});

// UPDATE a project
router.put(
  '/:id',
  validateProjectId,
  projectValidationRules,
  handleValidationErrors,
  async (req, res, next) => {
    try {
      const updatedProject = await Project.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });

      if (!updatedProject) {
        return res.status(404).json({ success: false, message: 'Project not found.' });
      }

      res.json({ success: true, project: updatedProject });
    } catch (error) {
      next(error);
    }
  }
);

// DELETE a project
router.delete('/:id', validateProjectId, handleValidationErrors, async (req, res, next) => {
  try {
    const deletedProject = await Project.findByIdAndDelete(req.params.id);

    if (!deletedProject) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }

    res.json({ success: true, message: 'Project deleted successfully.' });
  } catch (error) {
    next(error);
  }
});

export default router;
