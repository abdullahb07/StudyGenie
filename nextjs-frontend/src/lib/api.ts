import axios, { AxiosError } from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 seconds timeout
});

// Request interceptor for debugging
api.interceptors.request.use(
  (config) => {
    console.log(`[API Request] ${config.method?.toUpperCase()} ${config.url}`, config.data);
    return config;
  },
  (error) => {
    console.error('[API Request Error]', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    console.log(`[API Response] ${response.status}`, response.data);
    return response;
  },
  (error: AxiosError) => {
    console.error('[API Response Error]', error.response?.data || error.message);
    
    // Handle different error types
    if (error.code === 'ECONNABORTED') {
      throw new Error('Request timeout. Please try again.');
    }
    
    if (error.response?.status === 500) {
      throw new Error('Server error. Please try again later.');
    }
    
    if (error.response?.status === 404) {
      throw new Error('Service not found. Please check if the backend is running.');
    }
    
    throw error;
  }
);

// Types for our API responses
export interface StudyPlan {
  course_overview: string;
  weekly_schedule: Array<{
    week: number;
    topic: string;
    tasks: string[];
    estimated_hours: number;
  }>;
  study_tips: string[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correct_answer: number;
  explanation: string;
}

export interface Quiz {
  topic: string;
  difficulty: string;
  description: string;
  questions: QuizQuestion[];
  total_questions: number;
  passing_score: number;
}

export interface Explanation {
  question: string;
  explanation: string;
  key_concepts: string[];
  examples: string[];
  further_reading: string[];
}

export interface CoachingFeedback {
  performance_summary: {
    sessions_completed: number;
    quizzes_taken: number;
    average_score: number;
    study_streak: number;
  };
  motivational_message: string;
  personalized_recommendations: string[];
  next_goals: string[];
  study_tips: string[];
  encouragement: string;
}

// API service functions
export const apiService = {
  // Health check
  async healthCheck() {
    try {
      const response = await api.get('/');
      return response.data;
    } catch (error) {
      console.error('Health check failed:', error);
      throw new Error('Unable to connect to the server. Please ensure the backend is running on http://localhost:8000');
    }
  },

  // Upload PDF and get content preview
  async uploadPDF(file: File) {
    try {
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await api.post('/upload_pdf', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      console.error('PDF upload failed:', error);
      throw new Error('Failed to upload PDF. Please check the file format and try again.');
    }
  },

  // Generate study plan from syllabus text
  async generateStudyPlan(syllabusText: string): Promise<StudyPlan> {
    try {
      const response = await api.post('/guide', {
        syllabus_text: syllabusText,
      });
      return response.data;
    } catch (error) {
      console.error('Study plan generation failed:', error);
      throw new Error('Failed to generate study plan. Please try again.');
    }
  },

  // Get explanation for a question
  async getExplanation(question: string, context: string = ''): Promise<Explanation> {
    try {
      const response = await api.post('/explain', {
        question,
        context,
      });
      return response.data;
    } catch (error) {
      console.error('Explanation request failed:', error);
      throw new Error('Failed to get explanation. Please try again.');
    }
  },

  // Generate quiz for a topic
  async generateQuiz(topic: string, difficulty: 'easy' | 'medium' | 'hard' = 'medium'): Promise<Quiz> {
    try {
      const response = await api.post('/quiz', {
        topic,
        difficulty,
      });
      return response.data;
    } catch (error) {
      console.error('Quiz generation failed:', error);
      throw new Error('Failed to generate quiz. Please try again.');
    }
  },

  // Get coaching feedback
  async getCoachingFeedback(userHistory: any): Promise<CoachingFeedback> {
    try {
      const response = await api.post('/coach', {
        user_history: userHistory,
      });
      return response.data;
    } catch (error) {
      console.error('Coaching feedback request failed:', error);
      throw new Error('Failed to get coaching feedback. Please try again.');
    }
  },

  // Ask a general question (using the /ask endpoint)
  async askQuestion(question: string) {
    try {
      const response = await api.post('/ask', {
        question,
      });
      return response.data;
    } catch (error) {
      console.error('Question request failed:', error);
      throw new Error('Failed to process question. Please try again.');
    }
  },
};

export default api;
