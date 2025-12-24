import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import QuestionCard from './components/QuestionCard.jsx';
import ResultScreen from './components/ResultScreen.jsx';
import AdminPanel from './components/AdminPanel.jsx';
import shamsiLogo from './assets/images.jpg';
import './App.css';

// Questions import
import allQuestions from './Data/index.js';

// Registration Component
const Registration = ({ onStartQuiz, studentInfo, setStudentInfo, courseOptions, getQuizQuestionsCount, getFileSpecificQuestionsCount, showAdminLoginModal, setShowAdminLoginModal, handleAdminLogin, adminUsername, setAdminUsername, adminPassword, setAdminPassword, adminError, setAdminError }) => {
  const totalAvailable = getFileSpecificQuestionsCount(studentInfo.course);
  const quizCount = getQuizQuestionsCount(studentInfo.course);
  
  return (
    <div className="registration-screen">
      <div className="institute-header">
        <div className="institute-logo">
          <div className="logo-circle">
            <img src={shamsiLogo} alt="Shamsi Institute Logo" className="logo-img" />
          </div>
          <div>
            <h1>Shamsi Institute</h1>
            <span className="institute-tag">Quality Education Since 2010</span>
          </div>
        </div>
        
        <button 
          className="admin-login-btn"
          onClick={() => setShowAdminLoginModal(true)}
        >
          Admin Login
        </button>
      </div>

      <div className="registration-container">
        <div className="registration-card">
          <h2>Student Registration</h2>
          
          <div className="form-group">
            <label>Full Name *</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={studentInfo.name}
              onChange={(e) => setStudentInfo({...studentInfo, name: e.target.value})}
            />
          </div>
          
          <div className="form-group">
            <label>Roll Number *</label>
            <input
              type="text"
              placeholder="Enter numbers only"
              value={studentInfo.rollNumber}
              onChange={(e) => {
                const numbersOnly = e.target.value.replace(/[^0-9]/g, '');
                setStudentInfo({...studentInfo, rollNumber: numbersOnly});
              }}
            />
            <small>Numbers only, alphabets not allowed</small>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Batch</label>
              <select
                value={studentInfo.batch}
                onChange={(e) => setStudentInfo({...studentInfo, batch: e.target.value})}
              >
                <option>Batch 2024</option>
                <option>Batch 2023</option>
                <option>Batch 2022</option>
                <option>Batch 2021</option>
              </select>
            </div>
            
            <div className="form-group">
              <label>Course *</label>
              <select
                value={studentInfo.course}
                onChange={(e) => {
                  setStudentInfo({...studentInfo, course: e.target.value});
                }}
              >
                {courseOptions.map((course, index) => (
                  <option key={index} value={course}>{course}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="quiz-info">
            <h3>Course Information</h3>
            <div className="course-details">
              <p><strong>Selected Course:</strong> {studentInfo.course}</p>
              <p><strong>Questions in Database:</strong> {totalAvailable}</p>
              <p><strong>Quiz Questions:</strong> {quizCount} questions</p>
            </div>
          </div>
          
          <div className="terms-agreement">
            <input type="checkbox" id="terms" required />
            <label htmlFor="terms">
              I agree that I will not use any unfair means
            </label>
          </div>
          
          <button 
            className="start-quiz-btn" 
            onClick={onStartQuiz}
            disabled={!studentInfo.name.trim() || !studentInfo.rollNumber.trim() || studentInfo.rollNumber.length < 3}
          >
            Start {studentInfo.course} Quiz ({quizCount} Questions)
          </button>
        </div>
      </div>
      
      <div className="institute-footer">
        <p>© 2024 Shamsi Institute. All Rights Reserved.</p>
      </div>
      
      {/* Admin Login Modal */}
      {showAdminLoginModal && (
        <div className="admin-login-modal">
          <div className="admin-login-modal-content">
            <button 
              className="close-modal"
              onClick={() => {
                setShowAdminLoginModal(false);
                setAdminError('');
                setAdminUsername('');
                setAdminPassword('');
              }}
            >
              ×
            </button>
            
            <div className="admin-login-form">
              <h2>Admin Login</h2>
              <p>Enter admin credentials</p>
              
              {adminError && (
                <div className="admin-error-message">
                  {adminError}
                </div>
              )}
              
              <div className="admin-form-group">
                <label>Username</label>
                <input 
                  type="text" 
                  placeholder="Enter admin username"
                  value={adminUsername}
                  onChange={(e) => setAdminUsername(e.target.value)}
                  className="admin-input"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleAdminLogin();
                  }}
                  autoFocus
                />
              </div>
              
              <div className="admin-form-group">
                <label>Password</label>
                <input 
                  type="password" 
                  placeholder="Enter admin password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  className="admin-input"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleAdminLogin();
                  }}
                />
              </div>
              
              <div className="admin-hint">
                <p>Default: admin / admin123</p>
              </div>
              
              <button 
                className="admin-login-submit"
                onClick={handleAdminLogin}
              >
                Login as Admin
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Main App Component
const App = () => {
  const [questions, setQuestions] = useState([]);
  const [studentInfo, setStudentInfo] = useState({
    name: '',
    rollNumber: '',
    batch: 'Batch 2024',
    course: 'Full Stack Development'
  });
  const [quizConfig, setQuizConfig] = useState({
    passingPercentage: 60,
    timeLimit: 1800,
    showTimer: true,
    randomizeQuestions: true,
    showResultsImmediately: false
  });
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAdminLoginModal, setShowAdminLoginModal] = useState(false);
  const [adminUsername, setAdminUsername] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [adminError, setAdminError] = useState('');
  
  const navigate = useNavigate();

  // Load questions and config
  useEffect(() => {
    console.log('Loading questions...');
    
    // Load questions
    if (Array.isArray(allQuestions)) {
      console.log('Questions loaded successfully:', allQuestions.length);
      setQuestions(allQuestions);
    } else {
      console.error('Questions not loaded properly');
      const savedQuestions = localStorage.getItem('customQuestions');
      if (savedQuestions) {
        try {
          const parsed = JSON.parse(savedQuestions);
          setQuestions(parsed);
        } catch (e) {
          console.error('Error loading from localStorage:', e);
          setQuestions([]);
        }
      } else {
        setQuestions([]);
      }
    }
    
    // Load config
    const savedQuizConfig = localStorage.getItem('quizConfig');
    if (savedQuizConfig) {
      try {
        setQuizConfig(JSON.parse(savedQuizConfig));
      } catch (e) {
        console.error('Config parse error:', e);
      }
    }
    
    // Check admin auth
    const adminAuth = localStorage.getItem('adminAuth');
    if (adminAuth === 'true') {
      setIsAdmin(true);
      // If already admin and on root, redirect to admin panel
      if (window.location.pathname === '/') {
        navigate('/admin');
      }
    }
  }, [navigate]);

  // Course configurations
  const courseCategories = {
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

  // Helper functions
  const getMatchingQuestionsCount = (course) => {
    const categories = courseCategories[course] || [];
    
    const count = questions.filter(q => 
      categories.some(cat => {
        if (!q.category) return false;
        if (q.category === cat) return true;
        if (q.category.includes(cat) || cat.includes(q.category)) return true;
        return false;
      })
    ).length;
    
    return count;
  };

  const getFileSpecificQuestionsCount = (course) => {
    switch(course) {
      case 'Frontend Development':
        return questions.filter(q => q.category === 'Frontend Development').length;
      
      case 'Backend Development':
        return questions.filter(q => q.category === 'Backend Development').length;
      
      case 'MERN Stack Development':
        return questions.filter(q => 
          q.category && (q.category === 'MERN Stack' || q.category === 'MERN')
        ).length;
      
      case 'Full Stack Development':
        return questions.filter(q => 
          q.category && q.category === 'Full Stack'
        ).length;
      
      default:
        return getMatchingQuestionsCount(course);
    }
  };

  const getQuizQuestionsCount = (course) => {
    const totalAvailable = getFileSpecificQuestionsCount(course);
    
    switch(course) {
      case 'Frontend Development':
      case 'Backend Development':
        return Math.min(totalAvailable, 70);
      
      case 'MERN Stack Development':
      case 'Full Stack Development':
        return Math.min(totalAvailable, 100);
      
      default:
        return Math.min(totalAvailable, 30);
    }
  };

  // Start Quiz Handler
  const handleStartQuiz = () => {
    if (!studentInfo.name.trim() || !studentInfo.rollNumber.trim()) {
      alert('Please enter name and roll number');
      return;
    }
    
    if (studentInfo.rollNumber.length < 3) {
      alert('Roll number should be at least 3 digits');
      return;
    }
    
    const categories = courseCategories[studentInfo.course] || [];
    const filtered = questions.filter(q => 
      categories.some(cat => {
        if (!q.category) return false;
        if (q.category === cat) return true;
        if (q.category.includes(cat)) return true;
        return false;
      })
    );
    
    if (filtered.length === 0) {
      alert(`No questions available for ${studentInfo.course}. Please select another course.`);
      return;
    }
    
    // Remove duplicates
    const uniqueQuestions = filtered.filter((q, index, self) => 
      index === self.findIndex(t => t.id === q.id)
    );
    
    // Shuffle
    const shuffledQuestions = [...uniqueQuestions].sort(() => Math.random() - 0.5);
    
    // Limit questions
    let maxQuestions;
    switch(studentInfo.course) {
      case 'Frontend Development':
      case 'Backend Development':
        maxQuestions = 70;
        break;
      case 'MERN Stack Development':
      case 'Full Stack Development':
        maxQuestions = 100;
        break;
      default:
        maxQuestions = 30;
    }
    
    const limitedQuestions = shuffledQuestions.slice(0, maxQuestions);
    
    // Save to localStorage
    localStorage.setItem('currentQuiz', JSON.stringify({
      studentInfo,
      questions: limitedQuestions,
      config: quizConfig,
      timestamp: Date.now()
    }));
    
    // Navigate to quiz
    navigate('/quiz');
  };

  // Admin Login Handler - FIXED
  const handleAdminLogin = () => {
    setAdminError('');
    
    if (!adminUsername.trim() || !adminPassword.trim()) {
      setAdminError('Please enter both username and password');
      return;
    }
    
    const correctUsername = "admin";
    const correctPassword = "admin123";
    
    if (adminUsername === correctUsername && adminPassword === correctPassword) {
      localStorage.setItem('adminAuth', 'true');
      setShowAdminLoginModal(false);
      setIsAdmin(true);
      setAdminUsername('');
      setAdminPassword('');
      setAdminError('');
      
      // IMPORTANT: Navigate to admin page
      navigate('/admin');
    } else {
      setAdminError('Invalid username or password');
    }
  };

  // Admin Logout Handler
  const handleAdminLogout = () => {
    localStorage.removeItem('adminAuth');
    setIsAdmin(false);
    navigate('/');
  };

  // Reset registration form
  const resetRegistration = () => {
    setStudentInfo({
      name: '',
      rollNumber: '',
      batch: 'Batch 2024',
      course: 'Full Stack Development'
    });
  };

  // Quiz Component
  const Quiz = () => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [score, setScore] = useState(0);
    const [showFeedback, setShowFeedback] = useState(false);
    const [timer, setTimer] = useState(0);
    const [quizQuestions, setQuizQuestions] = useState([]);
    const [quizStudentInfo, setQuizStudentInfo] = useState(null);
    const [quizConfigLocal, setQuizConfigLocal] = useState(null);
    const [loading, setLoading] = useState(true);
    const [timeUp, setTimeUp] = useState(false);

    useEffect(() => {
      // Load quiz from localStorage
      const savedQuiz = localStorage.getItem('currentQuiz');
      if (savedQuiz) {
        try {
          const quizData = JSON.parse(savedQuiz);
          console.log('Quiz data loaded:', quizData);
          setQuizQuestions(quizData.questions || []);
          setQuizStudentInfo(quizData.studentInfo || studentInfo);
          setQuizConfigLocal(quizData.config || quizConfig);
          setLoading(false);
          
          // Restore progress if exists
          const savedProgress = localStorage.getItem('quizProgress');
          if (savedProgress) {
            const progress = JSON.parse(savedProgress);
            setCurrentQuestionIndex(progress.currentQuestionIndex || 0);
            setSelectedAnswers(progress.selectedAnswers || {});
            setScore(progress.score || 0);
            setTimer(progress.timer || 0);
          }
        } catch (error) {
          console.error('Error loading quiz:', error);
          navigate('/');
        }
      } else {
        navigate('/');
      }
    }, [navigate]);

    // Save progress to localStorage
    useEffect(() => {
      if (quizQuestions.length > 0 && !loading) {
        const progress = {
          currentQuestionIndex,
          selectedAnswers,
          score,
          timer
        };
        localStorage.setItem('quizProgress', JSON.stringify(progress));
      }
    }, [currentQuestionIndex, selectedAnswers, score, timer, quizQuestions, loading]);

    // Timer
    useEffect(() => {
      let interval;
      if (quizQuestions.length > 0 && !loading && !timeUp) {
        interval = setInterval(() => {
          setTimer(prev => {
            const timeLimit = quizConfigLocal?.timeLimit || quizConfig.timeLimit || 1800;
            if (prev >= timeLimit) {
              clearInterval(interval);
              setTimeUp(true);
              handleTimeUp();
              return timeLimit;
            }
            return prev + 1;
          });
        }, 1000);
      }
      
      return () => {
        if (interval) clearInterval(interval);
      };
    }, [quizQuestions.length, loading, timeUp, quizConfigLocal, quizConfig]);

    const handleTimeUp = () => {
      if (!timeUp) {
        alert('Time is up! Submitting your quiz...');
        calculateFinalScore();
      }
    };

    const handleAnswerSelection = (optionIndex) => {
      if (!showFeedback && quizQuestions.length > 0) {
        setSelectedAnswers({
          ...selectedAnswers,
          [currentQuestionIndex]: optionIndex
        });
        setShowFeedback(true);
        
        if (quizConfigLocal?.showResultsImmediately || quizConfig.showResultsImmediately) {
          setTimeout(() => {
            handleNextQuestion();
          }, 1500);
        }
      }
    };

    const handleNextQuestion = () => {
      if (currentQuestionIndex < quizQuestions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        setShowFeedback(false);
      } else {
        calculateFinalScore();
      }
    };

    const handlePreviousQuestion = () => {
      if (currentQuestionIndex > 0) {
        setCurrentQuestionIndex(prev => prev - 1);
        setShowFeedback(false);
      }
    };

    const handleNavigateToQuestion = (index) => {
      setCurrentQuestionIndex(index);
      setShowFeedback(false);
    };

    const calculateFinalScore = () => {
      let finalScore = 0;
      let correctAnswers = 0;
      
      Object.keys(selectedAnswers).forEach(questionIndex => {
        const qIndex = parseInt(questionIndex);
        const userAnswer = selectedAnswers[qIndex];
        const currentQuestion = quizQuestions[qIndex];
        const correctAnswer = currentQuestion?.correctAnswer;
        const questionPoints = currentQuestion?.points || 10;
        
        if (userAnswer === correctAnswer) {
          finalScore += questionPoints;
          correctAnswers++;
        }
      });
      
      setScore(finalScore);
      
      // Calculate stats
      const totalQuestions = quizQuestions.length;
      const totalPoints = quizQuestions.reduce((sum, q) => sum + (q.points || 10), 0);
      const percentage = totalPoints > 0 ? (finalScore / totalPoints) * 100 : 0;
      const incorrectAnswers = Object.keys(selectedAnswers).length - correctAnswers;
      const unattempted = totalQuestions - Object.keys(selectedAnswers).length;
      
      // Save result
      const result = {
        studentInfo: quizStudentInfo,
        score: finalScore,
        totalQuestions: totalQuestions,
        totalPoints: totalPoints,
        percentage: percentage,
        correctAnswers: correctAnswers,
        incorrectAnswers: incorrectAnswers,
        unattempted: unattempted,
        timeTaken: timer,
        date: new Date().toISOString(),
        course: quizStudentInfo?.course,
        selectedAnswers,
        randomizedQuestions: quizQuestions.map(q => q.id),
        config: quizConfigLocal || quizConfig
      };
      
      const allResults = JSON.parse(localStorage.getItem('quizResults') || '[]');
      allResults.push(result);
      localStorage.setItem('quizResults', JSON.stringify(allResults));
      
      // Clear current quiz and progress
      localStorage.removeItem('currentQuiz');
      localStorage.removeItem('quizProgress');
      
      // Navigate to result
      navigate('/result', { state: { result } });
    };

    const formatTime = (seconds) => {
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const getRemainingTime = () => {
      const timeLimit = quizConfigLocal?.timeLimit || quizConfig.timeLimit || 1800;
      return timeLimit - timer;
    };

    const handleSubmitQuiz = () => {
      if (window.confirm('Are you sure you want to submit the quiz?')) {
        calculateFinalScore();
      }
    };

    if (loading) {
      return (
        <div className="loading-screen">
          <div className="spinner"></div>
          <p>Loading Quiz...</p>
        </div>
      );
    }

    const currentQuestion = quizQuestions[currentQuestionIndex];
    const totalQuestions = quizQuestions.length;
    const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;
    const remainingTime = getRemainingTime();

    return (
      <div className="quiz-screen">
        <div className="quiz-header">
          <div className="institute-info">
            <div className="logo-small">
              <img src={shamsiLogo} alt="Shamsi Institute" className="logo-img-small" />
            </div>
            <div>
              <h3>Shamsi Institute</h3>
              <p>{quizStudentInfo?.course || 'Quiz'} - {quizStudentInfo?.batch || 'Batch'}</p>
            </div>
          </div>
          
          <div className="student-info">
            <div className="student-details">
              <strong>{quizStudentInfo?.name || 'Student'}</strong>
              <span>Roll No: {quizStudentInfo?.rollNumber || 'N/A'}</span>
              <span className="course-badge">{quizStudentInfo?.course || 'Course'}</span>
            </div>
          </div>
          
          <div className="quiz-controls">
            {(quizConfigLocal?.showTimer || quizConfig.showTimer) && (
              <div className="timer-display">
                <span>Time Remaining:</span>
                <span className={`timer-value ${remainingTime < 300 ? 'warning' : ''}`}>
                  {formatTime(remainingTime)}
                </span>
              </div>
            )}
            
            <button 
              className="submit-quiz-btn"
              onClick={handleSubmitQuiz}
            >
              Submit Quiz
            </button>
          </div>
        </div>

        <div className="quiz-main">
          <div className="quiz-sidebar">
            <div className="progress-card">
              <h4>Progress</h4>
              <div className="progress-stats">
                <div className="stat">
                  <span className="stat-value">{currentQuestionIndex + 1}</span>
                  <span className="stat-label">Current</span>
                </div>
                <div className="stat">
                  <span className="stat-value">{totalQuestions}</span>
                  <span className="stat-label">Total</span>
                </div>
                <div className="stat">
                  <span className="stat-value">{Object.keys(selectedAnswers).length}</span>
                  <span className="stat-label">Answered</span>
                </div>
              </div>
              
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${progress}%` }}></div>
              </div>
            </div>

            <div className="navigation-card">
              <h4>Navigation</h4>
              <div className="question-grid">
                {quizQuestions.map((_, index) => (
                  <button
                    key={index}
                    className={`question-number ${
                      index === currentQuestionIndex ? 'current' : 
                      selectedAnswers[index] !== undefined ? 'answered' : 'unanswered'
                    }`}
                    onClick={() => handleNavigateToQuestion(index)}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="question-area">
            {currentQuestion && (
              <QuestionCard
                data={currentQuestion}
                onSelectAnswer={handleAnswerSelection}
                selectedAnswer={selectedAnswers[currentQuestionIndex]}
                showFeedback={showFeedback}
              />
            )}

            <div className="question-nav">
              <button
                className="nav-btn prev-btn"
                onClick={handlePreviousQuestion}
                disabled={currentQuestionIndex === 0}
              >
                ← Previous
              </button>
              
              <button
                className="nav-btn next-btn"
                onClick={handleNextQuestion}
              >
                {currentQuestionIndex < quizQuestions.length - 1 ? 'Next →' : 'Finish'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <Routes>
      <Route 
        path="/" 
        element={
          <Registration 
            onStartQuiz={handleStartQuiz}
            studentInfo={studentInfo}
            setStudentInfo={setStudentInfo}
            courseOptions={courseOptions}
            getQuizQuestionsCount={getQuizQuestionsCount}
            getFileSpecificQuestionsCount={getFileSpecificQuestionsCount}
            showAdminLoginModal={showAdminLoginModal}
            setShowAdminLoginModal={setShowAdminLoginModal}
            handleAdminLogin={handleAdminLogin}
            adminUsername={adminUsername}
            setAdminUsername={setAdminUsername}
            adminPassword={adminPassword}
            setAdminPassword={setAdminPassword}
            adminError={adminError}
            setAdminError={setAdminError}
          />
        } 
      />
      
      <Route 
        path="/quiz" 
        element={<Quiz />} 
      />
      
      <Route 
        path="/result" 
        element={
          <ResultScreen 
            onRetake={() => {
              localStorage.removeItem('currentQuiz');
              localStorage.removeItem('quizProgress');
              resetRegistration();
              navigate('/');
            }}
          />
        } 
      />
      
      <Route 
        path="/admin" 
        element={
          isAdmin ? 
            <AdminPanel 
              onBack={handleAdminLogout} 
              questions={questions}
              quizConfig={quizConfig}
              setQuizConfig={setQuizConfig}
            /> 
          : 
            <Registration 
              onStartQuiz={handleStartQuiz}
              studentInfo={studentInfo}
              setStudentInfo={setStudentInfo}
              courseOptions={courseOptions}
              getQuizQuestionsCount={getQuizQuestionsCount}
              getFileSpecificQuestionsCount={getFileSpecificQuestionsCount}
              showAdminLoginModal={showAdminLoginModal}
              setShowAdminLoginModal={setShowAdminLoginModal}
              handleAdminLogin={handleAdminLogin}
              adminUsername={adminUsername}
              setAdminUsername={setAdminUsername}
              adminPassword={adminPassword}
              setAdminPassword={setAdminPassword}
              adminError={adminError}
              setAdminError={setAdminError}
            />
        } 
      />
    </Routes>
  );
};

// Main App Wrapper with Router
const AppWrapper = () => {
  return (
    <Router>
      <App />
    </Router>
  );
};

export default AppWrapper;