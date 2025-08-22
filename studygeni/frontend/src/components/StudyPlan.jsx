import React from 'react'

const StudyPlan = ({ data }) => {
  if (!data) return null

  return (
    <div className="card">
      <h2 className="text-xl font-bold text-gray-800 mb-4">AI Study Plan</h2>
      
      {/* Course Overview */}
      <div className="mb-6 p-4 bg-primary-50 rounded-lg">
        <h3 className="font-semibold text-primary-800 mb-2">Course Overview</h3>
        <p className="text-primary-700">{data.course_overview}</p>
      </div>

      {/* Weekly Schedule */}
      <div className="space-y-4">
        <h3 className="font-semibold text-gray-800">Weekly Schedule</h3>
        {data.weekly_schedule?.map((week, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h4 className="font-medium text-gray-800">Week {week.week}: {week.topic}</h4>
                <p className="text-sm text-gray-600">Estimated: {week.estimated_hours} hours</p>
              </div>
              <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                {week.estimated_hours}h
              </span>
            </div>
            
            <div className="space-y-2">
              <h5 className="text-sm font-medium text-gray-700">Tasks:</h5>
              <ul className="space-y-1">
                {week.tasks?.map((task, taskIndex) => (
                  <li key={taskIndex} className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm text-gray-600">{task}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* Study Tips */}
      {data.study_tips && data.study_tips.length > 0 && (
        <div className="mt-6 p-4 bg-green-50 rounded-lg">
          <h3 className="font-semibold text-green-800 mb-3">Study Tips</h3>
          <ul className="space-y-2">
            {data.study_tips.map((tip, index) => (
              <li key={index} className="flex items-start space-x-2">
                <svg 
                  className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" 
                  fill="currentColor" 
                  viewBox="0 0 20 20"
                >
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span className="text-sm text-green-700">{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default StudyPlan
