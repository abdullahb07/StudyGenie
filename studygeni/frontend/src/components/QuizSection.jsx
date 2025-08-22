import React, { useState } from 'react'

const QuizSection = ({ data }) => {
  const [selectedAnswers, setSelectedAnswers] = useState({})
  const [showResults, setShowResults] = useState(false)

  if (!data) return null

  const handleAnswerSelect = (questionId, answerIndex) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }))
  }

  const handleSubmitQuiz = () => {
    setShowResults(true)
  }

  const resetQuiz = () => {
    setSelectedAnswers({})
    setShowResults(false)
  }

  const calculateScore = () => {
    let correct = 0
    data.questions?.forEach(question => {
      if (selectedAnswers[question.id] === question.correct_answer) {
        correct++
      }
    })
    return correct
  }

  const score = calculateScore()
  const totalQuestions = data.questions?.length || 0

  return (
    <div id="quiz" className="card">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Quiz: {data.topic}</h2>
          <p className="text-sm text-gray-600">
            Difficulty: <span className="capitalize font-medium">{data.difficulty}</span>
          </p>
        </div>
        {showResults && (
          <div className="text-right">
            <div className={`text-2xl font-bold ${score >= data.passing_score ? 'text-green-600' : 'text-red-600'}`}>
              {score}/{totalQuestions}
            </div>
            <p className="text-sm text-gray-600">
              {score >= data.passing_score ? 'Passed!' : 'Keep studying!'}
            </p>
          </div>
        )}
      </div>

      <p className="text-gray-600 mb-6">{data.description}</p>

      {/* Questions */}
      <div className="space-y-6">
        {data.questions?.map((question, questionIndex) => (
          <div key={question.id} className="p-4 border border-gray-200 rounded-lg">
            <h3 className="font-medium text-gray-800 mb-4">
              {questionIndex + 1}. {question.question}
            </h3>
            
            <div className="space-y-2">
              {question.options?.map((option, optionIndex) => {
                const isSelected = selectedAnswers[question.id] === optionIndex
                const isCorrect = optionIndex === question.correct_answer
                const showCorrect = showResults && isCorrect
                const showIncorrect = showResults && isSelected && !isCorrect
                
                return (
                  <label
                    key={optionIndex}
                    className={`flex items-center p-3 rounded-lg cursor-pointer transition-colors ${
                      showCorrect 
                        ? 'bg-green-100 border-green-300 text-green-800' 
                        : showIncorrect 
                        ? 'bg-red-100 border-red-300 text-red-800'
                        : isSelected 
                        ? 'bg-primary-50 border-primary-300' 
                        : 'bg-gray-50 hover:bg-gray-100 border-gray-200'
                    } border`}
                  >
                    <input
                      type="radio"
                      name={`question-${question.id}`}
                      value={optionIndex}
                      checked={isSelected}
                      onChange={() => handleAnswerSelect(question.id, optionIndex)}
                      disabled={showResults}
                      className="mr-3"
                    />
                    <span className="flex-1">{option}</span>
                    {showCorrect && (
                      <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                    {showIncorrect && (
                      <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    )}
                  </label>
                )
              })}
            </div>
            
            {/* Show explanation after results */}
            {showResults && (
              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-800 mb-1">Explanation:</h4>
                <p className="text-blue-700 text-sm">{question.explanation}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Quiz Actions */}
      <div className="mt-6 flex space-x-4">
        {!showResults ? (
          <button
            onClick={handleSubmitQuiz}
            disabled={Object.keys(selectedAnswers).length !== totalQuestions}
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
              Object.keys(selectedAnswers).length === totalQuestions
                ? 'bg-primary-600 hover:bg-primary-700 text-white'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Submit Quiz
          </button>
        ) : (
          <button
            onClick={resetQuiz}
            className="flex-1 btn-secondary"
          >
            Retake Quiz
          </button>
        )}
      </div>
    </div>
  )
}

export default QuizSection
