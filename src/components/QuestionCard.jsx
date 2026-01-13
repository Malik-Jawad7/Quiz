import React, { useState, useEffect } from 'react';
import './QuestionCard.css';

const QuestionCard = ({ 
  data, 
  onSelectAnswer, 
  selectedAnswer, 
  currentQuestion, 
  totalQuestions, 
  studentInfo 
}) => {
  const [isLocked, setIsLocked] = useState(false);

  useEffect(() => {
    setIsLocked(selectedAnswer !== null && selectedAnswer !== undefined);
  }, [selectedAnswer]);

  if (!data) {
    return (
      <div className="question-card">
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Loading question...</p>
        </div>
      </div>
    );
  }

  const handleOptionClick = (optionIndex) => {
    if (!isLocked) {
      onSelectAnswer(optionIndex);
    }
  };

  const optionLetters = ['A', 'B', 'C', 'D'];

  return (
    <div className="question-card-column">
      {/* Top Section - Question Number & Course */}
      <div className="card-top-section">
        <div className="question-counter-column">
          <span className="current-question-num">{currentQuestion + 1}</span>
          <span className="separator">/</span>
          <span className="total-questions-num">{totalQuestions}</span>
        </div>
        <div className="course-info-column">
          <span className="course-tag-column">{data.category}</span>
        </div>
      </div>

      {/* Middle Section - Question Text */}
      <div className="question-section-column">
        <div className="question-text-column">
          {data.question}
        </div>
      </div>

      {/* Bottom Section - Options in Column */}
      <div className="options-section-column">
        <div className="options-header-column">
          <span className="options-title-column">Select your answer:</span>
        </div>
        
        <div className="options-list-column">
          {data.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            
            return (
              <div 
                key={index}
                className={`option-row ${isSelected ? 'selected' : ''} ${isLocked ? 'locked' : ''}`}
                onClick={() => handleOptionClick(index)}
              >
                <div className="option-row-content">
                  <div className="option-indicator-column">
                    <div className={`option-circle ${isSelected ? 'selected' : ''}`}>
                      <span className="option-letter-column">{optionLetters[index]}</span>
                    </div>
                  </div>
                  <div className="option-text-column-wrapper">
                    <div className="option-text-column">{option}</div>
                  </div>
                  {isSelected && (
                    <div className="selection-check-column">
                      <svg className="check-icon-column" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Status Indicator */}
        <div className="status-indicator-column">
          <div className={`status-badge ${isLocked ? 'answered' : 'pending'}`}>
            <div className="status-icon-column">
              {isLocked ? '✓' : '?'}
            </div>
            <span className="status-text-column">
              {isLocked ? 'Answered' : 'Pending Answer'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionCard;