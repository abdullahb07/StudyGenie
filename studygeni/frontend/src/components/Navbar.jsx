import React from 'react'

const Navbar = () => {
  return (
    <nav className="bg-white shadow-lg border-b">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Brand */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-800">StudyGenie</h1>
            <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
              AI Study Assistant
            </span>
          </div>

          {/* Navigation Items */}
          <div className="hidden md:flex items-center space-x-6">
            <a href="#upload" className="text-gray-600 hover:text-primary-600 transition-colors">
              Upload
            </a>
            <a href="#study" className="text-gray-600 hover:text-primary-600 transition-colors">
              Study
            </a>
            <a href="#quiz" className="text-gray-600 hover:text-primary-600 transition-colors">
              Quiz
            </a>
            <a href="#coach" className="text-gray-600 hover:text-primary-600 transition-colors">
              Coach
            </a>
          </div>

          {/* Status Indicator */}
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Connected</span>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
