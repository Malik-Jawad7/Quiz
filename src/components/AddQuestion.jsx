// import React, { useState } from 'react';
// // Remove this line: import "./AddQuestion.css";

// const AddQuestion = ({ questions, setQuestions }) => {
//   const [q, setQ] = useState({
//     question: '',
//     options: ['', '', '', ''],
//     correctAnswer: 0,
//     category: 'General',
//     points: 10
//   });

//   const saveQuestion = () => {
//     if (!q.question.trim()) {
//       alert('Please enter a question');
//       return;
//     }
    
//     if (q.options.some(option => !option.trim())) {
//       alert('Please fill all options');
//       return;
//     }

//     const newQuestion = {
//       ...q,
//       id: Date.now(),
//       options: q.options.map(opt => opt.trim())
//     };
    
//     const updated = [...questions, newQuestion];
//     setQuestions(updated);
//     localStorage.setItem('quizQuestions', JSON.stringify(updated));
    
//     // Reset form
//     setQ({
//       question: '',
//       options: ['', '', '', ''],
//       correctAnswer: 0,
//       category: 'General',
//       points: 10
//     });
    
//     alert('Question Added Successfully!');
//   };

//   return (
//     <div style={styles.container}>
//       <h2>➕ Add New Question</h2>
      
//       <div style={styles.formGroup}>
//         <label style={styles.label}>Question Text:</label>
//         <textarea
//           placeholder="Enter your question here..."
//           value={q.question}
//           onChange={(e) => setQ({ ...q, question: e.target.value })}
//           rows={3}
//           style={styles.textarea}
//         />
//       </div>

//       <div style={styles.formGroup}>
//         <label style={styles.label}>Options:</label>
//         {q.options.map((option, index) => (
//           <div key={index} style={styles.optionGroup}>
//             <span style={styles.optionLabel}>Option {index + 1}:</span>
//             <input
//               type="text"
//               placeholder={`Enter option ${index + 1}`}
//               value={option}
//               onChange={(e) => {
//                 const opts = [...q.options];
//                 opts[index] = e.target.value;
//                 setQ({ ...q, options: opts });
//               }}
//               style={styles.input}
//             />
//           </div>
//         ))}
//       </div>

//       <div style={styles.formGroup}>
//         <label style={styles.label}>Correct Answer:</label>
//         <select 
//           value={q.correctAnswer} 
//           onChange={(e) => setQ({ ...q, correctAnswer: +e.target.value })}
//           style={styles.select}
//         >
//           {q.options.map((_, index) => (
//             <option key={index} value={index}>
//               Option {index + 1}
//             </option>
//           ))}
//         </select>
//       </div>

//       <div style={styles.formRow}>
//         <div style={styles.formGroup}>
//           <label style={styles.label}>Category:</label>
//           <input
//             type="text"
//             placeholder="e.g., General, Math, Science"
//             value={q.category}
//             onChange={(e) => setQ({ ...q, category: e.target.value })}
//             style={styles.input}
//           />
//         </div>

//         <div style={styles.formGroup}>
//           <label style={styles.label}>Points:</label>
//           <input
//             type="number"
//             min="1"
//             value={q.points}
//             onChange={(e) => setQ({ ...q, points: +e.target.value })}
//             style={styles.input}
//           />
//         </div>
//       </div>

//       <button style={styles.saveButton} onClick={saveQuestion}>
//         💾 Save Question
//       </button>
//     </div>
//   );
// };

// const styles = {
//   container: {
//     padding: '20px',
//     maxWidth: '800px',
//     margin: '0 auto',
//     backgroundColor: '#fff',
//     borderRadius: '10px',
//     boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
//   },
//   formGroup: {
//     marginBottom: '20px',
//   },
//   label: {
//     display: 'block',
//     marginBottom: '8px',
//     fontWeight: '600',
//     color: '#333',
//   },
//   textarea: {
//     width: '100%',
//     padding: '10px',
//     border: '1px solid #ddd',
//     borderRadius: '5px',
//     fontSize: '16px',
//     fontFamily: 'inherit',
//     resize: 'vertical',
//   },
//   optionGroup: {
//     display: 'flex',
//     alignItems: 'center',
//     marginBottom: '10px',
//   },
//   optionLabel: {
//     width: '80px',
//     fontWeight: '500',
//   },
//   input: {
//     flex: 1,
//     padding: '10px',
//     border: '1px solid #ddd',
//     borderRadius: '5px',
//     fontSize: '16px',
//   },
//   select: {
//     width: '100%',
//     padding: '10px',
//     border: '1px solid #ddd',
//     borderRadius: '5px',
//     fontSize: '16px',
//     backgroundColor: 'white',
//   },
//   formRow: {
//     display: 'grid',
//     gridTemplateColumns: '1fr 1fr',
//     gap: '20px',
//   },
//   saveButton: {
//     backgroundColor: '#4CAF50',
//     color: 'white',
//     padding: '12px 24px',
//     border: 'none',
//     borderRadius: '5px',
//     fontSize: '16px',
//     cursor: 'pointer',
//     fontWeight: '600',
//     width: '100%',
//     marginTop: '20px',
//     transition: 'background-color 0.3s',
//   },
//   saveButtonHover: {
//     backgroundColor: '#45a049',
//   },
// };

// // Add hover effect
// styles.saveButton[':hover'] = styles.saveButtonHover;

// export default AddQuestion;