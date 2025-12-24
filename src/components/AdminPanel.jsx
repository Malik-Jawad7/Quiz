import React, { useState, useEffect } from 'react';
import shamsiLogo from '../assets/images.jpg';
import './AdminPanel.css';

const AdminPanel = ({ onBack, questions, quizConfig, setQuizConfig }) => {
  const [allResults, setAllResults] = useState([]);
  const [allQuestions, setAllQuestions] = useState([]);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [newQuestion, setNewQuestion] = useState({
    id: '', question: '', category: '', difficulty: 'Medium',
    points: 10, options: ['', '', '', ''], correctAnswer: 0
  });
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [viewingResult, setViewingResult] = useState(null);
  const [config, setConfig] = useState(quizConfig);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCourse, setSelectedCourse] = useState('all');
  const [expandedResultId, setExpandedResultId] = useState(null);
  const [showFullResultView, setShowFullResultView] = useState(false);
  const [selectedResultForView, setSelectedResultForView] = useState(null);

  // Course categories
  const teacherCategories = {
    'HTML/CSS': ['HTML/CSS'],
    'JavaScript': ['JavaScript'],
    'React JS': ['React JS'],
    'Next JS': ['Next JS'],
    'Node JS': ['Node JS'],
    'Express JS': ['Express JS'],
    'MongoDB': ['MongoDB'],
    'Frontend Development': ['Frontend Development'],
    'Backend Development': ['Backend Development'],
    'MERN Stack Development': ['MERN Stack', 'MERN'],
    'MEAN Stack Development': ['JavaScript', 'Node JS', 'Express JS', 'MongoDB'],
    'Full Stack Development': ['Full Stack']
  };

  const courseOptions = [
    'HTML/CSS',
    'JavaScript', 
    'React JS',
    'Next JS',
    'Node JS',
    'Express JS',
    'MongoDB',
    'Frontend Development',
    'Backend Development',
    'MERN Stack Development',
    'MEAN Stack Development',
    'Full Stack Development'
  ];

  useEffect(() => {
    // Load results
    const results = JSON.parse(localStorage.getItem('quizResults') || '[]');
    setAllResults(results);
    
    // Load questions
    let loadedQuestions = [];
    if (questions && Array.isArray(questions) && questions.length > 0) {
      loadedQuestions = questions;
    } else {
      const savedQuestions = JSON.parse(localStorage.getItem('customQuestions') || '[]');
      loadedQuestions = savedQuestions;
    }
    
    setAllQuestions(loadedQuestions);
    
    // Load config
    if (!quizConfig) {
      const savedConfig = JSON.parse(localStorage.getItem('quizConfig') || '{}');
      setConfig(savedConfig);
    } else {
      setConfig(quizConfig);
    }
  }, [questions, quizConfig]);

  // Calculate helper functions
  const calculateScoreFromResult = (result) => {
    if (result.score !== undefined) return result.score;
    
    let score = 0;
    const selectedAnswers = result.selectedAnswers || {};
    
    Object.keys(selectedAnswers).forEach(questionIndex => {
      const qIndex = parseInt(questionIndex);
      const userAnswer = selectedAnswers[questionIndex];
      const questionId = result.randomizedQuestions?.[qIndex];
      const question = allQuestions.find(q => q.id === questionId);
      
      if (question && userAnswer === question.correctAnswer) {
        score += question.points || 10;
      }
    });
    
    return score;
  };

  const calculateTotalPointsFromResult = (result) => {
    if (result.totalPoints !== undefined) return result.totalPoints;
    
    if (result.randomizedQuestions && result.randomizedQuestions.length > 0) {
      return result.randomizedQuestions.reduce((sum, questionId) => {
        const question = allQuestions.find(q => q.id === questionId);
        return sum + (question?.points || 10);
      }, 0);
    }
    
    return result.totalQuestions ? result.totalQuestions * 10 : 0;
  };

  const calculatePercentageFromResult = (result) => {
    if (result.percentage !== undefined) return result.percentage;
    
    const score = calculateScoreFromResult(result);
    const totalPoints = calculateTotalPointsFromResult(result);
    
    return totalPoints > 0 ? (score / totalPoints) * 100 : 0;
  };

  const getCorrectAnswersCount = (result) => {
    if (!result.selectedAnswers) return 0;
    
    let correctCount = 0;
    const selectedAnswers = result.selectedAnswers;
    
    Object.keys(selectedAnswers).forEach(questionIndex => {
      const qIndex = parseInt(questionIndex);
      const userAnswer = selectedAnswers[questionIndex];
      const questionId = result.randomizedQuestions?.[qIndex];
      const question = allQuestions.find(q => q.id === questionId);
      
      if (question && userAnswer === question.correctAnswer) {
        correctCount++;
      }
    });
    
    return correctCount;
  };

  const getIncorrectAnswersCount = (result) => {
    if (!result.selectedAnswers) return 0;
    
    let incorrectCount = 0;
    const selectedAnswers = result.selectedAnswers;
    
    Object.keys(selectedAnswers).forEach(questionIndex => {
      const qIndex = parseInt(questionIndex);
      const userAnswer = selectedAnswers[questionIndex];
      const questionId = result.randomizedQuestions?.[qIndex];
      const question = allQuestions.find(q => q.id === questionId);
      
      if (question && userAnswer !== question.correctAnswer) {
        incorrectCount++;
      }
    });
    
    return incorrectCount;
  };

  const getUnattemptedCount = (result) => {
    const totalQuestions = result.totalQuestions || 
                          (result.randomizedQuestions ? result.randomizedQuestions.length : 0);
    const answered = result.selectedAnswers ? Object.keys(result.selectedAnswers).length : 0;
    
    return totalQuestions - answered;
  };

  const getAccuracy = (result) => {
    const correct = getCorrectAnswersCount(result);
    const totalQuestions = result.totalQuestions || 
                          (result.randomizedQuestions ? result.randomizedQuestions.length : 0);
    
    return totalQuestions > 0 ? (correct / totalQuestions) * 100 : 0;
  };

  const getGrade = (percentage) => {
    if (percentage >= 90) return { grade: 'A+', color: '#FFD700', emoji: '🏆', performance: 'Excellent' };
    if (percentage >= 80) return { grade: 'A', color: '#C0C0C0', emoji: '🥈', performance: 'Very Good' };
    if (percentage >= 70) return { grade: 'B', color: '#CD7F32', emoji: '🥉', performance: 'Good' };
    if (percentage >= 60) return { grade: 'C', color: '#3498db', emoji: '✅', performance: 'Satisfactory' };
    if (percentage >= 50) return { grade: 'D', color: '#f39c12', emoji: '⚠️', performance: 'Needs Improvement' };
    return { grade: 'F', color: '#e74c3c', emoji: '❌', performance: 'Poor' };
  };

  const getPosition = (percentage) => {
    if (percentage >= 95) return { position: 1, trophy: '🥇', message: '🏆 CHAMPION! Outstanding Performance!' };
    if (percentage >= 90) return { position: 2, trophy: '🥈', message: '🎖️ Runner Up! Excellent Work!' };
    if (percentage >= 85) return { position: 3, trophy: '🥉', message: '🌟 Third Place! Great Achievement!' };
    if (percentage >= 80) return { position: 4, trophy: '🎯', message: 'Top Performer! Keep it up!' };
    if (percentage >= 75) return { position: 5, trophy: '⭐', message: 'Excellent Score! Well done!' };
    if (percentage >= 70) return { position: 6, trophy: '👍', message: 'Very Good! Keep improving!' };
    if (percentage >= 65) return { position: 7, trophy: '✨', message: 'Good Performance!' };
    if (percentage >= 60) return { position: 8, trophy: '✅', message: 'Passed! Good job!' };
    if (percentage >= 55) return { position: 9, trophy: '📈', message: 'Just Passed! Need more practice' };
    if (percentage >= 50) return { position: 10, trophy: '💪', message: 'Barely Passed! Work harder' };
    return { position: null, trophy: '😔', message: 'Failed! Better luck next time' };
  };

  const getPerformanceEmoji = (percentage) => {
    if (percentage >= 90) return { emoji: '🔥', text: 'Outstanding!', color: '#FFD700' };
    if (percentage >= 80) return { emoji: '🚀', text: 'Excellent!', color: '#C0C0C0' };
    if (percentage >= 70) return { emoji: '💫', text: 'Very Good!', color: '#CD7F32' };
    if (percentage >= 60) return { emoji: '👍', text: 'Good Job!', color: '#3498db' };
    if (percentage >= 50) return { emoji: '📚', text: 'Needs Practice', color: '#f39c12' };
    return { emoji: '💔', text: 'Try Again', color: '#e74c3c' };
  };

  const formatTime = (seconds) => {
    if (!seconds) return 'N/A';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const handleClearResults = () => {
    if (window.confirm('Are you sure you want to delete all quiz results?')) {
      localStorage.removeItem('quizResults');
      setAllResults([]);
      alert('All results cleared!');
    }
  };

  const handleAddQuestion = () => {
    if (!newQuestion.question.trim() || !newQuestion.category.trim() || 
        newQuestion.options.some(opt => !opt.trim())) {
      alert('Please fill all required fields');
      return;
    }
    
    const questionId = Date.now();
    const questionToAdd = { 
      ...newQuestion, 
      id: questionId,
      course: selectedCourse !== 'all' ? selectedCourse : newQuestion.category
    };
    
    const savedQuestions = JSON.parse(localStorage.getItem('customQuestions') || '[]');
    savedQuestions.push(questionToAdd);
    localStorage.setItem('customQuestions', JSON.stringify(savedQuestions));
    
    setAllQuestions([...allQuestions, questionToAdd]);
    setNewQuestion({
      id: '', question: '', category: '', difficulty: 'Medium',
      points: 10, options: ['', '', '', ''], correctAnswer: 0
    });
    setSelectedCourse('all');
    
    alert('✅ Question added successfully!');
  };

  const handleSaveConfig = () => {
    const updatedConfig = {
      ...config,
      passingPercentage: parseInt(config.passingPercentage) || 60,
      timeLimit: parseInt(config.timeLimit) || 1800
    };
    
    localStorage.setItem('quizConfig', JSON.stringify(updatedConfig));
    if (setQuizConfig) {
      setQuizConfig(updatedConfig);
    }
    setConfig(updatedConfig);
    alert('✅ Configuration saved successfully!');
  };

  const handleDeleteQuestion = (questionId) => {
    if (window.confirm('Are you sure you want to delete this question?')) {
      const savedQuestions = JSON.parse(localStorage.getItem('customQuestions') || '[]');
      const updatedQuestions = savedQuestions.filter(q => q.id !== questionId);
      localStorage.setItem('customQuestions', JSON.stringify(updatedQuestions));
      
      setAllQuestions(allQuestions.filter(q => q.id !== questionId));
      alert('🗑️ Question deleted successfully!');
    }
  };

  const handleEditQuestion = (question) => {
    setEditingQuestion({...question});
    setSelectedCourse(question.course || 'all');
  };

  const handleSaveEdit = () => {
    if (!editingQuestion) return;
    
    const savedQuestions = JSON.parse(localStorage.getItem('customQuestions') || '[]');
    const updatedQuestions = savedQuestions.map(q => 
      q.id === editingQuestion.id ? editingQuestion : q
    );
    localStorage.setItem('customQuestions', JSON.stringify(updatedQuestions));
    
    setAllQuestions(allQuestions.map(q => q.id === editingQuestion.id ? editingQuestion : q));
    setEditingQuestion(null);
    alert('✅ Question updated successfully!');
  };

  const handleViewFullResult = (result) => {
    setSelectedResultForView(result);
    setShowFullResultView(true);
  };

  const closeFullResultView = () => {
    setShowFullResultView(false);
    setSelectedResultForView(null);
  };

  // Filter results based on search and category
  const filteredResults = allResults.filter(result => {
    const matchesSearch = searchTerm === '' || 
      result.studentInfo?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      result.studentInfo?.rollNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      result.course?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || 
      result.course === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  // Filter questions
  const filteredQuestions = allQuestions.filter(question => {
    const matchesSearch = searchTerm === '' || 
      question.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      question.category.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCourse = selectedCourse === 'all' || 
      question.category === selectedCourse ||
      question.course === selectedCourse;
    
    return matchesSearch && matchesCourse;
  });

  // Get unique categories from results
  const resultCategories = [...new Set(allResults.map(r => r.course).filter(Boolean))];

  // Get question statistics
  const questionStats = {
    total: allQuestions.length,
    byCategory: {},
    byDifficulty: {
      Easy: allQuestions.filter(q => q.difficulty === 'Easy').length,
      Medium: allQuestions.filter(q => q.difficulty === 'Medium').length,
      Hard: allQuestions.filter(q => q.difficulty === 'Hard').length
    }
  };

  allQuestions.forEach(q => {
    if (q.category) {
      questionStats.byCategory[q.category] = (questionStats.byCategory[q.category] || 0) + 1;
    }
  });

  // Full Result View Component (VIP ResultScreen Style)
  const FullResultView = ({ result, onClose }) => {
    if (!result) return null;

    const TOTAL_QUIZ_MARKS = 100;
    const PASSING_MARKS = 60;
    const PASSING_PERCENTAGE = 60;

    const percentage = calculatePercentageFromResult(result);
    const validatedScore = Math.min(calculateScoreFromResult(result), TOTAL_QUIZ_MARKS);
    const passed = percentage >= PASSING_PERCENTAGE;
    const grade = getGrade(percentage);
    const position = getPosition(percentage);
    const performance = getPerformanceEmoji(percentage);
    const correctAnswers = getCorrectAnswersCount(result);
    const incorrectAnswers = getIncorrectAnswersCount(result);
    const unattempted = getUnattemptedCount(result);
    const accuracy = getAccuracy(result);
    const marksPerQuestion = result.totalQuestions > 0 ? TOTAL_QUIZ_MARKS / result.totalQuestions : 0;

    return (
      <div className="full-result-overlay">
        <div className="full-result-container">
          {/* Close Button */}
          <div className="full-result-header">
            <button className="full-result-close" onClick={onClose}>
              ✕ Close
            </button>
            <h2>🎓 Student Result - Full View</h2>
          </div>

          {/* VIP ResultScreen Content */}
          <div className="result-screen">
            <div className="result-container">
              {/* Header */}
              <div className="result-header">
                <div className="institute-brand">
                  <div className="logo-large">
                    <img src={shamsiLogo} alt="Shamsi Institute" className="logo-img-large" />
                  </div>
                  <div className="institute-text">
                    <h1>Shamsi Institute</h1>
                    <p>Assessment Results - Admin View</p>
                  </div>
                </div>
                <div className="result-badge">
                  <div className={`badge ${passed ? 'badge-pass' : 'badge-fail'}`}>
                    {passed ? 'PASSED' : 'FAILED'}
                  </div>
                </div>
              </div>

              <div className="result-card">
                {/* Hero Section */}
                <div className="result-hero">
                  <div className="hero-icon">
                    {performance.emoji}
                  </div>
                  <h2 className="result-title">
                    {performance.text}
                  </h2>
                  <p className="result-subtitle">
                    {result.course || 'Web Development'} Assessment
                  </p>
                </div>

                {/* Student Info */}
                <div className="student-info-section">
                  <div className="info-card">
                    <div className="info-row">
                      <span className="info-label">👤 Student Name:</span>
                      <span className="info-value">{result.studentInfo?.name || 'N/A'}</span>
                    </div>
                    <div className="info-row">
                      <span className="info-label">🎫 Roll Number:</span>
                      <span className="info-value">{result.studentInfo?.rollNumber || 'N/A'}</span>
                    </div>
                    <div className="info-row">
                      <span className="info-label">📚 Course:</span>
                      <span className="info-value">{result.course || 'Web Development'}</span>
                    </div>
                    <div className="info-row">
                      <span className="info-label">📅 Date:</span>
                      <span className="info-value">
                        {result.date ? new Date(result.date).toLocaleDateString() : 'N/A'}
                      </span>
                    </div>
                    <div className="info-row">
                      <span className="info-label">⏱️ Time Taken:</span>
                      <span className="info-value">{formatTime(result.timeTaken)}</span>
                    </div>
                  </div>
                </div>

                {/* Score Display */}
                <div className="score-summary">
                  <div className={`main-score ${!passed ? 'failed-score' : ''}`}>
                    {/* Position Trophy for top 3 */}
                    {position.position && position.position <= 3 && (
                      <div className="position-trophy">
                        {position.trophy}
                      </div>
                    )}
                    
                    {/* Position Badge */}
                    {position.position && (
                      <div className={`position-badge ${
                        position.position === 1 ? 'first-position' :
                        position.position === 2 ? 'second-position' :
                        position.position === 3 ? 'third-position' : ''
                      }`}>
                        {position.position === 1 ? '🥇 1st' :
                         position.position === 2 ? '🥈 2nd' :
                         position.position === 3 ? '🥉 3rd' :
                         `Rank ${position.position}`}
                      </div>
                    )}

                    <div className="score-label">Final Score</div>
                    <div className="score-display">
                      <span className="score-number">{validatedScore}</span> 
                      <span className="score-total"> / {TOTAL_QUIZ_MARKS}</span>
                    </div>
                    
                    {/* Performance Emoji */}
                    <div className="score-percentage" style={{ color: performance.color }}>
                      <span className={`performance-emoji emoji-${grade.performance.toLowerCase()}`}>
                        {grade.emoji}
                      </span>
                      {percentage.toFixed(1)}%
                    </div>
                    
                    <div className="score-grade" style={{ 
                      backgroundColor: grade.color, 
                      color: ['F', 'D'].includes(grade.grade) ? 'white' : '#2c3e50' 
                    }}>
                      Grade: {grade.grade}
                    </div>

                    {/* Passing Marks Info */}
                    <div className="passing-info">
                      <div className="passing-status">
                        <span style={{ color: passed ? '#27ae60' : '#e74c3c', fontWeight: 'bold' }}>
                          {passed ? '✅ PASS' : '❌ FAIL'}
                        </span>
                        <span className="passing-marks">
                          ({validatedScore}/{PASSING_MARKS}+ required to pass)
                        </span>
                      </div>
                      <div className="marks-difference" style={{ 
                        color: passed ? '#27ae60' : '#e74c3c',
                        fontSize: '0.9rem',
                        marginTop: '0.3rem'
                      }}>
                        {passed 
                          ? `✓ Passed by ${validatedScore - PASSING_MARKS} marks` 
                          : `✗ Failed by ${PASSING_MARKS - validatedScore} marks`}
                      </div>
                    </div>

                    {/* Position Message */}
                    {position.message && (
                      <div className="position-message">
                        <h4>{position.trophy} {position.message}</h4>
                        <p style={{ 
                          color: passed ? '#27ae60' : '#e74c3c',
                          fontSize: '0.9rem',
                          opacity: 0.9
                        }}>
                          {passed ? 
                            `Passed with ${validatedScore} marks (Minimum: ${PASSING_MARKS})` : 
                            `Failed with ${validatedScore} marks (Required: ${PASSING_MARKS})`
                          }
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Stats Grid */}
                  <div className="stats-grid">
                    <div className="stat-card">
                      <div className="stat-icon">✅</div>
                      <div className="stat-label">Correct Answers</div>
                      <div className="stat-value">{correctAnswers}</div>
                      <div style={{ 
                        fontSize: '0.9rem', 
                        color: '#27ae60',
                        fontWeight: '600',
                        marginTop: '0.5rem'
                      }}>
                        +{(correctAnswers * marksPerQuestion).toFixed(1)} marks
                      </div>
                    </div>
                    
                    <div className="stat-card">
                      <div className="stat-icon">❌</div>
                      <div className="stat-label">Incorrect Answers</div>
                      <div className="stat-value">{incorrectAnswers}</div>
                      <div style={{ 
                        fontSize: '0.9rem', 
                        color: '#e74c3c',
                        fontWeight: '600',
                        marginTop: '0.5rem'
                      }}>
                        {incorrectAnswers ? 'No marks deducted' : 'Perfect!'}
                      </div>
                    </div>
                    
                    <div className="stat-card">
                      <div className="stat-icon">⏭️</div>
                      <div className="stat-label">Unattempted</div>
                      <div className="stat-value">{unattempted}</div>
                      <div style={{ 
                        fontSize: '0.9rem', 
                        color: '#3498db',
                        fontWeight: '600',
                        marginTop: '0.5rem'
                      }}>
                        {unattempted ? 
                          `-${(unattempted * marksPerQuestion).toFixed(1)} marks` : 
                          'All attempted!'}
                      </div>
                    </div>
                    
                    <div className="stat-card">
                      <div className="stat-icon">🎯</div>
                      <div className="stat-label">Accuracy</div>
                      <div className="stat-value">
                        {accuracy.toFixed(1)}%
                      </div>
                      <div style={{ 
                        fontSize: '0.9rem', 
                        color: accuracy >= 70 ? '#27ae60' : '#f39c12',
                        fontWeight: '600',
                        marginTop: '0.5rem'
                      }}>
                        {accuracy >= 90 ? 'Excellent!' : 
                         accuracy >= 70 ? 'Good!' : 
                         'Needs improvement'}
                      </div>
                    </div>
                  </div>

                  {/* Quiz Marks Info Card */}
                  <div className="marks-info-card">
                    <h4>📊 Quiz Marks Distribution</h4>
                    <div className="marks-details">
                      <div className="marks-row">
                        <span className="marks-label">Total Quiz Marks:</span>
                        <span className="marks-value">{TOTAL_QUIZ_MARKS}</span>
                      </div>
                      <div className="marks-row">
                        <span className="marks-label">Passing Marks:</span>
                        <span className="marks-value">{PASSING_MARKS} (60%)</span>
                      </div>
                      <div className="marks-row">
                        <span className="marks-label">Your Score:</span>
                        <span className="marks-value" style={{ 
                          color: passed ? '#27ae60' : '#e74c3c',
                          fontWeight: 'bold'
                        }}>
                          {validatedScore} ({percentage.toFixed(1)}%)
                        </span>
                      </div>
                      <div className="marks-row">
                        <span className="marks-label">Status:</span>
                        <span className="marks-value" style={{ 
                          color: passed ? '#27ae60' : '#e74c3c',
                          fontWeight: 'bold'
                        }}>
                          {passed ? 'PASSED ✅' : 'FAILED ❌'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Question-wise Analysis */}
                <div className="question-analysis-section">
                  <h3 className="analysis-title">📝 Question-wise Analysis</h3>
                  <div className="analysis-grid">
                    {result.randomizedQuestions && result.randomizedQuestions.length > 0 ? (
                      result.randomizedQuestions.map((questionId, index) => {
                        const question = allQuestions.find(q => q.id === questionId);
                        const userAnswer = result.selectedAnswers?.[index];
                        const isCorrect = userAnswer === question?.correctAnswer;
                        const isAttempted = userAnswer !== undefined;
                        
                        return (
                          <div key={index} className={`analysis-question ${isCorrect ? 'correct' : isAttempted ? 'incorrect' : 'unattempted'}`}>
                            <div className="analysis-header">
                              <span className="question-number">Q{index + 1}</span>
                              <span className="question-status">
                                {isCorrect ? '✅ Correct' : 
                                 isAttempted ? '❌ Incorrect' : 
                                 '⏭️ Unattempted'}
                              </span>
                              <span className="question-points">
                                {question?.points || 10} points
                              </span>
                            </div>
                            <div className="analysis-content">
                              <p className="question-text">{question?.question || 'Question not found'}</p>
                              
                              {question && (
                                <div className="options-analysis">
                                  {question.options.map((option, optIndex) => (
                                    <div 
                                      key={optIndex}
                                      className={`analysis-option ${
                                        optIndex === question.correctAnswer ? 'correct-answer' :
                                        optIndex === userAnswer ? 'user-answer' : ''
                                      }`}
                                    >
                                      <span className="option-letter">
                                        {String.fromCharCode(65 + optIndex)}
                                      </span>
                                      <span className="option-text">{option}</span>
                                      {optIndex === question.correctAnswer && (
                                        <span className="correct-badge">✓ Correct</span>
                                      )}
                                      {optIndex === userAnswer && userAnswer !== question.correctAnswer && (
                                        <span className="incorrect-badge">✗ Your Answer</span>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <div className="no-analysis-data">
                        <p>No question data available for analysis</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="result-footer">
                <div className="footer-content">
                  <p>© 2024 Shamsi Institute - Assessment Results (Admin View)</p>
                  <p>Passing Criteria: {PASSING_MARKS}/{TOTAL_QUIZ_MARKS} marks ({PASSING_PERCENTAGE}%) required to pass</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Show Full Result View if active
  if (showFullResultView && selectedResultForView) {
    return <FullResultView result={selectedResultForView} onClose={closeFullResultView} />;
  }

  // Main Admin Panel UI
  return (
    <div className="vip-admin-panel">
      {/* VIP Header */}
      <header className="vip-admin-header">
        <div className="vip-header-content">
          <div className="vip-logo-section">
            <div className="vip-logo">
              <img src={shamsiLogo} alt="Shamsi Institute" />
            </div>
            <div className="vip-title">
              <h1>🏛️ Shamsi Institute - VIP Admin Panel</h1>
              <p>🎯 Complete Education Management System</p>
            </div>
          </div>
          
          <div className="vip-admin-stats">
            <div className="vip-stat">
              <div className="vip-stat-icon">📊</div>
              <div className="vip-stat-info">
                <span className="vip-stat-number">{allResults.length}</span>
                <span className="vip-stat-label">Results</span>
              </div>
            </div>
            <div className="vip-stat">
              <div className="vip-stat-icon">❓</div>
              <div className="vip-stat-info">
                <span className="vip-stat-number">{allQuestions.length}</span>
                <span className="vip-stat-label">Questions</span>
              </div>
            </div>
            <div className="vip-stat">
              <div className="vip-stat-icon">👥</div>
              <div className="vip-stat-info">
                <span className="vip-stat-number">
                  {[...new Set(allResults.map(r => r.studentInfo?.name).filter(Boolean))].length}
                </span>
                <span className="vip-stat-label">Students</span>
              </div>
            </div>
          </div>
        </div>

        <div className="vip-admin-actions">
          <button className="vip-action-btn danger" onClick={handleClearResults}>
            🗑️ Clear Results
          </button>
          <button className="vip-action-btn back" onClick={onBack}>
            ⬅ Back to Quiz
          </button>
        </div>
      </header>

      {/* VIP Navigation */}
      <nav className="vip-admin-nav">
        <div className="vip-nav-tabs">
          <button 
            className={`vip-nav-tab ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            📊 Dashboard
          </button>
          <button 
            className={`vip-nav-tab ${activeTab === 'results' ? 'active' : ''}`}
            onClick={() => setActiveTab('results')}
          >
            📈 Results
          </button>
          <button 
            className={`vip-nav-tab ${activeTab === 'questions' ? 'active' : ''}`}
            onClick={() => setActiveTab('questions')}
          >
            ❓ Questions
          </button>
          <button 
            className={`vip-nav-tab ${activeTab === 'config' ? 'active' : ''}`}
            onClick={() => setActiveTab('config')}
          >
            ⚙️ Configuration
          </button>
        </div>

        {/* Search and Filter */}
        <div className="vip-filters">
          <div className="vip-search">
            <input
              type="text"
              placeholder="🔍 Search students, courses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="vip-search-input"
            />
          </div>
          <div className="vip-filter">
            <select 
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="vip-filter-select"
            >
              <option value="all">📚 All Courses</option>
              {resultCategories.map((cat, idx) => (
                <option key={idx} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
      </nav>

      {/* VIP Content */}
      <main className="vip-content">
        {activeTab === 'dashboard' && (
          <div className="vip-dashboard">
            <div className="vip-dashboard-header">
              <h2>📊 System Overview</h2>
              <div className="vip-date">{new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</div>
            </div>

            <div className="vip-dashboard-grid">
              {/* Statistics Cards */}
              <div className="vip-dashboard-card">
                <h3>📈 Performance Statistics</h3>
                <div className="vip-stats-grid-small">
                  <div className="vip-stat-small">
                    <div className="vip-stat-small-icon pass">✅</div>
                    <div>
                      <div className="vip-stat-small-number">
                        {allResults.filter(r => calculatePercentageFromResult(r) >= 60).length}
                      </div>
                      <div className="vip-stat-small-label">Passed</div>
                    </div>
                  </div>
                  <div className="vip-stat-small">
                    <div className="vip-stat-small-icon fail">❌</div>
                    <div>
                      <div className="vip-stat-small-number">
                        {allResults.filter(r => calculatePercentageFromResult(r) < 60).length}
                      </div>
                      <div className="vip-stat-small-label">Failed</div>
                    </div>
                  </div>
                  <div className="vip-stat-small">
                    <div className="vip-stat-small-icon time">⏱️</div>
                    <div>
                      <div className="vip-stat-small-number">
                        {allResults.length > 0 
                          ? Math.round(allResults.reduce((sum, r) => sum + (r.timeTaken || 0), 0) / allResults.length / 60)
                          : 0}m
                      </div>
                      <div className="vip-stat-small-label">Avg Time</div>
                    </div>
                  </div>
                  <div className="vip-stat-small">
                    <div className="vip-stat-small-icon score">🎯</div>
                    <div>
                      <div className="vip-stat-small-number">
                        {allResults.length > 0 
                          ? Math.round(allResults.reduce((sum, r) => sum + calculatePercentageFromResult(r), 0) / allResults.length)
                          : 0}%
                      </div>
                      <div className="vip-stat-small-label">Avg Score</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Results */}
              <div className="vip-dashboard-card">
                <h3>📋 Recent Results</h3>
                <div className="vip-recent-results">
                  {allResults.slice(-5).reverse().map((result, idx) => {
                    const percentage = calculatePercentageFromResult(result);
                    return (
                      <div key={idx} className="vip-recent-result">
                        <div className="vip-recent-info">
                          <strong>{result.studentInfo?.name}</strong>
                          <span>{result.course}</span>
                        </div>
                        <div className={`vip-recent-score ${percentage >= 60 ? 'pass' : 'fail'}`}>
                          {percentage.toFixed(1)}%
                        </div>
                      </div>
                    );
                  })}
                  {allResults.length === 0 && (
                    <div className="vip-no-data">No results yet</div>
                  )}
                </div>
              </div>

              {/* Question Statistics */}
              <div className="vip-dashboard-card">
                <h3>📝 Question Bank</h3>
                <div className="vip-question-stats">
                  <div className="vip-question-stat">
                    <span>Total Questions:</span>
                    <strong>{questionStats.total}</strong>
                  </div>
                  <div className="vip-question-stat">
                    <span>By Difficulty:</span>
                    <div className="vip-difficulty-stats">
                      <span className="vip-difficulty easy">Easy: {questionStats.byDifficulty.Easy}</span>
                      <span className="vip-difficulty medium">Medium: {questionStats.byDifficulty.Medium}</span>
                      <span className="vip-difficulty hard">Hard: {questionStats.byDifficulty.Hard}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="vip-dashboard-card">
                <h3>⚡ Quick Actions</h3>
                <div className="vip-quick-actions">
                  <button className="vip-quick-btn" onClick={() => setActiveTab('questions')}>
                    ➕ Add Question
                  </button>
                  <button className="vip-quick-btn" onClick={() => window.print()}>
                    🖨️ Print Report
                  </button>
                  <button className="vip-quick-btn" onClick={handleSaveConfig}>
                    ⚙️ Save Config
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'results' && (
          <div className="vip-results-container">
            <div className="vip-results-header">
              <h2>📈 All Results ({filteredResults.length})</h2>
              <div className="vip-results-summary">
                <span>Passing: ≥60%</span>
                <span>Total Students: {[...new Set(filteredResults.map(r => r.studentInfo?.name).filter(Boolean))].length}</span>
              </div>
            </div>

            {filteredResults.length > 0 ? (
              <div className="vip-results-table-container">
                <table className="vip-results-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Student</th>
                      <th>Course</th>
                      <th>Score</th>
                      <th>Percentage</th>
                      <th>Grade</th>
                      <th>Time</th>
                      <th>Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredResults.map((result, index) => {
                      const percentage = calculatePercentageFromResult(result);
                      const score = calculateScoreFromResult(result);
                      const isPassed = percentage >= 60;
                      const grade = getGrade(percentage);
                      
                      return (
                        <tr key={index}>
                          <td>{index + 1}</td>
                          <td>
                            <div className="vip-student-cell">
                              <strong>{result.studentInfo?.name || 'Unknown'}</strong>
                              <small>ID: {result.studentInfo?.rollNumber || 'N/A'}</small>
                            </div>
                          </td>
                          <td>{result.course || 'N/A'}</td>
                          <td>{score}</td>
                          <td>
                            <div className="vip-percentage-cell">
                              <span className={`vip-percentage-value ${isPassed ? 'pass' : 'fail'}`}>
                                {percentage.toFixed(1)}%
                              </span>
                              <div className="vip-percentage-bar">
                                <div 
                                  className="vip-percentage-fill" 
                                  style={{ 
                                    width: `${Math.min(percentage, 100)}%`,
                                    backgroundColor: isPassed ? '#27ae60' : '#e74c3c'
                                  }}
                                ></div>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span className="vip-grade-badge" style={{ backgroundColor: grade.color }}>
                              {grade.emoji} {grade.grade}
                            </span>
                          </td>
                          <td>{formatTime(result.timeTaken)}</td>
                          <td>{result.date ? new Date(result.date).toLocaleDateString() : 'N/A'}</td>
                          <td>
                            <button 
                              className="vip-view-btn"
                              onClick={() => handleViewFullResult(result)}
                            >
                              👁️ View Full Result
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="vip-empty-state">
                <div className="vip-empty-icon">📭</div>
                <h3>No Results Found</h3>
                <p>Try adjusting your search or filters</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'questions' && (
          <div className="vip-questions-container">
            <div className="vip-questions-header">
              <h2>❓ Question Management</h2>
              <div className="vip-questions-stats">
                <span>Total: {filteredQuestions.length}</span>
                <span>By Course: {Object.keys(questionStats.byCategory).length}</span>
              </div>
            </div>

            <div className="vip-questions-grid">
              {/* Add/Edit Question Form */}
              <div className="vip-question-form-card">
                <h3>{editingQuestion ? '✏️ Edit Question' : '➕ Add New Question'}</h3>
                
                <div className="vip-form-group">
                  <label>Select Course *</label>
                  <select
                    value={selectedCourse}
                    onChange={(e) => {
                      setSelectedCourse(e.target.value);
                      if (e.target.value !== 'all') {
                        setNewQuestion({...newQuestion, category: e.target.value});
                      }
                    }}
                    className="vip-form-select"
                  >
                    <option value="all">📚 Select Course</option>
                    {courseOptions.map((course, idx) => (
                      <option key={idx} value={course}>{course}</option>
                    ))}
                  </select>
                </div>

                <div className="vip-form-group">
                  <label>Category *</label>
                  <input
                    type="text"
                    value={editingQuestion?.category || newQuestion.category}
                    onChange={(e) => editingQuestion 
                      ? setEditingQuestion({...editingQuestion, category: e.target.value})
                      : setNewQuestion({...newQuestion, category: e.target.value})
                    }
                    placeholder="Enter category"
                    className="vip-form-input"
                  />
                </div>

                <div className="vip-form-group">
                  <label>Question Text *</label>
                  <textarea
                    value={editingQuestion?.question || newQuestion.question}
                    onChange={(e) => editingQuestion 
                      ? setEditingQuestion({...editingQuestion, question: e.target.value})
                      : setNewQuestion({...newQuestion, question: e.target.value})
                    }
                    placeholder="Enter question..."
                    rows="4"
                    className="vip-form-textarea"
                  />
                </div>

                <div className="vip-form-row">
                  <div className="vip-form-group">
                    <label>Difficulty</label>
                    <select
                      value={editingQuestion?.difficulty || newQuestion.difficulty}
                      onChange={(e) => editingQuestion 
                        ? setEditingQuestion({...editingQuestion, difficulty: e.target.value})
                        : setNewQuestion({...newQuestion, difficulty: e.target.value})
                      }
                      className="vip-form-select"
                    >
                      <option value="Easy">🥉 Easy</option>
                      <option value="Medium">🥈 Medium</option>
                      <option value="Hard">🥇 Hard</option>
                    </select>
                  </div>
                  
                  <div className="vip-form-group">
                    <label>Points</label>
                    <input
                      type="number"
                      value={editingQuestion?.points || newQuestion.points}
                      onChange={(e) => editingQuestion 
                        ? setEditingQuestion({...editingQuestion, points: parseInt(e.target.value) || 10})
                        : setNewQuestion({...newQuestion, points: parseInt(e.target.value) || 10})
                      }
                      min="1"
                      max="100"
                      className="vip-form-input"
                    />
                  </div>
                </div>

                <div className="vip-options-section">
                  <h4>Options *</h4>
                  {(editingQuestion?.options || newQuestion.options).map((option, idx) => (
                    <div key={idx} className="vip-option-input">
                      <input
                        type="radio"
                        name="correctAnswer"
                        checked={(editingQuestion?.correctAnswer || newQuestion.correctAnswer) === idx}
                        onChange={() => editingQuestion 
                          ? setEditingQuestion({...editingQuestion, correctAnswer: idx})
                          : setNewQuestion({...newQuestion, correctAnswer: idx})
                        }
                        className="vip-option-radio"
                      />
                      <input
                        type="text"
                        value={option}
                        onChange={(e) => {
                          if (editingQuestion) {
                            const newOptions = [...editingQuestion.options];
                            newOptions[idx] = e.target.value;
                            setEditingQuestion({...editingQuestion, options: newOptions});
                          } else {
                            const newOptions = [...newQuestion.options];
                            newOptions[idx] = e.target.value;
                            setNewQuestion({...newQuestion, options: newOptions});
                          }
                        }}
                        placeholder={`Option ${idx + 1}`}
                        className="vip-option-text"
                      />
                      <span className="vip-option-number">{idx + 1}</span>
                    </div>
                  ))}
                </div>

                <div className="vip-form-actions">
                  {editingQuestion ? (
                    <>
                      <button className="vip-save-btn" onClick={handleSaveEdit}>
                        💾 Save Changes
                      </button>
                      <button className="vip-cancel-btn" onClick={() => setEditingQuestion(null)}>
                        ✕ Cancel
                      </button>
                    </>
                  ) : (
                    <button className="vip-add-btn" onClick={handleAddQuestion}>
                      ➕ Add Question
                    </button>
                  )}
                </div>
              </div>

              {/* Questions List */}
              <div className="vip-questions-list-card">
                <h3>📋 Question Bank ({filteredQuestions.length})</h3>
                
                {filteredQuestions.length > 0 ? (
                  <div className="vip-questions-list">
                    {filteredQuestions.map((question, idx) => (
                      <div key={idx} className="vip-question-item">
                        <div className="vip-question-header">
                          <div className="vip-question-meta">
                            <span className="vip-question-id">Q{idx + 1}</span>
                            <span className={`vip-question-difficulty ${question.difficulty?.toLowerCase()}`}>
                              {question.difficulty}
                            </span>
                            <span className="vip-question-points">{question.points || 10} pts</span>
                          </div>
                          <div className="vip-question-actions">
                            <button 
                              className="vip-edit-btn"
                              onClick={() => handleEditQuestion(question)}
                            >
                              ✏️ Edit
                            </button>
                            <button 
                              className="vip-delete-btn"
                              onClick={() => handleDeleteQuestion(question.id)}
                            >
                              🗑️ Delete
                            </button>
                          </div>
                        </div>
                        
                        <div className="vip-question-body">
                          <p className="vip-question-text">{question.question}</p>
                          
                          <div className="vip-question-category">
                            <strong>Category:</strong> {question.category}
                            {question.course && <span> | <strong>Course:</strong> {question.course}</span>}
                          </div>
                          
                          <div className="vip-options-list">
                            {question.options.map((opt, optIdx) => (
                              <div 
                                key={optIdx} 
                                className={`vip-option-display ${optIdx === question.correctAnswer ? 'correct' : ''}`}
                              >
                                <span className="vip-option-number">{optIdx + 1}</span>
                                <span className="vip-option-text">{opt}</span>
                                {optIdx === question.correctAnswer && (
                                  <span className="vip-correct-badge">✓ Correct</span>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="vip-empty-questions">
                    <div className="vip-empty-icon">❓</div>
                    <h4>No Questions Found</h4>
                    <p>Add your first question using the form!</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'config' && (
          <div className="vip-config-container">
            <div className="vip-config-header">
              <h2>⚙️ System Configuration</h2>
              <div className="vip-config-info">
                <span>Current Settings</span>
              </div>
            </div>

            <div className="vip-config-grid">
              <div className="vip-config-card">
                <h3>🎯 Quiz Settings</h3>
                <div className="vip-config-form">
                  <div className="vip-config-group">
                    <label>Passing Percentage (%)</label>
                    <div className="vip-config-input-group">
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={config.passingPercentage || 60}
                        onChange={(e) => setConfig({...config, passingPercentage: parseInt(e.target.value)})}
                        className="vip-config-slider"
                      />
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={config.passingPercentage || 60}
                        onChange={(e) => setConfig({...config, passingPercentage: parseInt(e.target.value) || 60})}
                        className="vip-config-number"
                      />
                    </div>
                  </div>

                  <div className="vip-config-group">
                    <label>Time Limit (minutes)</label>
                    <div className="vip-config-input-group">
                      <input
                        type="range"
                        min="5"
                        max="120"
                        value={(config.timeLimit || 1800) / 60}
                        onChange={(e) => setConfig({...config, timeLimit: parseInt(e.target.value) * 60})}
                        className="vip-config-slider"
                      />
                      <input
                        type="number"
                        min="5"
                        max="120"
                        value={(config.timeLimit || 1800) / 60}
                        onChange={(e) => setConfig({...config, timeLimit: (parseInt(e.target.value) || 30) * 60})}
                        className="vip-config-number"
                      />
                    </div>
                  </div>

                  <div className="vip-config-group">
                    <label className="vip-config-checkbox">
                      <input
                        type="checkbox"
                        checked={config.showTimer || true}
                        onChange={(e) => setConfig({...config, showTimer: e.target.checked})}
                      />
                      <span className="vip-checkbox-label">⏱️ Show Timer</span>
                    </label>
                  </div>

                  <div className="vip-config-group">
                    <label className="vip-config-checkbox">
                      <input
                        type="checkbox"
                        checked={config.randomizeQuestions || true}
                        onChange={(e) => setConfig({...config, randomizeQuestions: e.target.checked})}
                      />
                      <span className="vip-checkbox-label">🎲 Randomize Questions</span>
                    </label>
                  </div>

                  <div className="vip-config-group">
                    <label className="vip-config-checkbox">
                      <input
                        type="checkbox"
                        checked={config.showResultsImmediately || false}
                        onChange={(e) => setConfig({...config, showResultsImmediately: e.target.checked})}
                      />
                      <span className="vip-checkbox-label">⚡ Show Results Immediately</span>
                    </label>
                  </div>

                  <button className="vip-config-save-btn" onClick={handleSaveConfig}>
                    💾 Save Configuration
                  </button>
                </div>
              </div>

              <div className="vip-config-card">
                <h3>📊 System Information</h3>
                <div className="vip-system-info">
                  <div className="vip-info-item">
                    <span className="vip-info-label">Total Questions:</span>
                    <span className="vip-info-value">{allQuestions.length}</span>
                  </div>
                  <div className="vip-info-item">
                    <span className="vip-info-label">Total Results:</span>
                    <span className="vip-info-value">{allResults.length}</span>
                  </div>
                  <div className="vip-info-item">
                    <span className="vip-info-label">Unique Students:</span>
                    <span className="vip-info-value">
                      {[...new Set(allResults.map(r => r.studentInfo?.name).filter(Boolean))].length}
                    </span>
                  </div>
                  <div className="vip-info-item">
                    <span className="vip-info-label">Courses Available:</span>
                    <span className="vip-info-value">{resultCategories.length}</span>
                  </div>
                  <div className="vip-info-item">
                    <span className="vip-info-label">Avg Pass Rate:</span>
                    <span className="vip-info-value">
                      {allResults.length > 0 
                        ? Math.round((allResults.filter(r => calculatePercentageFromResult(r) >= 60).length / allResults.length) * 100)
                        : 0}%
                    </span>
                  </div>
                </div>

                <div className="vip-system-actions">
                  <button className="vip-export-btn" onClick={() => {
                    const dataStr = JSON.stringify(allResults, null, 2);
                    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
                    const exportFileDefaultName = `quiz-results-${new Date().toISOString().split('T')[0]}.json`;
                    
                    const linkElement = document.createElement('a');
                    linkElement.setAttribute('href', dataUri);
                    linkElement.setAttribute('download', exportFileDefaultName);
                    linkElement.click();
                  }}>
                    📤 Export Results
                  </button>
                  
                  <button className="vip-backup-btn" onClick={() => {
                    const backup = {
                      questions: allQuestions,
                      results: allResults,
                      config: config,
                      backupDate: new Date().toISOString()
                    };
                    const dataStr = JSON.stringify(backup, null, 2);
                    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
                    const exportFileDefaultName = `quiz-backup-${new Date().toISOString().split('T')[0]}.json`;
                    
                    const linkElement = document.createElement('a');
                    linkElement.setAttribute('href', dataUri);
                    linkElement.setAttribute('download', exportFileDefaultName);
                    linkElement.click();
                  }}>
                    💾 Full Backup
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* VIP Footer */}
      <footer className="vip-admin-footer">
        <div className="vip-footer-content">
          <div className="vip-footer-left">
            <p>🏛️ Shamsi Institute - Admin Panel v2.0</p>
            <p>📅 {new Date().getFullYear()} - All Rights Reserved</p>
          </div>
          <div className="vip-footer-right">
            <p>🚀 Powered by React | 📱 Responsive Design</p>
            <p>👨‍💼 Admin: {localStorage.getItem('adminAuth') ? 'Logged In' : 'Logged Out'}</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AdminPanel;