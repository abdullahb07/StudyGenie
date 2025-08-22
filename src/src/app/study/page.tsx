'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiBook, FiAward, FiBarChart2, FiUpload, FiMic, FiMessageSquare, FiUser, FiHome, FiSettings, FiChevronRight, FiChevronDown, FiClock } from 'react-icons/fi';

export default function StudyRoom() {
  const [activeAgent, setActiveAgent] = useState('explainer');
  const [difficultyLevel, setDifficultyLevel] = useState('medium');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showVoiceInput, setShowVoiceInput] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-xl font-display font-bold text-primary-600">Studygeni</span>
          </Link>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <Link href="/dashboard" className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100">
            <FiHome className="w-5 h-5" />
            <span>Dashboard</span>
          </Link>
          <Link href="/syllabus" className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100">
            <FiBook className="w-5 h-5" />
            <span>My Syllabus</span>
          </Link>
          <Link href="/study" className="flex items-center space-x-3 px-3 py-2 rounded-lg bg-primary-50 text-primary-700">
            <FiMessageSquare className="w-5 h-5" />
            <span>Study Room</span>
          </Link>
          <Link href="/progress" className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100">
            <FiBarChart2 className="w-5 h-5" />
            <span>Progress</span>
          </Link>
          <Link href="/achievements" className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100">
            <FiAward className="w-5 h-5" />
            <span>Achievements</span>
          </Link>
        </nav>
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 cursor-pointer">
            <FiUser className="w-5 h-5" />
            <span>Profile</span>
          </div>
          <div className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 cursor-pointer">
            <FiSettings className="w-5 h-5" />
            <span>Settings</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-display font-bold">Study Room</h1>
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setShowUploadModal(true)}
                className="flex items-center space-x-2 text-sm font-medium text-primary-600 hover:text-primary-700"
              >
                <FiUpload className="w-4 h-4" />
                <span>Upload Materials</span>
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
                  <FiUser className="w-4 h-4 text-primary-600" />
                </div>
                <span className="font-medium">John Doe</span>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto p-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Left Sidebar - Study Materials */}
            <div className="lg:col-span-1">
              <div className="card p-4 mb-6">
                <h2 className="text-lg font-bold mb-4">Current Topic</h2>
                <div className="bg-primary-50 rounded-lg p-3 mb-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-primary-800">Physics</h3>
                    <span className="text-xs font-medium bg-primary-100 text-primary-800 px-2 py-1 rounded">In Progress</span>
                  </div>
                  <p className="text-sm text-primary-700 mt-1">Thermodynamics: Chapter 5 & 6</p>
                  <div className="mt-2 w-full bg-white rounded-full h-2">
                    <div className="bg-primary-500 h-2 rounded-full" style={{ width: '65%' }}></div>
                  </div>
                  <div className="flex justify-between mt-1 text-xs text-primary-700">
                    <span>65% Complete</span>
                    <span>35 min left</span>
                  </div>
                </div>
                
                <h3 className="font-medium text-gray-700 mb-2">Study Materials</h3>
                <ul className="space-y-2">
                  <li className="flex items-center justify-between p-2 hover:bg-gray-50 rounded cursor-pointer">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded bg-blue-100 flex items-center justify-center mr-2">
                        <span className="text-xs font-medium text-blue-700">PDF</span>
                      </div>
                      <span className="text-sm">Thermodynamics Textbook</span>
                    </div>
                    <FiChevronRight className="w-4 h-4 text-gray-400" />
                  </li>
                  <li className="flex items-center justify-between p-2 hover:bg-gray-50 rounded cursor-pointer">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded bg-green-100 flex items-center justify-center mr-2">
                        <span className="text-xs font-medium text-green-700">DOC</span>
                      </div>
                      <span className="text-sm">Lecture Notes</span>
                    </div>
                    <FiChevronRight className="w-4 h-4 text-gray-400" />
                  </li>
                  <li className="flex items-center justify-between p-2 hover:bg-gray-50 rounded cursor-pointer">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded bg-purple-100 flex items-center justify-center mr-2">
                        <span className="text-xs font-medium text-purple-700">PPT</span>
                      </div>
                      <span className="text-sm">Professor's Slides</span>
                    </div>
                    <FiChevronRight className="w-4 h-4 text-gray-400" />
                  </li>
                </ul>
                
                <button className="mt-4 text-sm text-primary-600 font-medium hover:text-primary-700 flex items-center">
                  <FiUpload className="w-4 h-4 mr-1" />
                  <span>Upload More</span>
                </button>
              </div>
              
              <div className="card p-4">
                <h2 className="text-lg font-bold mb-4">Study Timer</h2>
                <div className="flex justify-center mb-4">
                  <div className="w-32 h-32 rounded-full border-4 border-primary-200 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-primary-700">25:00</div>
                      <div className="text-xs text-gray-500">minutes left</div>
                    </div>
                  </div>
                </div>
                <div className="flex justify-center space-x-2">
                  <button className="btn btn-primary px-4 py-2 rounded-lg">
                    Start
                  </button>
                  <button className="btn btn-outline px-4 py-2 rounded-lg">
                    Reset
                  </button>
                </div>
                <div className="mt-4">
                  <h3 className="font-medium text-gray-700 mb-2 text-sm">Today's Study Time</h3>
                  <div className="flex items-center">
                    <FiClock className="w-4 h-4 text-primary-600 mr-2" />
                    <span className="font-medium">1h 45m</span>
                    <span className="text-xs text-green-600 ml-2">+15m from yesterday</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Main Study Area */}
            <div className="lg:col-span-3">
              <div className="card p-6 mb-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold">AI Tutor Team</h2>
                  <div className="flex space-x-2">
                    <button 
                      className={`px-3 py-1 text-sm rounded-full ${difficultyLevel === 'easy' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}
                      onClick={() => setDifficultyLevel('easy')}
                    >
                      Basic
                    </button>
                    <button 
                      className={`px-3 py-1 text-sm rounded-full ${difficultyLevel === 'medium' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}
                      onClick={() => setDifficultyLevel('medium')}
                    >
                      Intermediate
                    </button>
                    <button 
                      className={`px-3 py-1 text-sm rounded-full ${difficultyLevel === 'hard' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'}`}
                      onClick={() => setDifficultyLevel('hard')}
                    >
                      Advanced
                    </button>
                  </div>
                </div>
                
                <div className="flex space-x-2 border-b border-gray-200 mb-6">
                  <button 
                    className={`px-4 py-2 font-medium ${activeAgent === 'guide' ? 'text-primary-600 border-b-2 border-primary-600' : 'text-gray-500 hover:text-gray-700'}`}
                    onClick={() => setActiveAgent('guide')}
                  >
                    Guide
                  </button>
                  <button 
                    className={`px-4 py-2 font-medium ${activeAgent === 'explainer' ? 'text-primary-600 border-b-2 border-primary-600' : 'text-gray-500 hover:text-gray-700'}`}
                    onClick={() => setActiveAgent('explainer')}
                  >
                    Explainer
                  </button>
                  <button 
                    className={`px-4 py-2 font-medium ${activeAgent === 'quiz' ? 'text-primary-600 border-b-2 border-primary-600' : 'text-gray-500 hover:text-gray-700'}`}
                    onClick={() => setActiveAgent('quiz')}
                  >
                    Quiz
                  </button>
                  <button 
                    className={`px-4 py-2 font-medium ${activeAgent === 'coach' ? 'text-primary-600 border-b-2 border-primary-600' : 'text-gray-500 hover:text-gray-700'}`}
                    onClick={() => setActiveAgent('coach')}
                  >
                    Coach
                  </button>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-4 h-96 overflow-y-auto mb-4">
                  {activeAgent === 'guide' && (
                    <div className="space-y-4">
                      <div className="flex items-start">
                        <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center mr-3">
                          <FiBook className="w-5 h-5 text-primary-600" />
                        </div>
                        <div className="bg-primary-50 rounded-lg p-3 max-w-[80%]">
                          <p className="text-sm font-medium text-primary-800">Guide Agent</p>
                          <p className="text-gray-700">For today's Thermodynamics session, here's your roadmap:</p>
                          <ul className="mt-2 space-y-2 text-gray-700">
                            <li className="flex items-center">
                              <span className="w-5 h-5 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-xs mr-2">1</span>
                              <span>Review the First Law of Thermodynamics (15 min)</span>
                            </li>
                            <li className="flex items-center">
                              <span className="w-5 h-5 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-xs mr-2">2</span>
                              <span>Study Entropy and the Second Law (30 min)</span>
                            </li>
                            <li className="flex items-center">
                              <span className="w-5 h-5 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-xs mr-2">3</span>
                              <span>Practice problems on heat engines (20 min)</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                      <div className="flex items-start justify-end">
                        <div className="bg-gray-100 rounded-lg p-3 max-w-[80%]">
                          <p>I'm finding entropy concepts difficult. Can we spend more time on that?</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center mr-3">
                          <FiBook className="w-5 h-5 text-primary-600" />
                        </div>
                        <div className="bg-primary-50 rounded-lg p-3 max-w-[80%]">
                          <p className="text-sm font-medium text-primary-800">Guide Agent</p>
                          <p className="text-gray-700">Of course! I've adjusted your plan to focus more on entropy:</p>
                          <ul className="mt-2 space-y-2 text-gray-700">
                            <li className="flex items-center">
                              <span className="w-5 h-5 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-xs mr-2">1</span>
                              <span>Brief review of First Law (10 min)</span>
                            </li>
                            <li className="flex items-center">
                              <span className="w-5 h-5 rounded-full bg-accent-100 text-accent-600 flex items-center justify-center text-xs mr-2">2</span>
                              <span>Deep dive on Entropy concepts (45 min)</span>
                            </li>
                            <li className="flex items-center">
                              <span className="w-5 h-5 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-xs mr-2">3</span>
                              <span>Practice entropy problems (20 min)</span>
                            </li>
                          </ul>
                          <p className="mt-2 text-gray-700">I've also asked the Explainer agent to prepare some simplified explanations of entropy for you.</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeAgent === 'explainer' && (
                    <div className="space-y-4">
                      <div className="flex items-start justify-end">
                        <div className="bg-gray-100 rounded-lg p-3 max-w-[80%]">
                          <p>Can you explain entropy in thermodynamics? I'm finding it confusing.</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <div className="w-10 h-10 rounded-full bg-secondary-100 flex items-center justify-center mr-3">
                          <FiMessageSquare className="w-5 h-5 text-secondary-600" />
                        </div>
                        <div className="bg-secondary-50 rounded-lg p-3 max-w-[80%]">
                          <p className="text-sm font-medium text-secondary-800">Explainer Agent</p>
                          <p className="text-gray-700">
                            {difficultyLevel === 'easy' ? (
                              "Think of entropy like the messiness in your room. It naturally increases over time unless you put in energy to clean it up. That's the Second Law of Thermodynamics! When your room gets messy (high entropy), it takes energy to make it neat again (lower entropy)."
                            ) : difficultyLevel === 'medium' ? (
                              "Entropy is a measure of disorder or randomness in a system. The Second Law of Thermodynamics states that the total entropy of an isolated system always increases over time. In practical terms, this means that energy tends to spread out and become less useful. For example, when hot water mixes with cold water, the heat energy disperses until everything is the same temperature, increasing the system's entropy."
                            ) : (
                              "Entropy (S) is a state function that quantifies the unavailability of a system's energy to do work. Mathematically, the change in entropy (ΔS) for a reversible process is defined as ΔS = ∫(δQ/T), where δQ is the heat transferred and T is the absolute temperature. The Second Law of Thermodynamics can be expressed as ΔS_universe > 0 for any spontaneous process. This leads to the concept of free energy (G = H - TS) which determines the spontaneity of reactions under constant temperature and pressure conditions."
                            )}
                          </p>
                          <div className="mt-3">
                            <p className="text-sm font-medium text-secondary-800">Would you like me to:</p>
                            <div className="mt-2 space-y-2">
                              <button className="w-full text-left text-sm p-2 bg-white rounded border border-gray-200 hover:bg-gray-50">
                                Explain with a different analogy
                              </button>
                              <button className="w-full text-left text-sm p-2 bg-white rounded border border-gray-200 hover:bg-gray-50">
                                Show a visual diagram
                              </button>
                              <button className="w-full text-left text-sm p-2 bg-white rounded border border-gray-200 hover:bg-gray-50">
                                Provide practice problems
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-start justify-end">
                        <div className="bg-gray-100 rounded-lg p-3 max-w-[80%]">
                          <p>Show a visual diagram please</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <div className="w-10 h-10 rounded-full bg-secondary-100 flex items-center justify-center mr-3">
                          <FiMessageSquare className="w-5 h-5 text-secondary-600" />
                        </div>
                        <div className="bg-secondary-50 rounded-lg p-3 max-w-[80%]">
                          <p className="text-sm font-medium text-secondary-800">Explainer Agent</p>
                          <p className="text-gray-700">Here's a visual representation of entropy:</p>
                          <div className="mt-2 bg-white p-3 rounded border border-gray-200">
                            <div className="flex justify-between items-center mb-2">
                              <div className="text-center">
                                <div className="w-16 h-16 mx-auto bg-blue-100 rounded-lg flex items-center justify-center">
                                  <div className="w-8 h-8 bg-blue-500 rounded-full"></div>
                                </div>
                                <p className="text-xs mt-1">Low Entropy</p>
                                <p className="text-xs text-gray-500">Ordered</p>
                              </div>
                              <FiChevronRight className="w-6 h-6 text-gray-400" />
                              <div className="text-center">
                                <div className="w-16 h-16 mx-auto bg-blue-100 rounded-lg flex items-center justify-center">
                                  <div className="flex flex-wrap justify-center items-center w-12 h-12">
                                    {[...Array(9)].map((_, i) => (
                                      <div key={i} className="w-2 h-2 m-0.5 bg-blue-500 rounded-full"></div>
                                    ))}
                                  </div>
                                </div>
                                <p className="text-xs mt-1">High Entropy</p>
                                <p className="text-xs text-gray-500">Disordered</p>
                              </div>
                            </div>
                            <p className="text-xs text-gray-600 mt-2">In a closed system, entropy naturally increases over time as energy disperses.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeAgent === 'quiz' && (
                    <div className="space-y-4">
                      <div className="flex items-start">
                        <div className="w-10 h-10 rounded-full bg-accent-100 flex items-center justify-center mr-3">
                          <FiBarChart2 className="w-5 h-5 text-accent-600" />
                        </div>
                        <div className="bg-accent-50 rounded-lg p-3 max-w-[80%]">
                          <p className="text-sm font-medium text-accent-800">Quiz Agent</p>
                          <p className="text-gray-700">Let's test your understanding of thermodynamics with a quick quiz.</p>
                          <div className="mt-3 p-3 bg-white rounded-lg border border-gray-200">
                            <p className="font-medium">
                              {difficultyLevel === 'easy' ? (
                                "Which law of thermodynamics states that energy cannot be created or destroyed?"
                              ) : difficultyLevel === 'medium' ? (
                                "Which of the following processes would result in an increase in entropy?"
                              ) : (
                                "For a reversible isothermal expansion of an ideal gas, the change in entropy is given by:"
                              )}
                            </p>
                            <div className="mt-3 space-y-2">
                              {difficultyLevel === 'easy' ? (
                                <>
                                  <div className="flex items-center space-x-2">
                                    <input type="radio" id="option1" name="quiz" className="w-4 h-4 text-accent-600" />
                                    <label htmlFor="option1">A) Zeroth Law</label>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <input type="radio" id="option2" name="quiz" className="w-4 h-4 text-accent-600" />
                                    <label htmlFor="option2">B) First Law</label>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <input type="radio" id="option3" name="quiz" className="w-4 h-4 text-accent-600" />
                                    <label htmlFor="option3">C) Second Law</label>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <input type="radio" id="option4" name="quiz" className="w-4 h-4 text-accent-600" />
                                    <label htmlFor="option4">D) Third Law</label>
                                  </div>
                                </>
                              ) : difficultyLevel === 'medium' ? (
                                <>
                                  <div className="flex items-center space-x-2">
                                    <input type="radio" id="option1" name="quiz" className="w-4 h-4 text-accent-600" />
                                    <label htmlFor="option1">A) Freezing water into ice</label>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <input type="radio" id="option2" name="quiz" className="w-4 h-4 text-accent-600" />
                                    <label htmlFor="option2">B) Compressing a gas</label>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <input type="radio" id="option3" name="quiz" className="w-4 h-4 text-accent-600" />
                                    <label htmlFor="option3">C) Mixing hot and cold water</label>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <input type="radio" id="option4" name="quiz" className="w-4 h-4 text-accent-600" />
                                    <label htmlFor="option4">D) A perfect crystal at absolute zero</label>
                                  </div>
                                </>
                              ) : (
                                <>
                                  <div className="flex items-center space-x-2">
                                    <input type="radio" id="option1" name="quiz" className="w-4 h-4 text-accent-600" />
                                    <label htmlFor="option1">A) ΔS = nR·ln(V₂/V₁)</label>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <input type="radio" id="option2" name="quiz" className="w-4 h-4 text-accent-600" />
                                    <label htmlFor="option2">B) ΔS = nCv·ln(T₂/T₁)</label>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <input type="radio" id="option3" name="quiz" className="w-4 h-4 text-accent-600" />
                                    <label htmlFor="option3">C) ΔS = Q/T</label>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <input type="radio" id="option4" name="quiz" className="w-4 h-4 text-accent-600" />
                                    <label htmlFor="option4">D) ΔS = nCp·ln(P₁/P₂)</label>
                                  </div>
                                </>
                              )}
                            </div>
                            <button className="mt-4 btn btn-accent px-4 py-2 rounded-lg text-white bg-accent-600 hover:bg-accent-700">
                              Submit Answer
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeAgent === 'coach' && (
                    <div className="space-y-4">
                      <div className="flex items-start">
                        <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mr-3">
                          <FiAward className="w-5 h-5 text-green-600" />
                        </div>
                        <div className="bg-green-50 rounded-lg p-3 max-w-[80%]">
                          <p className="text-sm font-medium text-green-800">Coach Agent</p>
                          <p className="text-gray-700">You're making good progress on Thermodynamics! Here's how you're doing:</p>
                          <div className="mt-3 space-y-3">
                            <div>
                              <div className="flex justify-between text-sm mb-1">
                                <span className="font-medium">First Law Concepts</span>
                                <span>90% mastery</span>
                              </div>
                              <div className="w-full bg-white rounded-full h-2">
                                <div className="bg-green-500 h-2 rounded-full" style={{ width: '90%' }}></div>
                              </div>
                            </div>
                            <div>
                              <div className="flex justify-between text-sm mb-1">
                                <span className="font-medium">Entropy & Second Law</span>
                                <span>60% mastery</span>
                              </div>
                              <div className="w-full bg-white rounded-full h-2">
                                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                              </div>
                            </div>
                            <div>
                              <div className="flex justify-between text-sm mb-1">
                                <span className="font-medium">Heat Engines</span>
                                <span>45% mastery</span>
                              </div>
                              <div className="w-full bg-white rounded-full h-2">
                                <div className="bg-red-500 h-2 rounded-full" style={{ width: '45%' }}></div>
                              </div>
                            </div>
                          </div>
                          <p className="text-gray-700 mt-3">I recommend focusing on entropy concepts today. Your quiz results show you're making progress, but could use more practice with entropy calculations.</p>
                        </div>
                      </div>
                      <div className="flex items-start justify-end">
                        <div className="bg-gray-100 rounded-lg p-3 max-w-[80%]">
                          <p>What's the best way for me to improve on entropy concepts?</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mr-3">
                          <FiAward className="w-5 h-5 text-green-600" />
                        </div>
                        <div className="bg-green-50 rounded-lg p-3 max-w-[80%]">
                          <p className="text-sm font-medium text-green-800">Coach Agent</p>
                          <p className="text-gray-700">Based on your learning patterns, here are personalized recommendations:</p>
                          <ul className="mt-2 space-y-2 text-gray-700">
                            <li className="flex items-start">
                              <span className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs mr-2 mt-0.5">1</span>
                              <span>Start with the visual explanations from the Explainer agent - you retain concepts better with visuals</span>
                            </li>
                            <li className="flex items-start">
                              <span className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs mr-2 mt-0.5">2</span>
                              <span>Try the practice problems in Chapter 5.3 - they build gradually in difficulty</span>
                            </li>
                            <li className="flex items-start">
                              <span className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs mr-2 mt-0.5">3</span>
                              <span>Schedule a 25-minute focused study session using the Pomodoro timer</span>
                            </li>
                          </ul>
                          <div className="mt-3 p-2 bg-white rounded border border-green-200">
                            <div className="flex items-center">
                              <FiClock className="w-4 h-4 text-green-600 mr-2" />
                              <span className="text-sm font-medium">Best study time: Your data shows you learn complex topics best in the morning</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="flex items-center border rounded-lg overflow-hidden">
                  <input 
                    type="text" 
                    className="flex-grow p-3 outline-none" 
                    placeholder="Ask your study question..."
                  />
                  <button 
                    className="p-3 text-primary-600 hover:text-primary-800"
                    onClick={() => setShowVoiceInput(!showVoiceInput)}
                  >
                    <FiMic className="w-5 h-5" />
                  </button>
                  <button className="p-3 bg-primary-600 text-white hover:bg-primary-700">
                    <FiMessageSquare className="w-5 h-5" />
                  </button>
                </div>
                
                {showVoiceInput && (
                  <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium">Voice Input</h3>
                      <button 
                        className="text-gray-500 hover:text-gray-700"
                        onClick={() => setShowVoiceInput(false)}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center mb-2">
                        <FiMic className="w-8 h-8 text-primary-600" />
                      </div>
                      <p className="text-sm text-gray-600 mb-2">Tap to speak</p>
                      <div className="flex space-x-2">
                        <button className="btn btn-primary px-4 py-2 rounded-lg">
                          Start Recording
                        </button>
                        <button className="btn btn-outline px-4 py-2 rounded-lg">
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="card p-4">
                  <h2 className="text-lg font-bold mb-4">Recent Activity</h2>
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                        <FiBarChart2 className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">Completed Quiz: Thermodynamics Basics</p>
                        <p className="text-xs text-gray-500">Score: 8/10 · 30 minutes ago</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mr-3">
                        <FiBook className="w-4 h-4 text-green-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">Studied: First Law of Thermodynamics</p>
                        <p className="text-xs text-gray-500">45 minutes · 2 hours ago</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mr-3">
                        <FiUpload className="w-4 h-4 text-purple-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">Uploaded: Professor's Lecture Notes</p>
                        <p className="text-xs text-gray-500">Yesterday</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="card p-4">
                  <h2 className="text-lg font-bold mb-4">XP Progress</h2>
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="text-sm font-medium">Current Level: 7</p>
                      <p className="text-xs text-gray-500">350/500 XP to Level 8</p>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-secondary-100 flex items-center justify-center">
                      <span className="text-lg font-bold text-secondary-700">7</span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
                    <div className="bg-secondary-500 h-2.5 rounded-full" style={{ width: '70%' }}></div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Study Session</span>
                      <span className="font-medium">+25 XP</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Quiz Completion</span>
                      <span className="font-medium">+50 XP</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>5-Day Streak</span>
                      <span className="font-medium">+100 XP</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
      
      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-full max-w-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Upload Study Materials</h2>
              <button 
                className="text-gray-500 hover:text-gray-700"
                onClick={() => setShowUploadModal(false)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 mb-4 text-center">
              <div className="flex flex-col items-center">
                <FiUpload className="w-10 h-10 text-gray-400 mb-2" />
                <p className="text-gray-700 mb-2">Drag and drop files here</p>
                <p className="text-sm text-gray-500 mb-4">or</p>
                <button className="btn btn-primary px-4 py-2 rounded-lg">
                  Browse Files
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-4">Supported formats: PDF, DOCX, PPT, TXT, JPG, PNG</p>
            </div>
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded bg-blue-100 flex items-center justify-center mr-2">
                    <span className="text-xs font-medium text-blue-700">PDF</span>
                  </div>
                  <span className="text-sm">Physics_Textbook.pdf</span>
                </div>
                <button className="text-gray-500 hover:text-gray-700">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="flex justify-end space-x-2">
              <button 
                className="btn btn-outline px-4 py-2 rounded-lg"
                onClick={() => setShowUploadModal(false)}
              >
                Cancel
              </button>
              <button className="btn btn-primary px-4 py-2 rounded-lg">
                Upload
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}