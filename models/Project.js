import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required.'],
      trim: true,
      maxlength: [100, 'Project title cannot be more than 100 characters.'],
    },
    category: {
      type: String,
      required: [true, 'Project category is required.'],
      trim: true,
      maxlength: [80, 'Project category cannot be more than 80 characters.'],
    },
    tools: {
      type: [String],
      required: [true, 'At least one project tool is required.'],
      validate: {
        validator: (tools) => Array.isArray(tools) && tools.length > 0,
        message: 'At least one project tool is required.',
      },
    },
    description: {
      type: String,
      required: [true, 'Project description is required.'],
      trim: true,
      maxlength: [600, 'Project description cannot be more than 600 characters.'],
    },
    image: {
      type: String,
      required: [true, 'Project image path is required.'],
      trim: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Project', projectSchema);
