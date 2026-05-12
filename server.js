import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { body, validationResult } from 'express-validator';
import mongoose from 'mongoose';
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import projectRoutes from './routes/projectRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

const messagesPath = path.join(__dirname, 'data', 'contact-messages.json');
const publicPath = path.join(__dirname, 'public');
const distPath = path.join(__dirname, 'dist');
const distIndexPath = path.join(distPath, 'index.html');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/public', express.static(publicPath));
app.use('/images', express.static(path.join(publicPath, 'images')));

const upload = multer({ dest: path.join(publicPath, 'uploads') });

const connectToMongoDB = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      console.warn('MONGODB_URI is missing. Add it to .env locally or as an environment variable on Render.');
      return;
    }
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB with Mongoose.');
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
  }
};

connectToMongoDB();

app.get('/api', (req, res) => {
  res.json({ success: true, message: "Express + MongoDB API for Jerel's React ePortfolio is running." });
});

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is running.',
    mongoStatus: mongoose.connection.readyState === 1 ? 'connected' : 'not connected',
  });
});

app.use('/api/projects', projectRoutes);

app.post(
  '/api/contact',
  [
    body('name').trim().escape().notEmpty().withMessage('Name is required.'),
    body('email').trim().normalizeEmail().isEmail().withMessage('A valid email is required.'),
    body('message')
      .trim()
      .escape()
      .notEmpty()
      .withMessage('Message is required.')
      .isLength({ min: 10 })
      .withMessage('Message must be at least 10 characters long.'),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
      }
      const contactMessage = {
        name: req.body.name,
        email: req.body.email,
        message: req.body.message,
        submittedAt: new Date().toISOString(),
      };
      let previousMessages = [];
      try {
        const existingData = await fs.readFile(messagesPath, 'utf-8');
        previousMessages = JSON.parse(existingData);
      } catch {
        previousMessages = [];
      }
      previousMessages.push(contactMessage);
      await fs.writeFile(messagesPath, JSON.stringify(previousMessages, null, 2));
      return res.status(201).json({
        success: true,
        message: 'Contact message received and validated successfully.',
        data: contactMessage,
      });
    } catch (error) {
      next(error);
    }
  }
);

app.post('/api/upload', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded.' });
  return res.status(201).json({ success: true, message: 'File uploaded successfully.', file: req.file });
});

app.use('/api', (req, res) => {
  res.status(404).json({ success: false, message: 'API route not found.' });
});

// Production deployment: serve the Vite React build from /dist.
// Render runs `npm run build` before `npm start`, which creates this folder.
if (fsSync.existsSync(distIndexPath)) {
  app.use(express.static(distPath));
  app.get('*', (req, res) => res.sendFile(distIndexPath));
} else {
  app.get('/', (req, res) => {
    res.send("Express + MongoDB backend is running. Build the React app with 'npm run build' to serve the full ePortfolio from this server.");
  });
}

app.use((err, req, res, next) => {
  console.error(err);
  if (err.name === 'ValidationError') return res.status(400).json({ success: false, message: err.message });
  res.status(500).json({ success: false, message: 'Something went wrong on the server.' });
});

app.listen(PORT, () => console.log(`Express server running on port ${PORT}`));
