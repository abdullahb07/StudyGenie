import React, { useState } from 'react'
import axios from 'axios'
import Navbar from './components/Navbar'
import PDFUploader from './components/PDFUploader'
import QuestionBox from './components/QuestionBox'
import StudyPlan from './components/StudyPlan'
import QuizSection from './components/QuizSection'
import CoachingFeedback from './components/CoachingFeedback'

// Configure axios base URL
const api = axios.create({
  baseURL: 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json',
  },
})

function App() {
  const [studyPlan, setStudyPlan] = useState(null)
  const [explanation, setExplanation] = useState(null)
  const [quiz, setQuiz] = useState(null)
  const [coaching, setCoaching] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Handle PDF upload and generate study plan
  const handlePDFUpload = async (file) => {
    setLoading(true)
    setError('')
    try {
      const formData = new FormData()
      formData.append('file', file)
      
      const uploadResponse = await api.post('/upload_pdf', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      
      // Generate study plan from uploaded content
      const guideResponse = await api.post('/guide', {
        syllabus_text: uploadResponse.data.content_preview
      })
      
      setStudyPlan(guideResponse.data)
    } catch (err) {
      setError('Failed to upload PDF or generate study plan: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  // Handle question submission
  const handleQuestionSubmit = async (question, context = '') => {
    setLoading(true)
    setError('')
    try {
      const response = await api.post('/explain', {
        question,
        context
      })
      setExplanation(response.data)
    } catch (err) {
      setError('Failed to get explanation: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  // Generate quiz for a topic
  const handleGenerateQuiz = async (topic, difficulty = 'medium') => {
    setLoading(true)
    setError('')
    try {
      const response = await api.post('/quiz', {
        topic,
        difficulty
      })
      setQuiz(response.data)
    } catch (err) {
      setError('Failed to generate quiz: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  // Get coaching feedback
  const handleGetCoaching = async () => {
    setLoading(true)
    setError('')
    try {
      // Sample user history - in a real app, this would come from user data
      const userHistory = {
        sessions_completed: 8,
        quizzes_taken: 4,
        average_score: 78,
        study_streak: 12
      }
      
      const response = await api.post('/coach', {
        user_history: userHistory
      })
      setCoaching(response.data)
    } catch (err) {
      setError('Failed to get coaching feedback: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        {/* Error Display */}
        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        {/* Loading Indicator */}
        {loading && (
          <div className="mb-6 p-4 bg-blue-100 border border-blue-400 text-blue-700 rounded-lg">
            Processing... Please wait.
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Input Sections */}
          <div className="space-y-8">
            {/* PDF Upload Section */}
            <PDFUploader onUpload={handlePDFUpload} />
            
            {/* Question Box Section */}
            <QuestionBox onSubmit={handleQuestionSubmit} />
            
            {/* Quiz Generator */}
            <div className="card">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Generate Quiz</h2>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Enter topic (e.g., Machine Learning)"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && e.target.value.trim()) {
                      handleGenerateQuiz(e.target.value.trim())
                      e.target.value = ''
                    }
                  }}
                />
                <select
                  onChange={(e) => {
                    const topic = document.querySelector('input[placeholder*="topic"]').value.trim()
                    if (topic) {
                      handleGenerateQuiz(topic, e.target.value)
                    }
                  }}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="medium">Medium Difficulty</option>
                  <option value="easy">Easy</option>
                  <option value="hard">Hard</option>
                </select>
              </div>
            </div>

            {/* Coaching Section */}
            <div className="card">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Get Coaching</h2>
              <button
                onClick={handleGetCoaching}
                className="btn-primary w-full"
                disabled={loading}
              >
                Get Personalized Feedback
              </button>
            </div>
          </div>

          {/* Right Column - Results Display */}
          <div className="space-y-8">
            {/* Study Plan Display */}
            {studyPlan && <StudyPlan data={studyPlan} />}
            
            {/* Explanation Display */}
            {explanation && (
              <div className="card">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Explanation</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-700">Question:</h3>
                    <p className="text-gray-600">{explanation.question}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-700">Answer:</h3>
                    <p className="text-gray-600">{explanation.explanation}</p>
                  </div>
                  {explanation.key_concepts && (
                    <div>
                      <h3 className="font-semibold text-gray-700">Key Concepts:</h3>
                      <ul className="list-disc list-inside text-gray-600">
                        {explanation.key_concepts.map((concept, index) => (
                          <li key={index}>{concept}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}
            
            {/* Quiz Display */}
            {quiz && <QuizSection data={quiz} />}
            
            {/* Coaching Feedback Display */}
            {coaching && <CoachingFeedback data={coaching} />}
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
