// import React from 'react';
// import './Settings.css'; // Add CSS file if needed

// const Settings = ({ quizConfig, setQuizConfig }) => {
//   const updateConfig = (key, value) => {
//     setQuizConfig({ ...quizConfig, [key]: value });
//     localStorage.setItem('quizConfig', JSON.stringify({ ...quizConfig, [key]: value }));
//   };

//   return (
//     <div className="settings-container">
//       <h2>⚙ Quiz Settings</h2>
      
//       <div className="settings-card">
//         <div className="setting-item">
//           <label>
//             📊 Passing Percentage ({quizConfig.passingPercentage}%)
//           </label>
//           <div className="slider-container">
//             <input
//               type="range"
//               min="0"
//               max="100"
//               value={quizConfig.passingPercentage}
//               onChange={(e) => updateConfig('passingPercentage', +e.target.value)}
//               className="slider"
//             />
//             <div className="slider-value">{quizConfig.passingPercentage}%</div>
//           </div>
//           <p className="setting-description">
//             Minimum score required to pass the quiz
//           </p>
//         </div>

//         <div className="setting-item">
//           <label>⏱ Time Limit (minutes)</label>
//           <input
//             type="number"
//             min="1"
//             max="180"
//             value={quizConfig.timeLimit || 30}
//             onChange={(e) => updateConfig('timeLimit', +e.target.value)}
//           />
//           <p className="setting-description">
//             Total time allowed for the quiz (0 for unlimited)
//           </p>
//         </div>

//         <div className="setting-item">
//           <label>🔢 Questions per Quiz</label>
//           <input
//             type="number"
//             min="1"
//             max="50"
//             value={quizConfig.questionsPerQuiz || 10}
//             onChange={(e) => updateConfig('questionsPerQuiz', +e.target.value)}
//           />
//           <p className="setting-description">
//             Number of questions in each quiz attempt
//           </p>
//         </div>

//         <div className="setting-item">
//           <label>🔄 Allow Retakes</label>
//           <select
//             value={quizConfig.allowRetakes ? 'true' : 'false'}
//             onChange={(e) => updateConfig('allowRetakes', e.target.value === 'true')}
//           >
//             <option value="true">Yes</option>
//             <option value="false">No</option>
//           </select>
//           <p className="setting-description">
//             Allow students to retake the quiz
//           </p>
//         </div>

//         <div className="setting-item">
//           <label>👁️ Show Results Immediately</label>
//           <select
//             value={quizConfig.showResults ? 'true' : 'false'}
//             onChange={(e) => updateConfig('showResults', e.target.value === 'true')}
//           >
//             <option value="true">Yes</option>
//             <option value="false">No</option>
//           </select>
//           <p className="setting-description">
//             Show results to students immediately after quiz completion
//           </p>
//         </div>
//       </div>

//       <div className="settings-actions">
//         <button 
//           className="reset-btn"
//           onClick={() => {
//             const defaultConfig = {
//               passingPercentage: 60,
//               timeLimit: 30,
//               questionsPerQuiz: 10,
//               allowRetakes: true,
//               showResults: true
//             };
//             setQuizConfig(defaultConfig);
//             localStorage.setItem('quizConfig', JSON.stringify(defaultConfig));
//           }}
//         >
//           🔄 Reset to Defaults
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Settings;