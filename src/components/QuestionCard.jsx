import React from 'react';
import './QuestionCard.css';

const QuestionCard = ({ data, onSelectAnswer, selectedAnswer }) => {
  if (!data) {
    return (
      <div className="question-card">
        <div className="error-state">
          <div className="error-icon">📝</div>
          <p>Question not available</p>
        </div>
      </div>
    );
  }

  const isLocked = selectedAnswer !== null && selectedAnswer !== undefined;

  return (
    <div className="question-card">
      {/* Simple Question Number Text */}
      <div className="question-number-text">
         {data.id || '1'}
      </div>

      {/* Question Content */}
       <div className="question-content">

        <div className="question-wrapper">
          <h1 className="question-text">{data.question}</h1>
        </div>
      </div>

      {/* Options */}
      <div className="options-container">
        {data.options.map((option, index) => {
          const isSelected = selectedAnswer === index;
          
          return (
            <div
              key={index}
              className={`option ${isSelected ? 'selected' : ''} ${isLocked ? 'locked' : ''}`}
              onClick={() => {
                if (!isLocked) {
                  onSelectAnswer(index); 
                }
              }}
            >
              <div className="option-content">
                <div className="option-letter-container">
                  <div className={`option-letter ${isSelected ? 'selected' : ''}`}>
                    {String.fromCharCode(65 + index)}
                  </div>
                </div>
                
                <div className="option-text-container">
                  <span className="option-text">{option}</span>
                  
                  {isSelected && (
                    <div className="selected-indicator">
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default QuestionCard;