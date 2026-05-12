import 'dotenv/config';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mongoose from 'mongoose';
import Project from '../models/Project.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const seedProjects = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error('Missing MONGODB_URI in .env file.');
    }

    await mongoose.connect(process.env.MONGODB_URI);

    const projectsPath = path.join(__dirname, '..', 'data', 'projects.json');
    const projectsData = await fs.readFile(projectsPath, 'utf-8');
    const projects = JSON.parse(projectsData);

    await Project.deleteMany({});
    await Project.insertMany(projects);

    console.log(`Seeded ${projects.length} projects into MongoDB.`);
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('Error seeding projects:', error.message);
    await mongoose.disconnect();
    process.exit(1);
  }
};

seedProjects();
