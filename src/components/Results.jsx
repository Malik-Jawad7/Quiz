import React, { useState } from 'react';
import ResultScreen from './ResultScreen';

const Results = ({ quizConfig, questions }) => {
  const results = JSON.parse(localStorage.getItem('quizResults') || '[]');
  const [viewResult, setViewResult] = useState(null);

  if (viewResult) {
    return (
      <ResultScreen
        {...viewResult}
        passingPercentage={quizConfig.passingPercentage}
        filteredQuestions={questions}
        onRetake={() => setViewResult(null)}
      />
    );
  }

  return (
    <>
      <h2>Results</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Roll</th>
            <th>Score</th>
            <th>Status</th>
            <th>View</th>
          </tr>
        </thead>
        <tbody>
          {results.map((r) => {
            const percent = (r.score / r.totalPoints) * 100;
            return (
              <tr key={r.id}>
                <td>{r.studentInfo.name}</td>
                <td>{r.studentInfo.rollNo}</td>
                <td>{r.score}/{r.totalPoints}</td>
                <td className={percent >= quizConfig.passingPercentage ? 'pass' : 'fail'}>
                  {percent >= quizConfig.passingPercentage ? 'PASS' : 'FAIL'}
                </td>
                <td>
                  <button onClick={() => setViewResult(r)}>View</button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
};

export default Results;
