import React, { useEffect, useState } from "react";

const AdminResults = () => {
  const [results, setResults] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("quizResults") || "[]");
    setResults(data.reverse());
  }, []);

  return (
    <div>
      <h3>Student Results</h3>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Course</th>
            <th>Score</th>
            <th>%</th>
            <th>Status</th>
            <th>View</th>
          </tr>
        </thead>

        <tbody>
          {results.map((r, i) => {
            const pass = r.percentage >= 60;
            return (
              <tr key={i}>
                <td>{r.studentInfo.rollNumber}</td>
                <td>{r.studentInfo.name}</td>
                <td>{r.course}</td>
                <td>{r.score}/{r.totalQuestions}</td>
                <td>{r.percentage.toFixed(1)}%</td>
                <td className={pass ? "pass" : "fail"}>
                  {pass ? "PASS" : "FAIL"}
                </td>
                <td>
                  <button
                    onClick={() =>
                      window.open(
                        `/certificate.html?session=${r.sessionId}`,
                        "_blank"
                      )
                    }
                  >
                    View
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default AdminResults;
