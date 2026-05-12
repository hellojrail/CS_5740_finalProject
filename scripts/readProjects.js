import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const inputPath = path.join(__dirname, '..', 'data', 'projects.json');
const outputPath = path.join(__dirname, '..', 'src', 'data', 'projects.generated.json');

const readProjects = async () => {
  try {
    const rawData = await readFile(inputPath, 'utf8');
    const projects = JSON.parse(rawData);

    console.log('Project Information:');
    projects.forEach((project, index) => {
      console.log(`\nProject ${index + 1}`);
      console.log(`Title: ${project.title}`);
      console.log(`Category: ${project.category}`);
      console.log(`Tools: ${project.tools.join(', ')}`);
      console.log(`Description: ${project.description}`);
      console.log(`Image: ${project.image}`);
    });

    await writeFile(outputPath, JSON.stringify(projects, null, 2));
    console.log('\nGenerated src/data/projects.generated.json');
  } catch (error) {
    console.error('Error reading projects.json:', error.message);
    process.exitCode = 1;
  }
};

readProjects();
