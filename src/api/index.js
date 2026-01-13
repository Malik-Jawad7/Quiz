// src/api/index.js - Complete API Client
const API_BASE_URL = 'http://localhost:5000/api';

const api = {
  // Questions API
  question: {
    getAllQuestions: async (filters = {}) => {
      try {
        const queryParams = new URLSearchParams(filters).toString();
        const response = await fetch(`${API_BASE_URL}/quiz/questions?${queryParams}`);
        if (!response.ok) throw new Error('Failed to fetch questions');
        return response.json();
      } catch (error) {
        console.error('API Error - getAllQuestions:', error);
        throw error;
      }
    },
    
    getQuestionsByCourse: async (course) => {
      try {
        const response = await fetch(`${API_BASE_URL}/quiz/questions/course/${course}`);
        if (!response.ok) throw new Error('Failed to fetch questions');
        return response.json();
      } catch (error) {
        console.error('API Error - getQuestionsByCourse:', error);
        throw error;
      }
    },
    
    getQuestionsByBatchAndCourse: async (batch, course) => {
      try {
        const response = await fetch(`${API_BASE_URL}/quiz/questions/batch/${batch}/course/${course}`);
        if (!response.ok) throw new Error('Failed to fetch questions');
        return response.json();
      } catch (error) {
        console.error('API Error - getQuestionsByBatchAndCourse:', error);
        throw error;
      }
    },
    
    addQuestion: async (questionData) => {
      try {
        const response = await fetch(`${API_BASE_URL}/quiz/questions`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(questionData)
        });
        if (!response.ok) throw new Error('Failed to add question');
        return response.json();
      } catch (error) {
        console.error('API Error - addQuestion:', error);
        throw error;
      }
    },
    
    updateQuestion: async (id, questionData) => {
      try {
        const response = await fetch(`${API_BASE_URL}/quiz/questions/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(questionData)
        });
        if (!response.ok) throw new Error('Failed to update question');
        return response.json();
      } catch (error) {
        console.error('API Error - updateQuestion:', error);
        throw error;
      }
    },
    
    deleteQuestion: async (id) => {
      try {
        const response = await fetch(`${API_BASE_URL}/quiz/questions/${id}`, {
          method: 'DELETE'
        });
        if (!response.ok) throw new Error('Failed to delete question');
        return response.json();
      } catch (error) {
        console.error('API Error - deleteQuestion:', error);
        throw error;
      }
    },
    
    getFilters: async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/quiz/filters`);
        if (!response.ok) throw new Error('Failed to fetch filters');
        return response.json();
      } catch (error) {
        console.error('API Error - getFilters:', error);
        throw error;
      }
    },
    
    searchQuestions: async (searchParams) => {
      try {
        const queryParams = new URLSearchParams(searchParams).toString();
        const response = await fetch(`${API_BASE_URL}/quiz/search?${queryParams}`);
        if (!response.ok) throw new Error('Failed to search questions');
        return response.json();
      } catch (error) {
        console.error('API Error - searchQuestions:', error);
        throw error;
      }
    }
  },
  
  // Results API
  results: {
    getAllResults: async (page = 1, limit = 20) => {
      try {
        const response = await fetch(`${API_BASE_URL}/results?page=${page}&limit=${limit}`);
        if (!response.ok) throw new Error('Failed to fetch results');
        return response.json();
      } catch (error) {
        console.error('API Error - getAllResults:', error);
        throw error;
      }
    },
    
    saveResult: async (resultData) => {
      try {
        const response = await fetch(`${API_BASE_URL}/results`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(resultData)
        });
        if (!response.ok) throw new Error('Failed to save result');
        return response.json();
      } catch (error) {
        console.error('API Error - saveResult:', error);
        throw error;
      }
    },
    
    getResultsByBatch: async (batch, page = 1) => {
      try {
        const response = await fetch(`${API_BASE_URL}/results/batch/${batch}?page=${page}`);
        if (!response.ok) throw new Error('Failed to fetch batch results');
        return response.json();
      } catch (error) {
        console.error('API Error - getResultsByBatch:', error);
        throw error;
      }
    },
    
    getStatistics: async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/results/stats/summary`);
        if (!response.ok) throw new Error('Failed to fetch statistics');
        return response.json();
      } catch (error) {
        console.error('API Error - getStatistics:', error);
        throw error;
      }
    },
    
    checkAttempt: async (rollNumber) => {
      try {
        const response = await fetch(`${API_BASE_URL}/results/check-attempt/${rollNumber}`);
        if (!response.ok) throw new Error('Failed to check attempt');
        return response.json();
      } catch (error) {
        console.error('API Error - checkAttempt:', error);
        throw error;
      }
    }
  },
  
  // Admin API
  admin: {
    getDashboard: async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/admin/dashboard`, {
          headers: { 'admin-token': 'admin123' }
        });
        if (!response.ok) throw new Error('Failed to fetch dashboard');
        return response.json();
      } catch (error) {
        console.error('API Error - getDashboard:', error);
        throw error;
      }
    },
    
    getBatches: async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/admin/batches`, {
          headers: { 'admin-token': 'admin123' }
        });
        if (!response.ok) throw new Error('Failed to fetch batches');
        return response.json();
      } catch (error) {
        console.error('API Error - getBatches:', error);
        throw error;
      }
    },
    
    getCourses: async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/admin/courses`, {
          headers: { 'admin-token': 'admin123' }
        });
        if (!response.ok) throw new Error('Failed to fetch courses');
        return response.json();
      } catch (error) {
        console.error('API Error - getCourses:', error);
        throw error;
      }
    },
    
    exportResults: async (filters = {}) => {
      try {
        const queryParams = new URLSearchParams(filters).toString();
        const response = await fetch(`${API_BASE_URL}/admin/export/results?${queryParams}`, {
          headers: { 'admin-token': 'admin123' }
        });
        if (!response.ok) throw new Error('Failed to export results');
        return response.blob();
      } catch (error) {
        console.error('API Error - exportResults:', error);
        throw error;
      }
    },
    
    getSettings: async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/admin/settings`, {
          headers: { 'admin-token': 'admin123' }
        });
        if (!response.ok) throw new Error('Failed to fetch settings');
        return response.json();
      } catch (error) {
        console.error('API Error - getSettings:', error);
        throw error;
      }
    }
  },
  
  // Quiz API
  quiz: {
    getRandomQuestions: async (course, count = 30, batch = 'Batch 2024') => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/quiz/quiz/random?course=${course}&count=${count}&batch=${batch}`
        );
        if (!response.ok) throw new Error('Failed to fetch quiz questions');
        return response.json();
      } catch (error) {
        console.error('API Error - getRandomQuestions:', error);
        throw error;
      }
    },
    
    getQuestionStats: async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/quiz/stats`);
        if (!response.ok) throw new Error('Failed to fetch question stats');
        return response.json();
      } catch (error) {
        console.error('API Error - getQuestionStats:', error);
        throw error;
      }
    }
  }
};

export default api;