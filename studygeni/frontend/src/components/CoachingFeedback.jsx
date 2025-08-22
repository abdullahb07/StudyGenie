import React from 'react'

const CoachingFeedback = ({ data }) => {
  if (!data) return null

  const getScoreColor = (score) => {
    if (score >= 85) return 'text-green-600'
    if (score >= 70) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getStreakColor = (streak) => {
    if (streak >= 14) return 'text-purple-600'
    if (streak >= 7) return 'text-blue-600'
    return 'text-gray-600'
  }

  return (
    <div id="coach" className="card">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Coaching Feedback</h2>
      
      {/* Performance Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <div className="text-2xl font-bold text-gray-800">
            {data.performance_summary?.sessions_completed || 0}
          </div>
          <div className="text-sm text-gray-600">Sessions</div>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <div className="text-2xl font-bold text-gray-800">
            {data.performance_summary?.quizzes_taken || 0}
          </div>
          <div className="text-sm text-gray-600">Quizzes</div>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <div className={`text-2xl font-bold ${getScoreColor(data.performance_summary?.average_score || 0)}`}>
            {data.performance_summary?.average_score || 0}%
          </div>
          <div className="text-sm text-gray-600">Avg Score</div>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <div className={`text-2xl font-bold ${getStreakColor(data.performance_summary?.study_streak || 0)}`}>
            {data.performance_summary?.study_streak || 0}
          </div>
          <div className="text-sm text-gray-600">Day Streak</div>
        </div>
      </div>

      {/* Motivational Message */}
      <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
        <h3 className="font-semibold text-blue-800 mb-2">Motivation</h3>
        <p className="text-blue-700">{data.motivational_message}</p>
      </div>

      {/* Personalized Recommendations */}
      <div className="mb-6">
        <h3 className="font-semibold text-gray-800 mb-3">Personalized Recommendations</h3>
        <div className="space-y-2">
          {data.personalized_recommendations?.map((recommendation, index) => (
            <div key={index} className="flex items-start space-x-3 p-3 bg-yellow-50 rounded-lg">
              <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-yellow-800 text-sm">{recommendation}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Next Goals */}
      <div className="mb-6">
        <h3 className="font-semibold text-gray-800 mb-3">Next Goals</h3>
        <div className="space-y-2">
          {data.next_goals?.map((goal, index) => (
            <label key={index} className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg cursor-pointer hover:bg-green-100 transition-colors">
              <input type="checkbox" className="rounded text-green-600" />
              <span className="text-green-800 text-sm">{goal}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Study Tips */}
      <div className="mb-6">
        <h3 className="font-semibold text-gray-800 mb-3">Study Tips</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {data.study_tips?.map((tip, index) => (
            <div key={index} className="flex items-start space-x-2 p-3 bg-purple-50 rounded-lg">
              <svg className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" clipRule="evenodd" />
              </svg>
              <span className="text-purple-700 text-sm">{tip}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Encouragement */}
      <div className="p-4 bg-gradient-to-r from-pink-50 to-orange-50 rounded-lg border border-pink-200">
        <p className="text-center text-pink-800 font-medium">{data.encouragement}</p>
      </div>
    </div>
  )
}

export default CoachingFeedback
