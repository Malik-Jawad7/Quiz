// Assessment.js - SIMPLE FIXED VERSION
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import QuestionCard from './components/QuestionCard';
import './App.css';
import shamsiLogo from './assets/images.jpg';

const Assessment = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [studentInfo, setStudentInfo] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(1800);
  const [assessmentStarted, setAssessmentStarted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [noQuestions, setNoQuestions] = useState(false);

  useEffect(() => {
    const savedStudent = JSON.parse(localStorage.getItem('currentStudent'));
    
    if (!savedStudent) {
      navigate('/');
      return;
    }
    
    setStudentInfo(savedStudent);
    loadQuestions(savedStudent.course);
  }, [navigate]);

  // ========== SIMPLE LOAD FUNCTION ==========
  const loadQuestions = (selectedCourse) => {
    console.log('🚀 loadQuestions called for:', selectedCourse);
    
    try {
      setIsLoading(true);
      
      // 1. Get ALL questions from localStorage
      const allQuestions = JSON.parse(localStorage.getItem('quizQuestions') || '[]');
      console.log('📊 All questions in localStorage:', allQuestions.length);
      console.log('📊 All questions data:', allQuestions);
      
      // 2. Show all categories
      const allCategories = [...new Set(allQuestions.map(q => q.category).filter(Boolean))];
      console.log('📋 All available categories:', allCategories);
      
      // 3. Filter by category (EXACT MATCH)
      const filteredQuestions = allQuestions.filter(q => {
        console.log(`Comparing: "${q.category}" with "${selectedCourse}"`);
        return q.category && q.category.trim() === selectedCourse.trim();
      });
      
      console.log(`✅ Questions for "${selectedCourse}":`, filteredQuestions.length);
      console.log('✅ Filtered questions:', filteredQuestions);
      
      if (filteredQuestions.length === 0) {
        console.log(`❌ No questions found for "${selectedCourse}"`);
        setNoQuestions(true);
        setQuestions([]);
      } else {
        setQuestions(filteredQuestions);
        setAssessmentStarted(true);
        setNoQuestions(false);
      }
      
    } catch (error) {
      console.error('Error loading questions:', error);
      setNoQuestions(true);
    } finally {
      setIsLoading(false);
    }
  };

  // Rest of the component functions remain same...
  // Keep all your existing handleAnswerSelect, handleNextQuestion, etc functions

  const handleAnswerSelect = (questionIndex, answerIndex) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [questionIndex]: answerIndex
    });
  };

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      handleCompleteAssessment();
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleCompleteAssessment = async () => {
    try {
      let correctAnswers = 0;
      questions.forEach((q, index) => {
        if (selectedAnswers[index] === q.correctAnswer) {
          correctAnswers++;
        }
      });

      const totalQuestions = questions.length;
      const score = (correctAnswers / totalQuestions) * 100;
      const isPassed = score >= 60;

      const studentKey = `${studentInfo.rollNumber}_${studentInfo.course}`;
      const attemptedStudents = JSON.parse(localStorage.getItem('attemptedStudents') || '{}');
      attemptedStudents[studentKey] = {
        name: studentInfo.name,
        date: new Date().toISOString(),
        score: score,
        passed: isPassed
      };
      localStorage.setItem('attemptedStudents', JSON.stringify(attemptedStudents));

      const resultData = {
        studentInfo: studentInfo,
        score: score,
        correctAnswers: correctAnswers,
        totalQuestions: totalQuestions,
        percentage: score,
        timeTaken: 1800 - timeLeft,
        date: new Date().toISOString(),
        course: studentInfo.course,
        passed: isPassed,
        selectedAnswers: selectedAnswers,
        questions: questions
      };

      const allResults = JSON.parse(localStorage.getItem('quizResults') || '[]');
      allResults.push(resultData);
      localStorage.setItem('quizResults', JSON.stringify(allResults));

      localStorage.removeItem('currentStudent');
      navigate('/result', { 
        state: { 
          result: resultData,
          fromAssessment: true 
        } 
      });
    } catch (error) {
      console.error('Error completing assessment:', error);
      alert('Unable to submit assessment. Please try again.');
    }
  };

  const handleExitAssessment = () => {
    localStorage.removeItem('currentStudent');
    navigate('/');
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // ========== RENDER ==========
  if (isLoading) {
    return (
      <div className="loading-overlay">
        <div className="loading-content">
          <div className="loading-spinner"></div>
          <div className="loading-text">
            <h3>Loading Assessment...</h3>
            <p>Course: {studentInfo?.course}</p>
          </div>
        </div>
      </div>
    );
  }

  if (noQuestions || questions.length === 0) {
    return (
      <div className="coming-soon-container">
        <div className="coming-soon-content">
          <div className="coming-soon-icon">🚧</div>
          <h3 className="coming-soon-title">No Questions Available!</h3>
          <p className="coming-soon-message">
            No questions found for <strong>{studentInfo?.course}</strong>
          </p>
          
          <div className="coming-soon-details">
            <div className="coming-soon-info">
              <p>Please contact your instructor to add questions for this course.</p>
              <p>Or try another course that has available questions.</p>
            </div>
            
            <div className="coming-soon-actions">
              <button 
                onClick={() => navigate('/')}
                className="coming-soon-button primary"
              >
                ← Choose Another Course
              </button>
              <button 
                onClick={() => {
                  // Force reload and check localStorage
                  console.log('Checking localStorage...');
                  const qs = JSON.parse(localStorage.getItem('quizQuestions') || '[]');
                  alert(`Total questions: ${qs.length}\nCategories: ${[...new Set(qs.map(q => q.category).filter(Boolean))].join(', ')}`);
                }}
                className="coming-soon-button secondary"
              >
                🔍 Check Data
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!studentInfo || !assessmentStarted) {
    return (
      <div className="loading-overlay">
        <div className="loading-content">
          <div className="loading-spinner"></div>
          <div className="loading-text">
            <h3>Setting Up Assessment</h3>
            <p>Please wait...</p>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];
  
  const questionDataForCard = {
    question: currentQ.question,
    options: currentQ.options,
    category: currentQ.category || studentInfo.course,
    difficulty: currentQ.difficulty || 'Medium',
    points: currentQ.points || 10,
    hint: currentQ.hint || ''
  };

  return (
    <div className="assessment-page">
      <div className="assessment-header">
        <div className="header-brand">
          <div className="brand-logo-container">
            <img src={shamsiLogo} alt="Shamsi Institute" className="assessment-logo" />
          </div>
          <div className="brand-text">
            <h2 className="assessment-institution">Shamsi Institute</h2>
            <p className="assessment-subject">Assessment: {studentInfo.course}</p>
          </div>
        </div>

        <div className="header-details">
          <div className="detail-card">
            <div className="detail-content">
              <div className="detail-label">Student</div>
              <div className="detail-value">{studentInfo.name}</div>
            </div>
          </div>
          
          <div className="detail-card">
            <div className="detail-content">
              <div className="detail-label">Course</div>
              <div className="detail-value">{studentInfo.course}</div>
            </div>
          </div>
          
          <div className="detail-card">
            <div className="detail-content">
              <div className="detail-label">Questions</div>
              <div className="detail-value">{questions.length}</div>
            </div>
          </div>
        </div>

        <div className="header-actions">
          <div className="timer-container">
            <div className="timer-display">
              <div className="timer-label">Time</div>
              <div className="timer-value">{formatTime(timeLeft)}</div>
            </div>
          </div>

          <button
            onClick={handleExitAssessment}
            className="exit-assessment-button"
          >
            Exit
          </button>
        </div>
      </div>

      <div className="assessment-main">
        <QuestionCard
          data={questionDataForCard}
          onSelectAnswer={(answerIndex) => handleAnswerSelect(currentQuestion, answerIndex)}
          selectedAnswer={selectedAnswers[currentQuestion]}
          currentQuestion={currentQuestion}
          totalQuestions={questions.length}
          studentInfo={studentInfo}
        />

        <div className="assessment-navigation">
          <button
            onClick={handlePreviousQuestion}
            disabled={currentQuestion === 0}
            className="nav-button prev"
          >
            Previous
          </button>

          <div className="question-progress">
            <span>Question {currentQuestion + 1} of {questions.length}</span>
          </div>

          <button
            onClick={handleNextQuestion}
            className="nav-button next"
          >
            {currentQuestion === questions.length - 1 ? 'Submit' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Assessment;