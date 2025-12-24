import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import shamsiLogo from '../assets/images.jpg';
import './ResultScreen.css';

const ResultScreen = ({ onRetake }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  // کل کوئز نمبرز اور پاس ہونے کا منطق
  const TOTAL_QUIZ_MARKS = 100;
  const PASSING_MARKS = 60; // 60 نمبر یا اس سے زیادہ پاس ہونے کے لیے
  const PASSING_PERCENTAGE = (PASSING_MARKS / TOTAL_QUIZ_MARKS) * 100; // 60%

  useEffect(() => {
    console.log("Location state:", location.state);
    
    if (location.state?.result) {
      console.log("Result found in location state:", location.state.result);
      setResult(location.state.result);
    } else {
      const savedResults = JSON.parse(localStorage.getItem('quizResults') || '[]');
      console.log("Saved results from localStorage:", savedResults);
      
      if (savedResults.length > 0) {
        setResult(savedResults[savedResults.length - 1]);
      } else {
        const dummyResult = createDummyResult();
        setResult(dummyResult);
      }
    }
    
    setLoading(false);
  }, [location]);

  const createDummyResult = () => {
    return {
      studentInfo: {
        name: "John Doe",
        rollNumber: "2023001"
      },
      score: 72, // 72/100
      totalPoints: 100, // کل 100 نمبر
      percentage: 72,
      totalQuestions: 20, // 20 سوالات ہر ایک 5 نمبر کا
      correctAnswers: 14, // 14 * 5 = 70
      incorrectAnswers: 4,
      unattempted: 2,
      timeTaken: 1200,
      date: new Date().toISOString(),
      course: "Web Development",
      sessionId: "test_" + Date.now(),
      selectedAnswers: {
        "0": 1,
        "1": 0,
        "2": 2,
        "3": 3,
        "4": 1,
        "5": 0,
        "6": 2,
        "7": 3,
        "8": 1
      },
      randomizedQuestions: Array.from({length: 20}, (_, i) => i)
    };
  };

  const calculatePercentage = () => {
    if (!result) return 0;
    if (result.percentage !== undefined) return result.percentage;
    return result.totalPoints > 0 ? (result.score / result.totalPoints) * 100 : 0;
  };

  // پاس/فیل کا منطق
  const isPassed = () => {
    if (!result) return false;
    return result.score >= PASSING_MARKS;
  };

  // یقینی بنائیں کہ نمبر 100 سے زیادہ نہ ہوں
  const getValidatedScore = () => {
    if (!result) return 0;
    return Math.min(result.score, TOTAL_QUIZ_MARKS);
  };

  const getGrade = (percentage) => {
    if (percentage >= 90) return { grade: 'A+', color: '#FFD700', emoji: '🏆', performance: 'Excellent' };
    if (percentage >= 80) return { grade: 'A', color: '#C0C0C0', emoji: '🥈', performance: 'Very Good' };
    if (percentage >= 70) return { grade: 'B', color: '#CD7F32', emoji: '🥉', performance: 'Good' };
    if (percentage >= PASSING_PERCENTAGE) return { grade: 'C', color: '#3498db', emoji: '✅', performance: 'Satisfactory' };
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
    if (percentage >= PASSING_PERCENTAGE) return { position: 8, trophy: '✅', message: 'Passed! Good job!' };
    if (percentage >= 55) return { position: 9, trophy: '📈', message: 'Just Passed! Need more practice' };
    if (percentage >= 50) return { position: 10, trophy: '💪', message: 'Barely Passed! Work harder' };
    return { position: null, trophy: '😔', message: 'Failed! Better luck next time' };
  };

  const getPerformanceEmoji = (percentage) => {
    if (percentage >= 90) return { emoji: '🔥', text: 'Outstanding!', color: '#FFD700' };
    if (percentage >= 80) return { emoji: '🚀', text: 'Excellent!', color: '#C0C0C0' };
    if (percentage >= 70) return { emoji: '💫', text: 'Very Good!', color: '#CD7F32' };
    if (percentage >= PASSING_PERCENTAGE) return { emoji: '👍', text: 'Good Job!', color: '#3498db' };
    if (percentage >= 50) return { emoji: '📚', text: 'Needs Practice', color: '#f39c12' };
    return { emoji: '💔', text: 'Try Again', color: '#e74c3c' };
  };

  const formatTime = (seconds) => {
    if (!seconds) return 'N/A';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const handleRetakeQuiz = () => {
    if (onRetake) {
      onRetake();
    } else {
      navigate('/');
    }
  };

  const handleGoToDashboard = () => {
    navigate('/');
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading your results...</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="no-result-container">
        <h2>No Results Found</h2>
        <p>Please complete a quiz to see results</p>
        <button onClick={() => navigate('/')} className="take-quiz-btn">
          Take a Quiz
        </button>
      </div>
    );
  }

  const validatedScore = getValidatedScore();
  const percentage = calculatePercentage();
  const passed = isPassed();
  const grade = getGrade(percentage);
  const position = getPosition(percentage);
  const performance = getPerformanceEmoji(percentage);
  const accuracy = result.totalQuestions > 0 
    ? ((result.correctAnswers || 0) / result.totalQuestions * 100) 
    : 0;

  // ہر سوال کے نمبرز کا حساب
  const marksPerQuestion = result.totalQuestions > 0 ? TOTAL_QUIZ_MARKS / result.totalQuestions : 0;
  
  return (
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
              <p>Assessment Results</p>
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
                <div className="stat-value">{result.correctAnswers || 0}</div>
                <div style={{ 
                  fontSize: '0.9rem', 
                  color: '#27ae60',
                  fontWeight: '600',
                  marginTop: '0.5rem'
                }}>
                  +{((result.correctAnswers || 0) * marksPerQuestion).toFixed(1)} marks
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">❌</div>
                <div className="stat-label">Incorrect Answers</div>
                <div className="stat-value">{result.incorrectAnswers || 0}</div>
                <div style={{ 
                  fontSize: '0.9rem', 
                  color: '#e74c3c',
                  fontWeight: '600',
                  marginTop: '0.5rem'
                }}>
                  {result.incorrectAnswers ? 'No marks deducted' : 'Perfect!'}
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">⏭️</div>
                <div className="stat-label">Unattempted</div>
                <div className="stat-value">{result.unattempted || 0}</div>
                <div style={{ 
                  fontSize: '0.9rem', 
                  color: '#3498db',
                  fontWeight: '600',
                  marginTop: '0.5rem'
                }}>
                  {result.unattempted ? 
                    `-${(result.unattempted * marksPerQuestion).toFixed(1)} marks` : 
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

          {/* Action Buttons */}
          <div className="result-actions">
            <button className="action-btn primary-btn" onClick={handleRetakeQuiz}>
              🔄 Retake Quiz
            </button>
            <button className="action-btn success-btn" onClick={handleGoToDashboard}>
              🏠 Go to Dashboard
            </button>
          </div>
        </div>

        <div className="result-footer">
          <div className="footer-content">
            <p>© 2024 Shamsi Institute - Assessment Results</p>
            <p>Passing Criteria: {PASSING_MARKS}/{TOTAL_QUIZ_MARKS} marks ({PASSING_PERCENTAGE}%) required to pass</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultScreen;