import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminPanel.css';
import shamsiLogo from '../assets/images.jpg';

const API_BASE_URL = 'http://localhost:5000/api';

const AdminPanel = () => {
  const navigate = useNavigate();
  const [allResults, setAllResults] = useState([]);
  const [allQuestions, setAllQuestions] = useState([]);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [newQuestion, setNewQuestion] = useState({
    question: '', 
    category: 'MERN Stack Development',
    difficulty: 'Medium',
    points: 10, 
    options: ['', '', '', ''], 
    correctAnswer: 0,
    hint: '', 
    explanation: ''
  });
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [viewingResult, setViewingResult] = useState(null);
  const [config, setConfig] = useState({
    passingPercentage: 60,
    timeLimit: 1800,
    showTimer: true,
    randomizeQuestions: true,
    showResultsImmediately: true,
    maxAttempts: 3,
    allowReview: true,
    questionsPerQuiz: 20
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCourse, setSelectedCourse] = useState('all');
  const [loading, setLoading] = useState(false);
  const [backendConnected, setBackendConnected] = useState(false);
  const [syncStatus, setSyncStatus] = useState('Loading...');
  const [allCategories, setAllCategories] = useState([]);
  const [activeOptionTab, setActiveOptionTab] = useState(0);

  const courseOptions = [
    'MERN Stack Development',
    'HTML/CSS',
    'JavaScript', 
    'React JS',
    'Next JS',
    'Node JS',
    'Express JS',
    'MongoDB',
    'Frontend Development',
    'Backend Development',
    'MEAN Stack Development',
    'Full Stack Development'
  ];

  useEffect(() => {
    loadData();
    const savedConfig = JSON.parse(localStorage.getItem('quizConfig') || '{}');
    if (Object.keys(savedConfig).length > 0) {
      setConfig(savedConfig);
    }
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setSyncStatus('Loading data...');

      try {
        const healthResponse = await fetch(`${API_BASE_URL}/health`);
        if (healthResponse.ok) {
          setBackendConnected(true);
          
          const questionsResponse = await fetch(`${API_BASE_URL}/quiz/questions`);
          if (questionsResponse.ok) {
            const questionsData = await questionsResponse.json();
            const customQuestions = questionsData.filter(q => q.isCustom === true);
            setAllQuestions(customQuestions);
            localStorage.setItem('quizQuestions', JSON.stringify(customQuestions));
            
            const categories = [...new Set(customQuestions.map(q => q.category).filter(Boolean))];
            setAllCategories(categories);
          }
          
          const resultsResponse = await fetch(`${API_BASE_URL}/quiz/results`);
          if (resultsResponse.ok) {
            const resultsData = await resultsResponse.json();
            setAllResults(resultsData);
          }
          
          setSyncStatus('Synced with server');
        }
      } catch (error) {
        console.log('Backend not available, loading from localStorage:', error);
        setBackendConnected(false);
        await loadFromLocalStorage();
      }
      
    } catch (error) {
      console.error('Error loading data:', error);
      setSyncStatus('Error loading data');
      await loadFromLocalStorage();
    } finally {
      setLoading(false);
    }
  };

  const loadFromLocalStorage = async () => {
    const savedQuestions = JSON.parse(localStorage.getItem('quizQuestions') || '[]');
    const customQuestions = savedQuestions.filter(q => q.isCustom === true);
    
    if (customQuestions.length > 0) {
      setAllQuestions(customQuestions);
      const categories = [...new Set(customQuestions.map(q => q.category).filter(Boolean))];
      setAllCategories(categories);
    }
    
    const results = JSON.parse(localStorage.getItem('quizResults') || '[]');
    setAllResults(results);
    
    setSyncStatus('Using local storage');
  };

  const importQuestions = (event) => {
    const fileReader = new FileReader();
    fileReader.readAsText(event.target.files[0], "UTF-8");
    fileReader.onload = async (e) => {
      try {
        const importedQuestions = JSON.parse(e.target.result);
        if (!Array.isArray(importedQuestions)) {
          alert('Invalid file format. Please upload a valid JSON array of questions.');
          return;
        }
        
        if (backendConnected) {
          const response = await fetch(`${API_BASE_URL}/quiz/questions/bulk`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(importedQuestions)
          });
          
          if (response.ok) {
            await loadData();
            alert(`${importedQuestions.length} questions imported successfully!`);
          }
        } else {
          const localQuestions = JSON.parse(localStorage.getItem('quizQuestions') || '[]');
          const updatedQuestions = [...localQuestions, ...importedQuestions];
          localStorage.setItem('quizQuestions', JSON.stringify(updatedQuestions));
          setAllQuestions(updatedQuestions);
          alert(`${importedQuestions.length} questions imported locally!`);
        }
      } catch (error) {
        alert('Error importing questions: ' + error.message);
      }
    };
  };

  const exportQuestions = () => {
    const dataStr = JSON.stringify(allQuestions, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = 'questions_export.json';
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const handleAddQuestion = async () => {
    if (!newQuestion.question.trim()) {
      alert('Please enter the question');
      return;
    }
    
    if (!newQuestion.category.trim()) {
      alert('Please select a category');
      return;
    }
    
    const emptyOptions = newQuestion.options.filter(opt => !opt.trim());
    if (emptyOptions.length > 0) {
      alert(`Please fill all options. Option ${newQuestion.options.findIndex(opt => !opt.trim()) + 1} is empty.`);
      return;
    }
    
    const optionSet = new Set(newQuestion.options.map(opt => opt.trim().toLowerCase()));
    if (optionSet.size < newQuestion.options.length) {
      alert('Options should be unique. Please enter different options.');
      return;
    }
    
    const questionId = `custom_${Date.now()}`;
    const questionToAdd = { 
      ...newQuestion, 
      id: questionId,
      isCustom: true
    };
    
    try {
      if (backendConnected) {
        const response = await fetch(`${API_BASE_URL}/quiz/questions`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(questionToAdd)
        });
        
        if (response.ok) {
          const savedQuestion = await response.json();
          setAllQuestions(prev => [...prev, savedQuestion]);
          setAllCategories(prev => [...new Set([...prev, savedQuestion.category])]);
          alert(`Question saved to server in "${newQuestion.category}" category!`);
          resetQuestionForm();
        } else {
          const errorData = await response.json();
          alert(`Error: ${errorData.error || 'Failed to save question'}`);
        }
      } else {
        const localQuestions = JSON.parse(localStorage.getItem('quizQuestions') || '[]');
        const updatedQuestions = [...localQuestions, questionToAdd];
        localStorage.setItem('quizQuestions', JSON.stringify(updatedQuestions));
        
        setAllQuestions(prev => [...prev, questionToAdd]);
        setAllCategories(prev => [...new Set([...prev, questionToAdd.category])]);
        alert(`Question saved locally in "${newQuestion.category}" category!`);
        resetQuestionForm();
      }
      
    } catch (error) {
      console.error('Error saving question:', error);
      alert('Failed to save question: ' + error.message);
    }
  };

  const resetQuestionForm = () => {
    setNewQuestion({
      question: '', 
      category: 'MERN Stack Development',
      difficulty: 'Medium',
      points: 10, 
      options: ['', '', '', ''], 
      correctAnswer: 0,
      hint: '', 
      explanation: ''
    });
    setActiveOptionTab(0);
    setEditingQuestion(null);
  };

  const handleEditQuestion = (question) => {
    setEditingQuestion(question);
    setNewQuestion({
      question: question.question,
      category: question.category,
      difficulty: question.difficulty || 'Medium',
      points: question.points || 10,
      options: [...(question.options || ['', '', '', ''])],
      correctAnswer: question.correctAnswer || 0,
      hint: question.hint || '',
      explanation: question.explanation || ''
    });
  };

  const handleUpdateQuestion = async () => {
    if (!editingQuestion) return;
    
    if (!newQuestion.question.trim()) {
      alert('Please enter the question');
      return;
    }
    
    if (!newQuestion.category.trim()) {
      alert('Please select a category');
      return;
    }
    
    const emptyOptions = newQuestion.options.filter(opt => !opt.trim());
    if (emptyOptions.length > 0) {
      alert(`Please fill all options. Option ${newQuestion.options.findIndex(opt => !opt.trim()) + 1} is empty.`);
      return;
    }
    
    const optionSet = new Set(newQuestion.options.map(opt => opt.trim().toLowerCase()));
    if (optionSet.size < newQuestion.options.length) {
      alert('Options should be unique. Please enter different options.');
      return;
    }
    
    const updatedQuestion = {
      ...editingQuestion,
      ...newQuestion,
      id: editingQuestion.id
    };
    
    try {
      if (backendConnected) {
        const response = await fetch(`${API_BASE_URL}/quiz/questions/${editingQuestion.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updatedQuestion)
        });
        
        if (response.ok) {
          const savedQuestion = await response.json();
          setAllQuestions(prev => prev.map(q => q.id === editingQuestion.id ? savedQuestion : q));
          alert('Question updated successfully!');
          resetQuestionForm();
        } else {
          const errorData = await response.json();
          alert(`Error: ${errorData.error || 'Failed to update question'}`);
        }
      } else {
        const localQuestions = JSON.parse(localStorage.getItem('quizQuestions') || '[]');
        const updatedQuestions = localQuestions.map(q => q.id === editingQuestion.id ? updatedQuestion : q);
        localStorage.setItem('quizQuestions', JSON.stringify(updatedQuestions));
        
        setAllQuestions(prev => prev.map(q => q.id === editingQuestion.id ? updatedQuestion : q));
        alert('Question updated locally!');
        resetQuestionForm();
      }
      
    } catch (error) {
      console.error('Error updating question:', error);
      alert('Failed to update question: ' + error.message);
    }
  };

  const handleDeleteQuestion = async (questionId) => {
    if (!window.confirm('Are you sure you want to delete this question?')) return;
    
    try {
      if (backendConnected) {
        await fetch(`${API_BASE_URL}/quiz/questions/${questionId}`, {
          method: 'DELETE'
        });
      }
      
      setAllQuestions(prev => prev.filter(q => q.id !== questionId));
      
      const localQuestions = JSON.parse(localStorage.getItem('quizQuestions') || '[]');
      const updatedLocalQuestions = localQuestions.filter(q => q.id !== questionId);
      localStorage.setItem('quizQuestions', JSON.stringify(updatedLocalQuestions));
      
      alert('Question deleted successfully!');
      
    } catch (error) {
      console.error('Error deleting question:', error);
      alert('Failed to delete question');
    }
  };

  const handleDeleteAllQuestions = async () => {
    if (!window.confirm('Are you sure you want to delete ALL questions? This cannot be undone!')) {
      return;
    }
    
    try {
      setLoading(true);
      
      if (backendConnected) {
        const questionsResponse = await fetch(`${API_BASE_URL}/quiz/questions`);
        if (questionsResponse.ok) {
          const allQuestions = await questionsResponse.json();
          const questionIds = allQuestions.map(q => q._id || q.id);
          
          for (const id of questionIds) {
            await fetch(`${API_BASE_URL}/quiz/questions/${id}`, {
              method: 'DELETE'
            });
          }
        }
      }
      
      localStorage.removeItem('quizQuestions');
      setAllQuestions([]);
      setAllCategories([]);
      
      alert('All questions deleted successfully!');
      
    } catch (error) {
      console.error('Error deleting all questions:', error);
      alert('Failed to delete all questions');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveConfig = async () => {
    const updatedConfig = {
      ...config,
      passingPercentage: parseInt(config.passingPercentage) || 60,
      timeLimit: parseInt(config.timeLimit) || 1800,
      maxAttempts: parseInt(config.maxAttempts) || 3,
      questionsPerQuiz: parseInt(config.questionsPerQuiz) || 20
    };
    
    if (backendConnected) {
      try {
        await fetch(`${API_BASE_URL}/quiz/config`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updatedConfig)
        });
      } catch (error) {
        console.log('Could not save config to backend');
      }
    }
    
    localStorage.setItem('quizConfig', JSON.stringify(updatedConfig));
    setConfig(updatedConfig);
    
    alert('Configuration saved successfully!');
  };

  const handleClearResults = async () => {
    if (!window.confirm('Are you sure you want to delete ALL quiz results?')) return;
    
    if (backendConnected) {
      try {
        await fetch(`${API_BASE_URL}/quiz/results`, { method: 'DELETE' });
      } catch (error) {
        console.log('Could not delete from backend');
      }
    }
    
    localStorage.removeItem('quizResults');
    localStorage.removeItem('attemptedStudents');
    setAllResults([]);
    alert('All results cleared successfully!');
  };

  const calculatePercentage = (result) => {
    if (result.percentage !== undefined) return result.percentage;
    const totalPoints = result.totalPoints || (result.totalQuestions || 0) * 10;
    return totalPoints > 0 ? (result.score / totalPoints) * 100 : 0;
  };

  const formatTime = (seconds) => {
    if (!seconds) return 'N/A';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const forceRefresh = async () => {
    await loadData();
    alert('Data refreshed successfully!');
  };

  const handleViewResultDetails = (result) => {
    setViewingResult(result);
  };

  const handleCloseResultDetails = () => {
    setViewingResult(null);
  };

  const filteredResults = allResults.filter(result => {
    const matchesSearch = searchTerm === '' || 
      (result.studentInfo?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
       result.studentInfo?.rollNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
       result.course?.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || result.course === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const filteredQuestions = allQuestions.filter(question => {
    const matchesSearch = searchTerm === '' || 
      question.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      question.category.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCourse = selectedCourse === 'all' || question.category === selectedCourse;
    
    return matchesSearch && matchesCourse;
  });

  const resultCategories = ['all', ...new Set(allResults.map(r => r.course).filter(Boolean))];

  const passedStudents = allResults.filter(r => calculatePercentage(r) >= config.passingPercentage).length;
  const failedStudents = allResults.length - passedStudents;
  const avgPercentage = allResults.length > 0 
    ? Math.round(allResults.reduce((sum, r) => sum + calculatePercentage(r), 0) / allResults.length)
    : 0;

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    navigate('/');
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...newQuestion.options];
    newOptions[index] = value;
    setNewQuestion(prev => ({ ...prev, options: newOptions }));
  };

  const handleOptionTabClick = (index) => {
    setActiveOptionTab(index);
  };

  return (
    <div className="admin-panel">
      {/* CLEAN NAVBAR */}
      <div className="admin-navbar">
        {/* Left Section - Logo and Title */}
        <div className="navbar-left">
          <div className="navbar-logo-container">
            <img src={shamsiLogo} alt="Logo" className="navbar-logo" />
          </div>
          <div className="navbar-title">
            <h1 className="navbar-brand">Shamsi Institute</h1>
            <p className="navbar-subtitle">Admin Dashboard</p>
          </div>
        </div>

        {/* Center Section - Navigation Tabs */}
        <div className="navbar-center">
          <div className="nav-tabs-container">
            <button 
              className={`nav-tab ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
            >
              <span className="tab-text">Dashboard</span>
            </button>
            
            <button 
              className={`nav-tab ${activeTab === 'results' ? 'active' : ''}`}
              onClick={() => setActiveTab('results')}
            >
              <span className="tab-text">Results</span>
              {allResults.length > 0 && (
                <span className="tab-badge">{allResults.length}</span>
              )}
            </button>
            
            <button 
              className={`nav-tab ${activeTab === 'questions' ? 'active' : ''}`}
              onClick={() => setActiveTab('questions')}
            >
              <span className="tab-text">Questions</span>
              {allQuestions.length > 0 && (
                <span className="tab-badge">{allQuestions.length}</span>
              )}
            </button>
            
            <button 
              className={`nav-tab ${activeTab === 'config' ? 'active' : ''}`}
              onClick={() => setActiveTab('config')}
            >
              <span className="tab-text">Config</span>
            </button>
          </div>
        </div>

        {/* Right Section - Search and Actions */}
        <div className="navbar-right">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="navbar-search"
            />
          </div>
          
          <div className="user-info">
            <button 
              onClick={forceRefresh}
              disabled={loading}
              className="refresh-button"
              title="Refresh Data"
            >
              Refresh
            </button>
            
            <button 
              onClick={handleLogout}
              className="logout-btn"
              title="Logout"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="admin-main">
        
        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="dashboard-grid">
            {/* Performance Overview */}
            <div className="dashboard-card">
              <h3 className="card-title">Performance Overview</h3>
              <div className="performance-grid">
                <div className="metric success-metric">
                  <div className="metric-number">{passedStudents}</div>
                  <div className="metric-label">Passed Students</div>
                </div>
                <div className="metric danger-metric">
                  <div className="metric-number">{failedStudents}</div>
                  <div className="metric-label">Failed Students</div>
                </div>
                <div className="metric primary-metric">
                  <div className="metric-number">{avgPercentage}%</div>
                  <div className="metric-label">Avg Score</div>
                </div>
                <div className="metric secondary-metric">
                  <div className="metric-number">
                    {allResults.length > 0 
                      ? Math.round(allResults.reduce((sum, r) => sum + (r.timeTaken || 0), 0) / allResults.length / 60)
                      : 0}m
                  </div>
                  <div className="metric-label">Avg Time</div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="dashboard-card">
              <h3 className="card-title">Recent Activity</h3>
              <div className="activity-list">
                {allResults.slice(-5).reverse().map((result, idx) => {
                  const percentage = calculatePercentage(result);
                  const isPassed = percentage >= config.passingPercentage;
                  
                  return (
                    <div key={idx} className={`activity-item ${isPassed ? 'passed' : 'failed'}`}>
                      <div className="activity-info">
                        <div className="activity-name">
                          {result.studentInfo?.name || 'Anonymous Student'}
                        </div>
                        <div className="activity-meta">
                          {result.course || 'General'} • {formatDate(result.date)}
                        </div>
                      </div>
                      <div className="activity-score">
                        {percentage.toFixed(1)}%
                      </div>
                    </div>
                  );
                })}
                {allResults.length === 0 && (
                  <div className="empty-state">
                    <p>No recent activity</p>
                    <p>Students haven't taken any quizzes yet</p>
                  </div>
                )}
              </div>
            </div>

            {/* Question Bank Stats */}
            <div className="dashboard-card">
              <h3 className="card-title">Question Bank Stats</h3>
              <div className="question-stats">
                <div className="stats-item total-questions">
                  <span>Total Questions:</span>
                  <strong>{allQuestions.length}</strong>
                </div>
                
                <div className="stats-item difficulty-stats">
                  <span>Difficulty Distribution:</span>
                  <div className="difficulty-tags">
                    <span className="difficulty-tag easy">
                      Easy: {allQuestions.filter(q => q.difficulty === 'Easy').length}
                    </span>
                    <span className="difficulty-tag medium">
                      Medium: {allQuestions.filter(q => q.difficulty === 'Medium').length}
                    </span>
                    <span className="difficulty-tag hard">
                      Hard: {allQuestions.filter(q => q.difficulty === 'Hard').length}
                    </span>
                  </div>
                </div>
                
                <div className="stats-item course-stats">
                  <span>Top Categories:</span>
                  <div className="categories-box">
                    {Object.entries(allQuestions.reduce((acc, q) => {
                      const course = q.category || 'Uncategorized';
                      acc[course] = (acc[course] || 0) + 1;
                      return acc;
                    }, {}))
                      .sort((a, b) => b[1] - a[1])
                      .slice(0, 3)
                      .map(([course, count]) => (
                        <div key={course} className="category-box-item">
                          <div className="category-box-name">{course}</div>
                          <div className="category-box-count">{count} questions</div>
                        </div>
                      ))}
                    {allQuestions.length === 0 && (
                      <div className="no-categories">No categories found</div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="dashboard-card">
              <h3 className="card-title">Quick Actions</h3>
              <div className="quick-actions-grid">
                <button 
                  onClick={() => setActiveTab('questions')}
                  className="quick-action add-question"
                >
                  <span className="action-text">Add Question</span>
                </button>
                
                <button 
                  onClick={handleSaveConfig}
                  className="quick-action save-config"
                >
                  <span className="action-text">Save Config</span>
                </button>
                
                <button 
                  onClick={() => setActiveTab('results')}
                  className="quick-action view-results"
                >
                  <span className="action-text">View Results</span>
                </button>
                
                <button 
                  onClick={forceRefresh}
                  disabled={loading}
                  className={`quick-action refresh-data ${loading ? 'loading' : ''}`}
                >
                  <span className="action-text">{loading ? 'Refreshing...' : 'Refresh Data'}</span>
                </button>
                
                <button 
                  onClick={handleClearResults}
                  className="quick-action delete-all-results"
                >
                  <span className="action-text">Clear Results</span>
                </button>
                
                <button 
                  onClick={handleDeleteAllQuestions}
                  className="quick-action delete-all-questions"
                >
                  <span className="action-text">Delete All Questions</span>
                </button>
              </div>
              
              <div className="system-status">
                <h4>System Status</h4>
                <div className="status-list">
                  <div className="status-item">
                    <span className={`status-dot ${backendConnected ? 'connected' : 'disconnected'}`}></span>
                    <span>Backend Connection</span>
                    <span className={`status-value ${backendConnected ? 'connected' : 'disconnected'}`}>
                      {backendConnected ? 'Connected' : 'Disconnected'}
                    </span>
                  </div>
                  <div className="status-item">
                    <span className="status-dot healthy"></span>
                    <span>Question Bank</span>
                    <span className="status-value healthy">
                      {allQuestions.length} questions
                    </span>
                  </div>
                  <div className="status-item">
                    <span className="status-dot healthy"></span>
                    <span>Results Database</span>
                    <span className="status-value healthy">
                      {allResults.length} records
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Results Tab - UPDATED UI */}
        {activeTab === 'results' && (
          <div className="results-section">
            <div className="section-header">
              <div className="section-header-left">
                <h2>Quiz Results</h2>
                <div className="section-subtitle">
                  Total: {allResults.length} results • 
                  Passed: {passedStudents} • 
                  Failed: {failedStudents}
                </div>
              </div>
              
              <div className="section-header-right">
                <div className="filter-controls">
                  <select 
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="category-filter"
                  >
                    <option value="all">All Categories</option>
                    {resultCategories.filter(cat => cat !== 'all').map((cat, idx) => (
                      <option key={idx} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div className="action-buttons">
                  <button 
                    onClick={handleClearResults}
                    className="action-button clear-results-btn"
                  >
                    Clear All Results
                  </button>
                </div>
              </div>
            </div>

            {allResults.length > 0 ? (
              <div className="results-table-container">
                <table className="results-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Student</th>
                      <th>Course</th>
                      <th>Score</th>
                      <th>Percentage</th>
                      <th>Time Taken</th>
                      <th>Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredResults.map((result, index) => {
                      const percentage = calculatePercentage(result);
                      const isPassed = percentage >= config.passingPercentage;
                      
                      return (
                        <tr key={index} onClick={() => handleViewResultDetails(result)} className="clickable-row">
                          <td className="index">{index + 1}</td>
                          <td>
                            <div className="student-name">{result.studentInfo?.name || 'N/A'}</div>
                            <div className="student-id">Roll: {result.studentInfo?.rollNumber || 'N/A'}</div>
                          </td>
                          <td>
                            <span className="course-badge">{result.course || 'General'}</span>
                          </td>
                          <td className="score">
                            {result.correctAnswers || 0}/{result.totalQuestions || 0}
                          </td>
                          <td>
                            <div className="percentage-value">
                              <div className="percentage-bar">
                                <div 
                                  className="percentage-fill"
                                  style={{
                                    width: `${percentage}%`,
                                    background: isPassed ? '#10b981' : '#ef4444'
                                  }}
                                ></div>
                              </div>
                              <span>{percentage.toFixed(1)}%</span>
                            </div>
                          </td>
                          <td>
                            <span className="time-badge">
                              {formatTime(result.timeTaken)}
                            </span>
                          </td>
                          <td className="date">{formatDate(result.date)}</td>
                          <td>
                            <span className={`status-badge ${isPassed ? 'passed' : 'failed'}`}>
                              {isPassed ? 'Passed' : 'Failed'}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="empty-state">
                <h3>No Results Found</h3>
                <p>Students haven't taken any quizzes yet</p>
                <p>Results will appear here after students complete assessments</p>
              </div>
            )}
          </div>
        )}

        {/* Questions Tab - UPDATED UI */}
        {activeTab === 'questions' && (
          <div className="questions-section">
            <div className="section-header">
              <div className="section-header-left">
                <h2>Question Bank</h2>
                <div className="section-subtitle">
                  Total: {allQuestions.length} custom questions • 
                  Categories: {allCategories.length}
                </div>
              </div>
              
              {/* <div className="section-header-right">
                <div className="action-buttons">
                  <button 
                    onClick={resetQuestionForm}
                    className="action-button primary"
                  >
                    {editingQuestion ? 'Cancel Edit' : 'Add New Question'}
                  </button>
                  <div className="import-export-buttons">
                    <label className="import-btn">
                      <input 
                        type="file" 
                        accept=".json" 
                        onChange={importQuestions}
                        style={{ display: 'none' }}
                      />
                    </label>
                    <button onClick={exportQuestions} className="export-btn">
                    </button>
                  </div>
                </div>
              </div> */}
            </div>

            {/* Add/Edit Question Form */}
            <div className="question-form-container">
              <h3>{editingQuestion ? 'Edit Question' : 'Add New Question'}</h3>
              
              <div className="form-grid">
                <div className="form-group full-width">
                  <label className="required-label">Question *</label>
                  <textarea 
                    value={newQuestion.question}
                    onChange={(e) => setNewQuestion({...newQuestion, question: e.target.value})}
                    placeholder="Enter the question text..."
                    rows="3"
                    className="question-textarea"
                  />
                  <div className="char-count">
                    {newQuestion.question.length}/500 characters
                  </div>
                </div>
                
                <div className="form-group">
                  <label className="required-label">Category/Course *</label>
                  <select 
                    value={newQuestion.category}
                    onChange={(e) => setNewQuestion({...newQuestion, category: e.target.value})}
                    className="category-select"
                  >
                    {courseOptions.map((course, idx) => (
                      <option key={idx} value={course}>{course}</option>
                    ))}
                  </select>
                </div>
                
                <div className="form-group">
                  <label>Difficulty</label>
                  <div className="difficulty-buttons">
                    {['Easy', 'Medium', 'Hard'].map((level) => (
                      <button
                        key={level}
                        type="button"
                        className={`difficulty-btn ${newQuestion.difficulty === level ? 'active' : ''}`}
                        onClick={() => setNewQuestion({...newQuestion, difficulty: level})}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Points</label>
                  <div className="points-input-wrapper">
                    <input 
                      type="range" 
                      min="1" 
                      max="50" 
                      value={newQuestion.points}
                      onChange={(e) => setNewQuestion({...newQuestion, points: parseInt(e.target.value) || 10})}
                      className="points-slider"
                    />
                    <span className="points-value">{newQuestion.points} points</span>
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Hint (Optional)</label>
                  <input 
                    type="text" 
                    value={newQuestion.hint}
                    onChange={(e) => setNewQuestion({...newQuestion, hint: e.target.value})}
                    placeholder="Optional hint for students..."
                    className="hint-input"
                  />
                </div>
                
                <div className="form-group">
                  <label>Explanation (Optional)</label>
                  <textarea 
                    value={newQuestion.explanation}
                    onChange={(e) => setNewQuestion({...newQuestion, explanation: e.target.value})}
                    placeholder="Optional explanation for the correct answer..."
                    rows="2"
                    className="explanation-textarea"
                  />
                </div>
              </div>
              
              <div className="options-section">
                <h4 className="required-label">Options *</h4>
                
                <div className="option-tabs">
                  {newQuestion.options.map((option, index) => (
                    <button
                      key={index}
                      type="button"
                      className={`option-tab ${activeOptionTab === index ? 'active' : ''} ${
                        index === newQuestion.correctAnswer ? 'correct' : ''
                      }`}
                      onClick={() => handleOptionTabClick(index)}
                    >
                      Option {index + 1}
                      {index === newQuestion.correctAnswer && ' (Correct)'}
                    </button>
                  ))}
                </div>
                
                <div className="active-option-container">
                  <div className="option-input-header">
                    <span className="option-label">Option {activeOptionTab + 1}</span>
                    <label className="correct-option-label">
                      <input
                        type="radio"
                        name="correctAnswer"
                        checked={newQuestion.correctAnswer === activeOptionTab}
                        onChange={() => setNewQuestion({...newQuestion, correctAnswer: activeOptionTab})}
                        className="correct-radio"
                      />
                      <span className="correct-text">Mark as Correct Answer</span>
                    </label>
                  </div>
                  <textarea
                    value={newQuestion.options[activeOptionTab]}
                    onChange={(e) => handleOptionChange(activeOptionTab, e.target.value)}
                    placeholder={`Enter text for option ${activeOptionTab + 1}...`}
                    rows="3"
                    className="option-textarea"
                  />
                  <div className="option-char-count">
                    {newQuestion.options[activeOptionTab].length}/200 characters
                  </div>
                </div>
              </div>
              
              <div className="form-actions">
                <button 
                  onClick={editingQuestion ? handleUpdateQuestion : handleAddQuestion}
                  className="save-question-btn primary"
                  disabled={
                    !newQuestion.question.trim() || 
                    !newQuestion.category.trim() ||
                    newQuestion.options.some(opt => !opt.trim())
                  }
                >
                  {editingQuestion ? 'Update Question' : 'Save Question'}
                </button>
                {editingQuestion && (
                  <button 
                    onClick={resetQuestionForm}
                    className="cancel-edit-btn secondary"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </div>

            {/* Questions List */}
            <div className="questions-list-container">
              <div className="list-header">
                <h3>Custom Questions List</h3>
                <div className="list-stats">
                  <span className="question-count">{allQuestions.length} questions</span>
                </div>
              </div>
              
              {allQuestions.length > 0 ? (
                <div className="questions-table-container">
                  <table className="questions-table">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Question</th>
                        <th>Category</th>
                        <th>Difficulty</th>
                        <th>Points</th>
                        <th>Options</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allQuestions.map((question, index) => (
                        <tr key={question.id || index}>
                          <td className="index">{index + 1}</td>
                          <td>
                            <div className="question-text-preview">
                              {question.question.length > 100 
                                ? question.question.substring(0, 100) + '...'
                                : question.question}
                            </div>
                          </td>
                          <td>
                            <span className="category-badge">{question.category || 'Uncategorized'}</span>
                          </td>
                          <td>
                            <span className={`difficulty-badge ${question.difficulty?.toLowerCase()}`}>
                              {question.difficulty || 'Medium'}
                            </span>
                          </td>
                          <td>
                            <span className="points-badge">{question.points || 10} pts</span>
                          </td>
                          <td>
                            <div className="options-preview">
                              {question.options?.map((option, optIndex) => (
                                <span 
                                  key={optIndex} 
                                  className={`option-preview ${optIndex === question.correctAnswer ? 'correct' : ''}`}
                                >
                                  {String.fromCharCode(65 + optIndex)}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td>
                            <div className="question-actions">
                              <button 
                                onClick={() => handleEditQuestion(question)}
                                className="action-btn edit-btn"
                              >
                                Edit
                              </button>
                              <button 
                                onClick={() => handleDeleteQuestion(question.id || index)}
                                className="action-btn delete-btn"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="empty-state">
                  <h3>No Custom Questions Found</h3>
                  <p>Add your first question using the form above</p>
                  <p>Only custom questions will be shown in assessment</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Config Tab - UPDATED UI */}
        {activeTab === 'config' && (
          <div className="config-section">
            <div className="section-header">
              <div className="section-header-left">
                <h2>Quiz Configuration</h2>
                <div className="section-subtitle">
                  Configure assessment settings and system preferences
                </div>
              </div>
              
              <div className="section-header-right">
                <div className="action-buttons">
                  <button 
                    onClick={handleSaveConfig}
                    className="action-button primary save-config-btn"
                  >
                    Save Configuration
                  </button>
                  <button 
                    onClick={() => setConfig({
                      passingPercentage: 60,
                      timeLimit: 1800,
                      showTimer: true,
                      randomizeQuestions: true,
                      showResultsImmediately: true,
                      maxAttempts: 3,
                      allowReview: true,
                      questionsPerQuiz: 20
                    })}
                    className="action-button secondary reset-btn"
                  >
                    Reset to Default
                  </button>
                </div>
              </div>
            </div>

            <div className="config-grid">
              {/* Assessment Settings */}
              <div className="config-card">
                <div className="config-card-header">
                  <h3>Assessment Settings</h3>
                  <span className="card-icon">⚙️</span>
                </div>
                
                <div className="config-items">
                  <div className="config-item">
                    <label>Passing Percentage</label>
                    <div className="config-input-with-value">
                      <input 
                        type="range" 
                        min="0" 
                        max="100" 
                        value={config.passingPercentage}
                        onChange={(e) => setConfig({...config, passingPercentage: parseInt(e.target.value)})}
                        className="config-slider"
                      />
                      <div className="config-value-display">
                        <span className="value">{config.passingPercentage}%</span>
                      </div>
                    </div>
                    <div className="config-description">
                      Minimum percentage required to pass the assessment
                    </div>
                  </div>
                  
                  <div className="config-item">
                    <label>Time Limit (seconds)</label>
                    <div className="config-input-group">
                      <input 
                        type="number" 
                        min="60" 
                        max="7200" 
                        value={config.timeLimit}
                        onChange={(e) => setConfig({...config, timeLimit: parseInt(e.target.value)})}
                        className="config-number-input"
                      />
                      <span className="input-suffix">sec</span>
                    </div>
                    <div className="config-description">
                      Total time allowed for the assessment (1 min - 2 hours)
                    </div>
                  </div>
                  
                  <div className="config-item">
                    <label>Questions Per Quiz</label>
                    <div className="config-input-group">
                      <input 
                        type="number" 
                        min="1" 
                        max="100" 
                        value={config.questionsPerQuiz}
                        onChange={(e) => setConfig({...config, questionsPerQuiz: parseInt(e.target.value)})}
                        className="config-number-input"
                      />
                    </div>
                    <div className="config-description">
                      Number of questions to show in each assessment
                    </div>
                  </div>
                  
                  <div className="config-item">
                    <label>Maximum Attempts</label>
                    <div className="config-input-group">
                      <input 
                        type="number" 
                        min="1" 
                        max="10" 
                        value={config.maxAttempts}
                        onChange={(e) => setConfig({...config, maxAttempts: parseInt(e.target.value)})}
                        className="config-number-input"
                      />
                    </div>
                    <div className="config-description">
                      Maximum number of attempts allowed per student
                    </div>
                  </div>
                </div>
              </div>

              {/* Display Settings */}
              <div className="config-card">
                <div className="config-card-header">
                  <h3>Display Settings</h3>
                  <span className="card-icon">📱</span>
                </div>
                
                <div className="config-items">
                  <div className="config-item toggle-item">
                    <div className="toggle-label">
                      <span>Show Timer During Assessment</span>
                    </div>
                    <label className="toggle-switch">
                      <input 
                        type="checkbox" 
                        checked={config.showTimer}
                        onChange={(e) => setConfig({...config, showTimer: e.target.checked})}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                    <div className="config-description">
                      Display countdown timer to students during assessment
                    </div>
                  </div>
                  
                  <div className="config-item toggle-item">
                    <div className="toggle-label">
                      <span>Randomize Questions</span>
                    </div>
                    <label className="toggle-switch">
                      <input 
                        type="checkbox" 
                        checked={config.randomizeQuestions}
                        onChange={(e) => setConfig({...config, randomizeQuestions: e.target.checked})}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                    <div className="config-description">
                      Shuffle questions for each student
                    </div>
                  </div>
                  
                  <div className="config-item toggle-item">
                    <div className="toggle-label">
                      <span>Show Results Immediately</span>
                    </div>
                    <label className="toggle-switch">
                      <input 
                        type="checkbox" 
                        checked={config.showResultsImmediately}
                        onChange={(e) => setConfig({...config, showResultsImmediately: e.target.checked})}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                    <div className="config-description">
                      Display results immediately after assessment completion
                    </div>
                  </div>
                  
                  <div className="config-item toggle-item">
                    <div className="toggle-label">
                      <span>Allow Review After Assessment</span>
                    </div>
                    <label className="toggle-switch">
                      <input 
                        type="checkbox" 
                        checked={config.allowReview}
                        onChange={(e) => setConfig({...config, allowReview: e.target.checked})}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                    <div className="config-description">
                      Allow students to review their answers after submission
                    </div>
                  </div>
                </div>
              </div>

              {/* System Info */}
              <div className="config-card">
                <div className="config-card-header">
                  <h3>System Information</h3>
                  <span className="card-icon">📊</span>
                </div>
                
                <div className="system-info">
                  <div className="info-grid">
                    <div className="info-item">
                      <span className="info-label">Backend Connection</span>
                      <span className={`info-value ${backendConnected ? 'connected' : 'disconnected'}`}>
                        {backendConnected ? 'Connected' : 'Disconnected'}
                      </span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Questions in Bank</span>
                      <span className="info-value">{allQuestions.length}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Results Stored</span>
                      <span className="info-value">{allResults.length}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Categories</span>
                      <span className="info-value">{allCategories.length}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Config Version</span>
                      <span className="info-value">v1.0.0</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Last Sync</span>
                      <span className="info-value">{syncStatus}</span>
                    </div>
                  </div>
                  
                  <div className="system-status-summary">
                    <h4>System Health</h4>
                    <div className="health-indicators">
                      <div className="health-indicator">
                        <span className={`health-dot ${backendConnected ? 'healthy' : 'unhealthy'}`}></span>
                        <span>Backend Service</span>
                      </div>
                      <div className="health-indicator">
                        <span className="health-dot healthy"></span>
                        <span>Question Database</span>
                      </div>
                      <div className="health-indicator">
                        <span className="health-dot healthy"></span>
                        <span>Results Database</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Result Details Modal */}
      {viewingResult && (
        <div className="result-details-modal">
          <div className="result-details-content">
            <div className="result-details-header">
              <h3>Result Details</h3>
              <button 
                onClick={handleCloseResultDetails}
                className="close-modal-btn"
              >
                ✕
              </button>
            </div>
            
            <div className="result-details-body">
              <div className="result-section">
                <h4>Student Information</h4>
                <div className="student-info-grid">
                  <div className="info-item">
                    <div className="info-label">Name</div>
                    <div className="info-value">{viewingResult.studentInfo?.name || 'N/A'}</div>
                  </div>
                  <div className="info-item">
                    <div className="info-label">Roll Number</div>
                    <div className="info-value">{viewingResult.studentInfo?.rollNumber || 'N/A'}</div>
                  </div>
                  <div className="info-item">
                    <div className="info-label">Course</div>
                    <div className="info-value">{viewingResult.course || 'General'}</div>
                  </div>
                  <div className="info-item">
                    <div className="info-label">Date & Time</div>
                    <div className="info-value">{formatDate(viewingResult.date)}</div>
                  </div>
                </div>
              </div>
              
              <div className="result-section">
                <h4>Performance Metrics</h4>
                <div className="performance-stats">
                  <div className="performance-stat">
                    <div className="stat-value">{viewingResult.correctAnswers || 0}/{viewingResult.totalQuestions || 0}</div>
                    <div className="stat-label">Correct Answers</div>
                  </div>
                  <div className="performance-stat">
                    <div className="stat-value">{calculatePercentage(viewingResult).toFixed(1)}%</div>
                    <div className="stat-label">Percentage</div>
                  </div>
                  <div className="performance-stat">
                    <div className="stat-value">{formatTime(viewingResult.timeTaken)}</div>
                    <div className="stat-label">Time Taken</div>
                  </div>
                  <div className="performance-stat">
                    <div className="stat-value">
                      {calculatePercentage(viewingResult) >= config.passingPercentage ? 'Passed' : 'Failed'}
                    </div>
                    <div className="stat-label">Status</div>
                  </div>
                </div>
              </div>
              
              {viewingResult.questions && viewingResult.questions.length > 0 && (
                <div className="result-section">
                  <h4>Questions & Answers</h4>
                  <div className="questions-list">
                    {viewingResult.questions.map((question, index) => {
                      const selectedAnswer = viewingResult.selectedAnswers?.[index];
                      const isCorrect = selectedAnswer === question.correctAnswer;
                      
                      return (
                        <div key={index} className={`question-item ${isCorrect ? 'correct' : 'incorrect'}`}>
                          <div className="question-text">
                            <strong>Q{index + 1}:</strong> {question.question}
                          </div>
                          
                          <div className="question-answers">
                            <div className="answer-item">
                              <div className="answer-label">Your Answer</div>
                              <div className={`answer-value ${isCorrect ? 'correct-answer' : 'incorrect-answer'}`}>
                                {selectedAnswer !== undefined && question.options?.[selectedAnswer] 
                                  ? question.options[selectedAnswer] 
                                  : 'Not Answered'}
                              </div>
                            </div>
                            
                            <div className="answer-item">
                              <div className="answer-label">Correct Answer</div>
                              <div className="answer-value correct-answer">
                                {question.options?.[question.correctAnswer] || 'N/A'}
                              </div>
                            </div>
                          </div>
                          
                          {!isCorrect && question.explanation && (
                            <div className="question-explanation" style={{ marginTop: '10px', padding: '10px', background: '#f0fdf4', borderRadius: '6px' }}>
                              <strong>Explanation:</strong> {question.explanation}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Loading Overlay */}
      {loading && (
        <div className="loading-overlay">
          <div className="loading-modal">
            <div className="loading-spinner"></div>
            <div className="loading-title">Loading...</div>
            <div className="loading-subtitle">{syncStatus}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;