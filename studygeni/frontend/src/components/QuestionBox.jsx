import React, { useState } from 'react'

const QuestionBox = ({ onSubmit }) => {
  const [question, setQuestion] = useState('')
  const [context, setContext] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (question.trim() && onSubmit) {
      onSubmit(question.trim(), context.trim())
      setQuestion('')
      setContext('')
    }
  }

  return (
    <div id="study" className="card">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Ask a Question</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Question Input */}
        <div>
          <label htmlFor="question" className="block text-sm font-medium text-gray-700 mb-2">
            Your Question
          </label>
          <textarea
            id="question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="What would you like to understand better? (e.g., 'Explain machine learning algorithms')"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
            rows={3}
            required
          />
        </div>

        {/* Context Input */}
        <div>
          <label htmlFor="context" className="block text-sm font-medium text-gray-700 mb-2">
            Additional Context (Optional)
          </label>
          <textarea
            id="context"
            value={context}
            onChange={(e) => setContext(e.target.value)}
            placeholder="Provide any relevant context, course material, or specific focus areas..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
            rows={2}
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!question.trim()}
          className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
            question.trim()
              ? 'bg-primary-600 hover:bg-primary-700 text-white'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          Get AI Explanation
        </button>
      </form>

      {/* Quick Questions */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Quick Questions</h3>
        <div className="grid grid-cols-1 gap-2">
          {[
            "Explain this concept in simple terms",
            "What are the key points I should remember?",
            "How does this relate to real-world applications?",
            "What are common mistakes to avoid?"
          ].map((quickQuestion, index) => (
            <button
              key={index}
              onClick={() => {
                setQuestion(quickQuestion)
              }}
              className="text-left px-3 py-2 text-sm text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded transition-colors"
            >
              {quickQuestion}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default QuestionBox
