// api/index.js - Frontend API client
const API_BASE_URL = 'http://localhost:5000/api';

const api = {
  // Questions API
  question: {
    getAllQuestions: async () => {
      const response = await fetch(`${API_BASE_URL}/quiz/questions`);
      if (!response.ok) throw new Error('Failed to fetch questions');
      return response.json();
    },
    
    getQuestionsByCourse: async (course) => {
      const response = await fetch(`${API_BASE_URL}/quiz/questions?course=${course}`);
      if (!response.ok) throw new Error('Failed to fetch questions');
      return response.json();
    },
    
    getQuestionsByBatchAndCourse: async (batch, course) => {
      const response = await fetch(`${API_BASE_URL}/quiz/questions/batch/${batch}/course/${course}`);
      if (!response.ok) throw new Error('Failed to fetch questions');
      return response.json();
    },
    
    addQuestion: async (questionData) => {
      const response = await fetch(`${API_BASE_URL}/quiz/questions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(questionData)
      });
      if (!response.ok) throw new Error('Failed to add question');
      return response.json();
    },
    
    updateQuestion: async (id, questionData) => {
      const response = await fetch(`${API_BASE_URL}/quiz/questions/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(questionData)
      });
      if (!response.ok) throw new Error('Failed to update question');
      return response.json();
    },
    
    deleteQuestion: async (id) => {
      const response = await fetch(`${API_BASE_URL}/quiz/questions/${id}`, {
        method: 'DELETE'
      });
      if (!response.ok) throw new Error('Failed to delete question');
      return response.json();
    },
    
    getFilters: async () => {
      const response = await fetch(`${API_BASE_URL}/quiz/filters`);
      if (!response.ok) throw new Error('Failed to fetch filters');
      return response.json();
    }
  },
  
  // Results API
  results: {
    getAllResults: async (page = 1, limit = 20) => {
      const response = await fetch(`${API_BASE_URL}/results?page=${page}&limit=${limit}`);
      if (!response.ok) throw new Error('Failed to fetch results');
      return response.json();
    },
    
    saveResult: async (resultData) => {
      const response = await fetch(`${API_BASE_URL}/results`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(resultData)
      });
      if (!response.ok) throw new Error('Failed to save result');
      return response.json();
    },
    
    getResultsByBatch: async (batch, page = 1) => {
      const response = await fetch(`${API_BASE_URL}/results/batch/${batch}?page=${page}`);
      if (!response.ok) throw new Error('Failed to fetch batch results');
      return response.json();
    },
    
    getStatistics: async () => {
      const response = await fetch(`${API_BASE_URL}/results/stats/summary`);
      if (!response.ok) throw new Error('Failed to fetch statistics');
      return response.json();
    }
  },
  
  // Admin API
  admin: {
    getDashboard: async () => {
      const response = await fetch(`${API_BASE_URL}/admin/dashboard`, {
        headers: { 'admin-token': 'admin123' }
      });
      if (!response.ok) throw new Error('Failed to fetch dashboard');
      return response.json();
    },
    
    getBatches: async () => {
      const response = await fetch(`${API_BASE_URL}/admin/batches`, {
        headers: { 'admin-token': 'admin123' }
      });
      if (!response.ok) throw new Error('Failed to fetch batches');
      return response.json();
    },
    
    getCourses: async () => {
      const response = await fetch(`${API_BASE_URL}/admin/courses`, {
        headers: { 'admin-token': 'admin123' }
      });
      if (!response.ok) throw new Error('Failed to fetch courses');
      return response.json();
    },
    
    exportResults: async (filters = {}) => {
      const queryParams = new URLSearchParams(filters).toString();
      const response = await fetch(`${API_BASE_URL}/admin/export/results?${queryParams}`, {
        headers: { 'admin-token': 'admin123' }
      });
      if (!response.ok) throw new Error('Failed to export results');
      return response.blob();
    }
  },
  
  // Quiz API
  quiz: {
    getRandomQuestions: async (course, count = 30, batch = 'Batch 2024') => {
      const response = await fetch(
        `${API_BASE_URL}/quiz/quiz/random?course=${course}&count=${count}&batch=${batch}`
      );
      if (!response.ok) throw new Error('Failed to fetch quiz questions');
      return response.json();
    }
  }
};

export default api;