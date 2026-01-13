const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// ========== MONGODB ATLAS CONNECTION ==========
const MONGODB_URI = 'mongodb+srv://khalid:khalid123@cluster0.e6gmkpo.mongodb.net/quiz_system?retryWrites=true&w=majority';

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));
db.once('open', () => {
  console.log('✅ Connected to MongoDB Atlas successfully!');
  console.log(`Database: ${mongoose.connection.name}`);
});

// ========== MONGODB SCHEMAS ==========

// Question Schema
const questionSchema = new mongoose.Schema({
  id: String,
  question: String,
  options: [String],
  correctAnswer: Number,
  explanation: String,
  category: String,
  difficulty: String,
  points: { type: Number, default: 10 },
  isCustom: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

// Result Schema
const resultSchema = new mongoose.Schema({
  studentInfo: {
    name: String,
    rollNumber: String,
    batch: String,
    course: String
  },
  score: Number,
  totalQuestions: Number,
  totalPoints: Number,
  percentage: Number,
  correctAnswers: Number,
  incorrectAnswers: Number,
  unattempted: Number,
  timeTaken: Number,
  date: { type: Date, default: Date.now },
  course: String,
  selectedAnswers: Object,
  randomizedQuestions: [String],
  config: Object
});

// Attempt Schema
const attemptSchema = new mongoose.Schema({
  rollNumber: String,
  course: String,
  date: { type: Date, default: Date.now }
});

// Config Schema
const configSchema = new mongoose.Schema({
  passingPercentage: { type: Number, default: 60 },
  timeLimit: { type: Number, default: 1800 },
  showTimer: { type: Boolean, default: true },
  randomizeQuestions: { type: Boolean, default: true },
  showResultsImmediately: { type: Boolean, default: false },
  enableAntiCheating: { type: Boolean, default: true },
  questionsPerQuiz: { type: Number, default: 20 },
  updatedAt: { type: Date, default: Date.now }
});

// Create Models
const Question = mongoose.model('Question', questionSchema);
const Result = mongoose.model('Result', resultSchema);
const Attempt = mongoose.model('Attempt', attemptSchema);
const Config = mongoose.model('Config', configSchema);

// ========== INITIALIZE DEFAULT DATA ==========
async function initializeDefaultData() {
  try {
    // Check if config exists
    const configCount = await Config.countDocuments();
    if (configCount === 0) {
      await Config.create({
        passingPercentage: 60,
        timeLimit: 1800,
        showTimer: true,
        randomizeQuestions: true,
        showResultsImmediately: false,
        enableAntiCheating: true,
        questionsPerQuiz: 20
      });
      console.log('✅ Default config created');
    }

    // ========== IMPORTANT: DEFAULT QUESTIONS ADD NAHI KARNA ==========
    // Yeh part COMMENT KARDO ya HATA DO
    // Sirf config create karo, questions nahi
    // ================================================================
    
  } catch (error) {
    console.error('Error initializing default data:', error);
  }
}

// ========== API ROUTES ==========

// 1. HEALTH CHECK
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date(),
    mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    database: mongoose.connection.name
  });
});

// 2. QUESTIONS ENDPOINTS

// Get all questions
app.get('/api/quiz/questions', async (req, res) => {
  try {
    const questions = await Question.find().sort({ createdAt: -1 });
    res.json(questions);
  } catch (error) {
    console.error('Error fetching questions:', error);
    res.status(500).json({ error: 'Failed to fetch questions' });
  }
});

// Get questions by category
app.get('/api/quiz/questions/category/:category', async (req, res) => {
  try {
    const category = req.params.category;
    const questions = await Question.find({ category: category });
    res.json(questions);
  } catch (error) {
    console.error('Error fetching questions by category:', error);
    res.status(500).json({ error: 'Failed to fetch questions' });
  }
});

// Add new question
app.post('/api/quiz/questions', async (req, res) => {
  try {
    const questionData = {
      ...req.body,
      id: Date.now().toString(),
      isCustom: true // IMPORTANT: Always mark as custom
    };
    
    const newQuestion = new Question(questionData);
    await newQuestion.save();
    
    res.status(201).json(newQuestion);
  } catch (error) {
    console.error('Error adding question:', error);
    res.status(500).json({ error: 'Failed to add question' });
  }
});

// Update question
app.put('/api/quiz/questions/:id', async (req, res) => {
  try {
    const questionId = req.params.id;
    const updatedQuestion = await Question.findOneAndUpdate(
      { id: questionId },
      { ...req.body, isCustom: true }, // Always mark as custom
      { new: true }
    );
    
    if (!updatedQuestion) {
      return res.status(404).json({ error: 'Question not found' });
    }
    
    res.json(updatedQuestion);
  } catch (error) {
    console.error('Error updating question:', error);
    res.status(500).json({ error: 'Failed to update question' });
  }
});

// Delete question
app.delete('/api/quiz/questions/:id', async (req, res) => {
  try {
    const questionId = req.params.id;
    const deletedQuestion = await Question.findOneAndDelete({ id: questionId });
    
    if (!deletedQuestion) {
      return res.status(404).json({ error: 'Question not found' });
    }
    
    res.json({ message: 'Question deleted successfully' });
  } catch (error) {
    console.error('Error deleting question:', error);
    res.status(500).json({ error: 'Failed to delete question' });
  }
});

// Bulk delete questions
app.delete('/api/quiz/questions/bulk', async (req, res) => {
  try {
    const { ids } = req.body;
    
    if (!Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ error: 'Question IDs array is required' });
    }
    
    const result = await Question.deleteMany({ id: { $in: ids } });
    res.json({
      message: `Deleted ${result.deletedCount} questions successfully`,
      deletedCount: result.deletedCount
    });
  } catch (error) {
    console.error('Error bulk deleting questions:', error);
    res.status(500).json({ error: 'Failed to delete questions' });
  }
});

// Bulk add questions
app.post('/api/quiz/questions/bulk', async (req, res) => {
  try {
    const questions = req.body;
    
    if (!Array.isArray(questions) || questions.length === 0) {
      return res.status(400).json({ error: 'Questions array is required' });
    }
    
    // Add custom flag and IDs
    const questionsToAdd = questions.map(q => ({
      ...q,
      id: q.id || Date.now().toString() + Math.random().toString(36).substr(2, 9),
      isCustom: true,
      createdAt: new Date()
    }));
    
    const result = await Question.insertMany(questionsToAdd);
    res.status(201).json({
      message: `Added ${result.length} questions successfully`,
      count: result.length
    });
  } catch (error) {
    console.error('Error bulk adding questions:', error);
    res.status(500).json({ error: 'Failed to add questions' });
  }
});

// Get question categories
app.get('/api/quiz/categories', async (req, res) => {
  try {
    const categories = await Question.distinct('category');
    res.json(categories);
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

// 3. RESULTS ENDPOINTS

// Save quiz result
app.post('/api/quiz/results', async (req, res) => {
  try {
    const resultData = req.body;
    const newResult = new Result(resultData);
    await newResult.save();
    
    res.status(201).json(newResult);
  } catch (error) {
    console.error('Error saving result:', error);
    res.status(500).json({ error: 'Failed to save result' });
  }
});

// Get all results
app.get('/api/quiz/results', async (req, res) => {
  try {
    const results = await Result.find().sort({ date: -1 });
    res.json(results);
  } catch (error) {
    console.error('Error fetching results:', error);
    res.status(500).json({ error: 'Failed to fetch results' });
  }
});

// Get results by roll number
app.get('/api/quiz/results/rollnumber/:rollNumber', async (req, res) => {
  try {
    const rollNumber = req.params.rollNumber;
    const results = await Result.find({ 'studentInfo.rollNumber': rollNumber }).sort({ date: -1 });
    res.json(results);
  } catch (error) {
    console.error('Error fetching results by roll number:', error);
    res.status(500).json({ error: 'Failed to fetch results' });
  }
});

// Get results by course
app.get('/api/quiz/results/course/:course', async (req, res) => {
  try {
    const course = req.params.course;
    const results = await Result.find({ course: course }).sort({ date: -1 });
    res.json(results);
  } catch (error) {
    console.error('Error fetching results by course:', error);
    res.status(500).json({ error: 'Failed to fetch results' });
  }
});

// Delete result
app.delete('/api/quiz/results/:id', async (req, res) => {
  try {
    const resultId = req.params.id;
    await Result.findByIdAndDelete(resultId);
    res.json({ message: 'Result deleted successfully' });
  } catch (error) {
    console.error('Error deleting result:', error);
    res.status(500).json({ error: 'Failed to delete result' });
  }
});

// Delete all results
app.delete('/api/quiz/results', async (req, res) => {
  try {
    await Result.deleteMany({});
    res.json({ message: 'All results deleted successfully' });
  } catch (error) {
    console.error('Error deleting all results:', error);
    res.status(500).json({ error: 'Failed to delete results' });
  }
});

// 4. ATTEMPT TRACKING ENDPOINTS

// Check if roll number has attempted
app.get('/api/quiz/attempts/check/:rollNumber', async (req, res) => {
  try {
    const rollNumber = req.params.rollNumber;
    const attempt = await Attempt.findOne({ rollNumber: rollNumber });
    
    res.json({ attempted: !!attempt });
  } catch (error) {
    console.error('Error checking attempt:', error);
    res.status(500).json({ error: 'Failed to check attempt' });
  }
});

// Record new attempt
app.post('/api/quiz/attempts/record', async (req, res) => {
  try {
    const { rollNumber, course } = req.body;
    
    const newAttempt = new Attempt({
      rollNumber,
      course
    });
    
    await newAttempt.save();
    res.status(201).json({ message: 'Attempt recorded successfully' });
  } catch (error) {
    console.error('Error recording attempt:', error);
    res.status(500).json({ error: 'Failed to record attempt' });
  }
});

// Get all attempts
app.get('/api/quiz/attempts', async (req, res) => {
  try {
    const attempts = await Attempt.find().sort({ date: -1 });
    res.json(attempts);
  } catch (error) {
    console.error('Error fetching attempts:', error);
    res.status(500).json({ error: 'Failed to fetch attempts' });
  }
});

// Reset attempts for a roll number
app.delete('/api/quiz/attempts/reset/:rollNumber', async (req, res) => {
  try {
    const rollNumber = req.params.rollNumber;
    await Attempt.deleteMany({ rollNumber: rollNumber });
    res.json({ message: 'Attempts reset successfully' });
  } catch (error) {
    console.error('Error resetting attempts:', error);
    res.status(500).json({ error: 'Failed to reset attempts' });
  }
});

// 5. CONFIG ENDPOINTS

// Get quiz config
app.get('/api/quiz/config', async (req, res) => {
  try {
    let config = await Config.findOne();
    
    if (!config) {
      // Create default config
      config = await Config.create({
        passingPercentage: 60,
        timeLimit: 1800,
        showTimer: true,
        randomizeQuestions: true,
        showResultsImmediately: false,
        enableAntiCheating: true,
        questionsPerQuiz: 20
      });
    }
    
    res.json(config);
  } catch (error) {
    console.error('Error fetching config:', error);
    res.status(500).json({ error: 'Failed to fetch config' });
  }
});

// Update quiz config
app.post('/api/quiz/config', async (req, res) => {
  try {
    const configData = req.body;
    let config = await Config.findOne();
    
    if (config) {
      // Update existing config
      config = await Config.findOneAndUpdate(
        {},
        { ...configData, updatedAt: Date.now() },
        { new: true }
      );
    } else {
      // Create new config
      config = await Config.create(configData);
    }
    
    res.json(config);
  } catch (error) {
    console.error('Error updating config:', error);
    res.status(500).json({ error: 'Failed to update config' });
  }
});

// 6. ADMIN AUTH ENDPOINTS

// Admin login
app.post('/api/auth/admin/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    // Hardcoded admin credentials
    const adminUsername = "admin";
    const adminPassword = "admin123";
    
    if (username === adminUsername && password === adminPassword) {
      res.json({
        success: true,
        message: 'Login successful',
        token: 'admin-token-' + Date.now()
      });
    } else {
      res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// 7. STATISTICS ENDPOINTS

// Get system statistics
app.get('/api/quiz/statistics', async (req, res) => {
  try {
    const totalQuestions = await Question.countDocuments();
    const totalResults = await Result.countDocuments();
    const totalAttempts = await Attempt.countDocuments();
    
    const categories = await Question.distinct('category');
    
    res.json({
      totalQuestions,
      totalResults,
      totalAttempts,
      categories: categories,
      status: 'success'
    });
  } catch (error) {
    console.error('Statistics error:', error);
    res.status(500).json({ error: 'Failed to load statistics' });
  }
});

// 8. UTILITY ENDPOINTS

// Delete all questions (for reset)
app.delete('/api/quiz/questions/delete-all', async (req, res) => {
  try {
    const result = await Question.deleteMany({});
    res.json({ 
      message: `Deleted ${result.deletedCount} questions successfully`,
      deletedCount: result.deletedCount
    });
  } catch (error) {
    console.error('Error deleting all questions:', error);
    res.status(500).json({ error: 'Failed to delete all questions' });
  }
});

// Reset database (development only)
app.delete('/api/reset-database', async (req, res) => {
  try {
    await Question.deleteMany({});
    await Result.deleteMany({});
    await Attempt.deleteMany({});
    await Config.deleteMany({});
    
    // Reinitialize default data (only config, no questions)
    await initializeDefaultData();
    
    res.json({ message: 'Database reset successfully' });
  } catch (error) {
    console.error('Reset error:', error);
    res.status(500).json({ error: 'Failed to reset database' });
  }
});

// ========== START SERVER ==========
app.listen(PORT, async () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌐 API available at http://localhost:${PORT}/api`);
  
  // Initialize default data (only config, NO default questions)
  await initializeDefaultData();
  
  console.log('\n📋 Available endpoints:');
  console.log('  GET  /api/health');
  console.log('  GET  /api/quiz/questions');
  console.log('  POST /api/quiz/questions');
  console.log('  DELETE /api/quiz/questions/delete-all');
  console.log('  GET  /api/quiz/results');
  console.log('  POST /api/quiz/results');
  console.log('  GET  /api/quiz/config');
  console.log('  POST /api/quiz/config');
  console.log('  POST /api/auth/admin/login');
  console.log('  GET  /api/quiz/statistics');
  console.log('\n🔗 MongoDB Atlas: cluster0.e6gmkpo.mongodb.net');
  console.log('⚠️  Note: No default questions will be added');
});