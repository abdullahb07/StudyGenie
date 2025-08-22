'use client';

import { useState } from 'react';
import { FiMessageSquare, FiMic } from 'react-icons/fi';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { StudyStreak, XPLevel } from '@/components/dashboard/ProgressTracker';
import { AchievementsList, mockAchievements } from '@/components/dashboard/Achievements';
import { Deadlines, mockDeadlines } from '@/components/dashboard/Deadlines';
import { AgentMessage, UserMessage } from '@/components/study/AgentMessage';

export default function Dashboard() {
  const [activeAgent, setActiveAgent] = useState<'guide' | 'explainer' | 'quiz' | 'coach'>('guide');

  return (
    <div className="flex h-screen bg-gray-50">
      <div className="flex w-full">
        {/* Sidebar */}
        <Sidebar />

        {/* Main content */}
        <div className="flex-1 overflow-auto">
          <Header />
          
          <div className="p-6">
            <h2 className="text-xl font-bold mb-6">Dashboard</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <StudyStreak days={5} />
              <XPLevel xp={350} level={7} nextMilestone={500} />
              <div className="card p-4">
                <h3 className="text-lg font-semibold mb-2">Next Milestone</h3>
                <div className="text-3xl font-bold mb-2">2 Days</div>
                <div className="text-sm text-gray-500">Until Physics Exam - Chapter 5 & 6</div>
                <button className="mt-4 text-sm text-primary-600 font-medium hover:text-primary-700">
                  View Study Plan
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <div className="card p-6 mb-6">
                  <h2 className="text-xl font-bold mb-4">Your AI Tutor Team</h2>
                  <div className="flex space-x-2 mb-4">
                    <button
                      className={`px-4 py-2 rounded-lg text-sm font-medium ${activeAgent === 'guide' ? 'bg-primary-100 text-primary-800' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                      onClick={() => setActiveAgent('guide')}
                    >
                      Guide
                    </button>
                    <button
                      className={`px-4 py-2 rounded-lg text-sm font-medium ${activeAgent === 'explainer' ? 'bg-secondary-100 text-secondary-800' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                      onClick={() => setActiveAgent('explainer')}
                    >
                      Explainer
                    </button>
                    <button
                      className={`px-4 py-2 rounded-lg text-sm font-medium ${activeAgent === 'quiz' ? 'bg-accent-100 text-accent-800' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                      onClick={() => setActiveAgent('quiz')}
                    >
                      Quiz
                    </button>
                    <button
                      className={`px-4 py-2 rounded-lg text-sm font-medium ${activeAgent === 'coach' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                      onClick={() => setActiveAgent('coach')}
                    >
                      Coach
                    </button>
                  </div>

                  {activeAgent === 'guide' && (
                    <div className="space-y-4">
                      <UserMessage message="I need to prioritize Physics for my upcoming exam. Can you adjust my study plan?" />
                      <AgentMessage 
                        agent="guide" 
                        message={
                          <>
                            Absolutely! I've adjusted your plan to prioritize Physics:
                            <ul className="mt-2 space-y-2 text-gray-700">
                              <li className="flex items-center">
                                <span className="w-5 h-5 rounded-full bg-accent-100 text-accent-600 flex items-center justify-center text-xs mr-2">1</span>
                                <span>Physics: Complete Thermodynamics Chapter 5 & 6 (90 mins)</span>
                              </li>
                              <li className="flex items-center">
                                <span className="w-5 h-5 rounded-full bg-accent-100 text-accent-600 flex items-center justify-center text-xs mr-2">2</span>
                                <span>Physics: Practice exam questions (45 mins)</span>
                              </li>
                              <li className="flex items-center">
                                <span className="w-5 h-5 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center text-xs mr-2">3</span>
                                <span>Math: Quick review only (15 mins)</span>
                              </li>
                            </ul>
                          </>
                        } 
                      />
                    </div>
                  )}

                  {activeAgent === 'explainer' && (
                    <div className="space-y-4">
                      <UserMessage message="I'm struggling with the concept of entropy in thermodynamics. Can you explain it simply?" />
                      <AgentMessage 
                        agent="explainer" 
                        message="Think of entropy like the messiness in your room. It naturally increases over time unless you put in energy to clean it up. That's the Second Law of Thermodynamics!" 
                      />
                      <UserMessage message="Yes, can you explain it at an exam level with some formulas?" />
                      <AgentMessage 
                        agent="explainer" 
                        message={
                          <>
                            <p>At an exam level, entropy (S) is a measure of the disorder or randomness in a system. The change in entropy (ΔS) for a process is defined as:</p>
                            <p className="mt-2 font-mono">ΔS = ∫(δQ/T)</p>
                            <p className="mt-2">Where δQ is the heat transferred and T is the absolute temperature. For an isolated system, the total entropy always increases over time, which is the mathematical expression of the Second Law of Thermodynamics.</p>
                            <p className="mt-2">For a reversible process, we can calculate the entropy change using:</p>
                            <p className="mt-2 font-mono">ΔS = nR·ln(V₂/V₁) + nCv·ln(T₂/T₁)</p>
                            <p className="mt-2">Where n is the number of moles, R is the gas constant, V is volume, T is temperature, and Cv is the heat capacity at constant volume.</p>
                          </>
                        } 
                      />
                    </div>
                  )}

                  {activeAgent === 'quiz' && (
                    <div className="space-y-4">
                      <AgentMessage 
                        agent="quiz" 
                        message={
                          <>
                            <p>Let's test your knowledge on Thermodynamics. Here's a question:</p>
                            <div className="mt-2 p-3 bg-white rounded-lg border border-gray-200">
                              <p className="font-medium">Which of the following statements about entropy is correct?</p>
                              <div className="mt-3 space-y-2">
                                <div className="flex items-center space-x-2">
                                  <input type="radio" id="option1" name="entropy" className="w-4 h-4 text-accent-600" />
                                  <label htmlFor="option1">A) Entropy always decreases in an isolated system</label>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <input type="radio" id="option2" name="entropy" className="w-4 h-4 text-accent-600" />
                                  <label htmlFor="option2">B) Entropy remains constant in all processes</label>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <input type="radio" id="option3" name="entropy" className="w-4 h-4 text-accent-600" />
                                  <label htmlFor="option3">C) Entropy always increases in an isolated system</label>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <input type="radio" id="option4" name="entropy" className="w-4 h-4 text-accent-600" />
                                  <label htmlFor="option4">D) Entropy is independent of temperature</label>
                                </div>
                              </div>
                              <button className="mt-4 px-4 py-2 rounded-lg text-white bg-accent-600 hover:bg-accent-700">
                                Submit Answer
                              </button>
                            </div>
                          </>
                        } 
                      />
                    </div>
                  )}

                  {activeAgent === 'coach' && (
                    <div className="space-y-4">
                      <AgentMessage 
                        agent="coach" 
                        message={
                          <>
                            <p>Great progress this week, John! Here's your performance summary:</p>
                            <div className="mt-3 space-y-3">
                              <div>
                                <div className="flex justify-between text-sm mb-1">
                                  <span className="font-medium">Physics</span>
                                  <span>75% mastery</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                                </div>
                              </div>
                              <div>
                                <div className="flex justify-between text-sm mb-1">
                                  <span className="font-medium">Math</span>
                                  <span>60% mastery</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                                </div>
                              </div>
                              <div>
                                <div className="flex justify-between text-sm mb-1">
                                  <span className="font-medium">Chemistry</span>
                                  <span>90% mastery</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '90%' }}></div>
                                </div>
                              </div>
                            </div>
                            <p className="mt-3">Recommendation: Focus more on the Math concepts, especially Calculus where your quiz scores show room for improvement.</p>
                          </>
                        } 
                      />
                      <UserMessage message="How can I improve my study habits?" />
                      <AgentMessage 
                        agent="coach" 
                        message={
                          <>
                            <p>Based on your study patterns, here are some personalized tips:</p>
                            <ul className="mt-2 space-y-2">
                              <li className="flex items-start">
                                <span className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs mr-2 mt-0.5">1</span>
                                <span>Try studying in shorter, more focused 25-minute sessions (Pomodoro technique)</span>
                              </li>
                              <li className="flex items-start">
                                <span className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs mr-2 mt-0.5">2</span>
                                <span>Your data shows you're most productive in the morning - schedule difficult topics then</span>
                              </li>
                              <li className="flex items-start">
                                <span className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs mr-2 mt-0.5">3</span>
                                <span>Take more practice quizzes - your retention improves 40% when you test yourself</span>
                              </li>
                            </ul>
                          </>
                        } 
                      />
                    </div>
                  )}

                  <div className="mt-4 flex items-center border rounded-lg overflow-hidden">
                    <input type="text" className="flex-grow p-2 outline-none" placeholder="Ask your study question..." />
                    <button className="p-2 text-primary-600 hover:text-primary-800">
                      <FiMic className="w-5 h-5" />
                    </button>
                    <button className="p-2 bg-primary-600 text-white hover:bg-primary-700">
                      <FiMessageSquare className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <AchievementsList achievements={mockAchievements} className="mb-6" />
                <Deadlines deadlines={mockDeadlines} />
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}