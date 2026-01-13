import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import shamsiLogo from '../assets/images.jpg';
import './ResultScreen.css';

const ResultScreen = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [passingPercentage, setPassingPercentage] = useState(60); // Default 60%

  const TOTAL_QUIZ_MARKS = 100;

  useEffect(() => {
    if (location.state?.result) {
      setResult(location.state.result);
    } else {
      const savedResults = JSON.parse(localStorage.getItem('quizResults') || '[]');
      if (savedResults.length > 0) {
        setResult(savedResults[savedResults.length - 1]);
      }
    }
    
    // Get passing percentage from admin config
    const savedConfig = JSON.parse(localStorage.getItem('quizConfig') || '{}');
    if (savedConfig.passingPercentage) {
      setPassingPercentage(savedConfig.passingPercentage);
    }
    
    setLoading(false);
  }, [location]);

  const calculatePercentage = () => {
    if (!result) return 0;
    
    // Get the score from result
    const score = result.score || 0;
    
    // Calculate percentage based on total marks (100)
    const percentage = (score / TOTAL_QUIZ_MARKS) * 100;
    
    // Ensure percentage is between 0 and 100
    return Math.min(Math.max(percentage, 0), 100);
  };

  const isPassed = () => {
    const percentage = calculatePercentage();
    return percentage >= passingPercentage;
  };

  const getCircleColorClass = () => {
    const percentage = calculatePercentage();
    if (percentage >= 80) return 'high'; // 80% and above
    if (percentage >= 50) return 'medium'; // 50-79%
    return 'low'; // Below 50%
  };

  const formatTime = (seconds) => {
    if (!seconds) return '0m 0s';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const calculateMetrics = () => {
    if (!result) return {
      correct: 0,
      incorrect: 0,
      unattempted: 0,
      total: 0,
      accuracy: 0,
      timeTaken: '0m 0s',
      attempted: 0
    };

    const totalQuestions = result.totalQuestions || result.questions?.length || 0;
    const correctAnswers = result.correctAnswers || 0;
    const attempted = Object.keys(result.selectedAnswers || {}).length;
    const incorrect = Math.max(0, attempted - correctAnswers);
    const unattempted = Math.max(0, totalQuestions - attempted);
    const accuracy = totalQuestions > 0 ? (correctAnswers / totalQuestions) * 100 : 0;
    const timeTaken = formatTime(result.timeTaken);

    return {
      correct: correctAnswers,
      incorrect: incorrect,
      unattempted: unattempted,
      total: totalQuestions,
      accuracy: accuracy.toFixed(1),
      timeTaken: timeTaken,
      attempted: attempted
    };
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-spinner"></div>
        <p>Loading Your Result...</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="loading">
        <p>No Result Found</p>
        <button 
          className="action-button primary"
          onClick={() => navigate('/')}
        >
          Go to Home
        </button>
      </div>
    );
  }

  const percentage = calculatePercentage();
  const passed = isPassed();
  const metrics = calculateMetrics();
  const circleColorClass = getCircleColorClass();
  
  // Circle calculations - Now based on actual percentage
  const circleRadius = 85;
  const circleCircumference = 2 * Math.PI * circleRadius;
  const progress = (percentage / 100) * circleCircumference;
  const strokeDashoffset = circleCircumference - progress;

  return (
    <div className="report-wrapper">
      {/* SVG Gradients for Circle */}
      <svg style={{ position: 'absolute', width: 0, height: 0 }}>
        <defs>
          <linearGradient id="highGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06d6a0" />
            <stop offset="100%" stopColor="#04b489" />
          </linearGradient>
          <linearGradient id="mediumGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffd166" />
            <stop offset="100%" stopColor="#e6b850" />
          </linearGradient>
          <linearGradient id="lowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff6b8b" />
            <stop offset="100%" stopColor="#e65a7a" />
          </linearGradient>
        </defs>
      </svg>

      <div className="report-card">
        {/* Top Header Row */}
        <div className="top-header">
          {/* Institute Info - Left */}
          <div className="institute-info">
            <img src={shamsiLogo} alt="Shamsi Institute Logo" className="institute-logo" />
            <div className="institute-text">
              <h1>Shamsi Institute</h1>
              <p>Center for Professional Excellence</p>
            </div>
          </div>

          {/* Student Info - Right */}
          <div className="student-info-row">
            <div className="student-detail">
              <span className="detail-label">Student Name</span>
              <span className="detail-value">{result.studentInfo?.name || 'N/A'}</span>
            </div>
            
            <div className="student-detail">
              <span className="detail-label">Roll Number</span>
              <span className="detail-value">{result.studentInfo?.rollNumber || 'N/A'}</span>
            </div>
            
            <div className="student-detail">
              <span className="detail-label">Course</span>
              <span className="detail-value">{result.course || 'General Course'}</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="report-content">
          {/* Score Section Row */}
          <div className="score-section">
            {/* Score Circle */}
            <div className="score-circle-container">
              <div className="score-circle-wrapper">
                <svg className="score-circle" viewBox="0 0 200 200">
                  <circle
                    className="score-circle-bg"
                    cx="100"
                    cy="100"
                    r={circleRadius}
                  />
                  <circle
                    className={`score-circle-progress ${circleColorClass}`}
                    cx="100"
                    cy="100"
                    r={circleRadius}
                    strokeDasharray={circleCircumference}
                    strokeDashoffset={strokeDashoffset}
                  />
                </svg>
                <div className="circle-inner-content">
                  <div className="score-percentage">
                    {percentage.toFixed(1)}%
                  </div>
                  <span className={`score-status ${passed ? 'pass' : 'fail'}`}>
                    {passed ? 'PASSED' : 'FAILED'}
                  </span>
                </div>
              </div>
            </div>

            {/* Score Details */}
            <div className="score-details">
              <div className="score-header">
                <div className="score-title">
                  <h3>Performance Summary</h3>
                  <p>Detailed assessment results and analysis</p>
                </div>
                
                <div className="score-main">
                  <div className="main-score">
                    <span className="score-number">{result.score || 0}</span>
                    <span className="score-outof">/ {TOTAL_QUIZ_MARKS}</span>
                  </div>
                  
                  <span className="score-divider">|</span>
                  
                  <div className="passing-info">
                    Passing: {passingPercentage}%
                  </div>
                </div>
              </div>

              {/* Score Metrics Row */}
              <div className="score-metrics-row">
                <div className="score-metric">
                  <span className="metric-label">Correct Answers</span>
                  <span className="metric-value">{metrics.correct}</span>
                  <span className="metric-subtext">Right answers</span>
                </div>
                
                <div className="score-metric">
                  <span className="metric-label">Incorrect Answers</span>
                  <span className="metric-value">{metrics.incorrect}</span>
                  <span className="metric-subtext">Wrong answers</span>
                </div>
                
                <div className="score-metric">
                  <span className="metric-label">Unattempted</span>
                  <span className="metric-value">{metrics.unattempted}</span>
                  <span className="metric-subtext">Skipped questions</span>
                </div>
                
                <div className="score-metric">
                  <span className="metric-label">Accuracy Rate</span>
                  <span className="metric-value">{metrics.accuracy}%</span>
                  <span className="metric-subtext">Answer precision</span>
                </div>
              </div>
            </div>
          </div>

          {/* Performance Row */}
          <div className="performance-section">
            <div className="performance-header">
              <h3>Detailed Metrics</h3>
              <p>Additional performance indicators</p>
            </div>
            
            <div className="performance-cards">
              <div className="performance-card">
                <span className="performance-label">Total Questions</span>
                <span className="performance-value">{metrics.total}</span>
                <p className="performance-subtext">Assessment questions</p>
              </div>
              
              <div className="performance-card">
                <span className="performance-label">Attempted</span>
                <span className="performance-value">{metrics.attempted}</span>
                <p className="performance-subtext">Questions answered</p>
              </div>
              
              <div className="performance-card">
                <span className="performance-label">Time Taken</span>
                <span className="performance-value">{metrics.timeTaken}</span>
                <p className="performance-subtext">Completion duration</p>
              </div>
            </div>
          </div>

          {/* Analysis Row */}
          <div className="analysis-section">
            <div className="analysis-header">
              <h3>Performance Analysis</h3>
              <p>Assessment criteria and evaluation</p>
            </div>
            
            <div className="analysis-cards">
              <div className="analysis-card">
                <div className="criteria-info">
                  <div className="criteria-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffd166" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                  </div>
                  <div className="criteria-text">
                    <span className="criteria-label">Passing Criteria</span>
                    <span className="criteria-value">{passingPercentage}% Required</span>
                  </div>
                </div>
                
                <p className="analysis-text">
                  {passed ? 
                    `Excellent performance! You achieved ${percentage.toFixed(1)}%, exceeding the passing criteria.` :
                    `Your score is ${percentage.toFixed(1)}%. Need ${(passingPercentage - percentage).toFixed(1)}% more to pass.`
                  }
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions Row */}
        <div className="actions-row">
          <button 
            className="action-button primary"
            onClick={() => navigate('/')}
          >
            Take New Assessment
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultScreen;