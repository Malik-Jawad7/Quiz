import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import shamsiLogo from '../assets/images.jpg';

const Home = () => {
  const navigate = useNavigate();
  const [studentInfo, setStudentInfo] = useState({
    name: '',
    rollNumber: '',
    course: 'MERN Stack Development'  // Changed default
  });
  const [showAdminLoginModal, setShowAdminLoginModal] = useState(false);
  const [adminUsername, setAdminUsername] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [adminError, setAdminError] = useState('');

  // IMPORTANT: Sab students ke liye same courses
  const courseOptions = [
    'MERN Stack Development',
    'Full Stack Development',
    'HTML/CSS',
    'JavaScript',
    'React JS',
    'Node JS',
    'Express JS',
    'MongoDB',
    'Frontend Development',
    'Backend Development',
    'MEAN Stack Development',
    'All Courses (Mixed Questions)'  // New option
  ];

  const checkStudentEligibility = () => {
    const attemptedStudents = JSON.parse(localStorage.getItem('attemptedStudents') || '{}');
    const studentKey = `${studentInfo.rollNumber}_${studentInfo.course}`;
    
    if (attemptedStudents[studentKey]) {
      alert('You have already attempted the assessment for this course. Please contact administration for retake requests.');
      return false;
    }
    return true;
  };

  const handleStartQuiz = () => {
    if (!studentInfo.name.trim() || !studentInfo.rollNumber.trim()) {
      alert('Please provide your full name and roll number.');
      return;
    }

    if (!checkStudentEligibility()) {
      return;
    }

    localStorage.setItem('currentStudent', JSON.stringify(studentInfo));
    console.log('📝 Student registered:', studentInfo);
    navigate('/quiz');
  };

  const handleAdminLogin = () => {
    setAdminError('');
    
    if (!adminUsername.trim() || !adminPassword.trim()) {
      setAdminError('Username and password are required.');
      return;
    }
    
    const correctUsername = "admin";
    const correctPassword = "admin123";
    
    if (adminUsername === correctUsername && adminPassword === correctPassword) {
      localStorage.setItem('adminAuth', 'true');
      setShowAdminLoginModal(false);
      setAdminUsername('');
      setAdminPassword('');
      setAdminError('');
      navigate('/admin');
    } else {
      setAdminError('Invalid credentials. Please try again.');
    }
  };

  return (
    <div className="registration-page">
      <div className="registration-wrapper">
        {/* Institute Header */}
        <div className="institution-banner">
          <div className="institution-brand">
            <div className="logo-wrapper">
              <img src={shamsiLogo} alt="Shamsi Institute" className="brand-logo" />
            </div>
            <div className="brand-content">
              <h1 className="institution-title">Shamsi Institute</h1>
              <p className="institution-subtitle">Center for Professional Excellence</p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="registration-content">
          <div className="content-header">
            <h2 className="page-title">Student Registration</h2>
            <p className="page-description">
              Complete the registration form to begin your skills assessment.
              All students will get mixed questions from all courses.
            </p>
          </div>

          <div className="registration-form">
            <div className="form-section">
              <div className="input-field">
                <label className="field-label">
                  <span className="label-text">Full Name</span>
                  <span className="required-indicator">*</span>
                </label>
                <div className="input-wrapper">
                  <input
                    type="text"
                    placeholder="Enter your complete name"
                    value={studentInfo.name}
                    onChange={(e) => setStudentInfo({...studentInfo, name: e.target.value})}
                    className="text-input"
                  />
                </div>
              </div>

              <div className="input-field">
                <label className="field-label">
                  <span className="label-text">Roll Number</span>
                  <span className="required-indicator">*</span>
                </label>
                <div className="input-wrapper">
                  <input
                    type="text"
                    placeholder="Enter your roll number"
                    value={studentInfo.rollNumber}
                    onChange={(e) => setStudentInfo({...studentInfo, rollNumber: e.target.value.toUpperCase()})}
                    className="text-input"
                  />
                </div>
              </div>

              <div className="input-field">
                <label className="field-label">
                  <span className="label-text">Course Selection</span>
                  <span className="required-indicator">*</span>
                </label>
                <div className="select-wrapper">
                  <select
                    value={studentInfo.course}
                    onChange={(e) => setStudentInfo({...studentInfo, course: e.target.value})}
                    className="select-input"
                  >
                    {courseOptions.map((course, idx) => (
                      <option key={idx} value={course}>{course}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="action-buttons">
              <button 
                onClick={handleStartQuiz}
                className="primary-button"
              >
                Begin Assessment
              </button>
              
              <button 
                onClick={() => setShowAdminLoginModal(true)}
                className="secondary-button"
              >
                Administrator Access
              </button>
            </div>

            <div className="form-footer">
              <div className="notice-box">
                <div className="notice-content">
                  <p className="notice-text">
                    <strong>Note:</strong> All students receive mixed questions from all available courses for comprehensive assessment.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Admin Login Modal */}
        {showAdminLoginModal && (
          <div className="modal-layer">
            <div className="modal-container">
              <div className="modal-card">
                <div className="modal-header">
                  <h3 className="modal-title">Administrator Access</h3>
                  <button 
                    onClick={() => setShowAdminLoginModal(false)}
                    className="modal-close"
                  >
                    ✕
                  </button>
                </div>
                
                <div className="modal-body">
                  {adminError && (
                    <div className="alert-message error">
                      <p>{adminError}</p>
                    </div>
                  )}
                  
                  <div className="modal-form">
                    <div className="input-field">
                      <label className="field-label">Username</label>
                      <div className="input-wrapper">
                        <input 
                          type="text" 
                          placeholder="Enter administrator username"
                          value={adminUsername}
                          onChange={(e) => setAdminUsername(e.target.value)}
                          className="text-input"
                          autoFocus
                        />
                      </div>
                    </div>
                    
                    <div className="input-field">
                      <label className="field-label">Password</label>
                      <div className="input-wrapper">
                        <input 
                          type="password" 
                          placeholder="Enter administrator password"
                          value={adminPassword}
                          onChange={(e) => setAdminPassword(e.target.value)}
                          className="text-input"
                        />
                      </div>
                    </div>
                    
                    <div className="credentials-info">
                      <div className="info-header">
                        Default Credentials
                      </div>
                      <div className="info-grid">
                        <div className="info-item">
                          <span className="info-label">Username:</span>
                          <span className="info-value">admin</span>
                        </div>
                        <div className="info-item">
                          <span className="info-label">Password:</span>
                          <span className="info-value">admin123</span>
                        </div>
                      </div>
                    </div>
                    
                    <button 
                      onClick={handleAdminLogin}
                      className="primary-button full-width"
                    >
                      Authenticate & Continue
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;