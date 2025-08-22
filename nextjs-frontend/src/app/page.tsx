'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiBook, FiAward, FiBarChart2, FiUpload, FiMic, FiMessageSquare } from 'react-icons/fi';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-10 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-display font-bold text-primary-600">Studygeni</span>
          </div>
          <nav className="hidden md:flex space-x-8">
            <Link href="/dashboard" className="text-gray-600 hover:text-primary-600 font-medium">
              Dashboard
            </Link>
            <Link href="/syllabus" className="text-gray-600 hover:text-primary-600 font-medium">
              My Syllabus
            </Link>
            <Link href="/study" className="text-gray-600 hover:text-primary-600 font-medium">
              Study Room
            </Link>
            <Link href="/progress" className="text-gray-600 hover:text-primary-600 font-medium">
              Progress
            </Link>
          </nav>
          <div className="flex items-center space-x-4">
            <button className="btn btn-primary">Get Started</button>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary-600 to-secondary-700 text-white py-20">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <motion.div 
                className="md:w-1/2 mb-10 md:mb-0"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
                  Your AI Study Companion That Teaches Like a Real Tutor
                </h1>
                <p className="text-xl mb-8">
                  Studygeni understands your syllabus, personalizes your learning journey, and actively teaches you with a team of specialized AI agents.
                </p>
                <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                  <button className="btn bg-white text-primary-700 hover:bg-gray-100 font-bold py-3 px-6 rounded-lg">
                    Upload Your Syllabus
                  </button>
                  <button className="btn bg-secondary-500 text-white hover:bg-secondary-600 font-bold py-3 px-6 rounded-lg">
                    Try Demo
                  </button>
                </div>
              </motion.div>
              <motion.div 
                className="md:w-1/2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="bg-white rounded-xl shadow-xl p-6 text-gray-800">
                  <div className="flex items-center mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
                    <div className="ml-2 text-sm font-medium text-gray-500">Studygeni Chat</div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="bg-primary-100 rounded-lg p-3 max-w-[80%]">
                        <p className="text-sm font-medium text-primary-800">Guide Agent</p>
                        <p className="text-gray-700">I've analyzed your Physics syllabus. Let's break down Thermodynamics into manageable weekly goals.</p>
                      </div>
                    </div>
                    <div className="flex items-start justify-end">
                      <div className="bg-gray-100 rounded-lg p-3 max-w-[80%]">
                        <p>I'm struggling with entropy concepts. Can you explain it simply?</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="bg-secondary-100 rounded-lg p-3 max-w-[80%]">
                        <p className="text-sm font-medium text-secondary-800">Explainer Agent</p>
                        <p className="text-gray-700">Think of entropy like the messiness in your room. It naturally increases over time unless you put in energy to clean it up. That's the Second Law of Thermodynamics!</p>
                      </div>
                    </div>
                  </div>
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
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-display font-bold mb-4">Meet Your AI Tutor Team</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Studygeni orchestrates multiple specialized AI agents, each with a distinct role in your learning journey.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <motion.div 
                className="card p-6"
                whileHover={{ y: -5 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <FiBook className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">Guide Agent</h3>
                <p className="text-gray-600">
                  Breaks down your syllabus into weekly roadmaps, milestones, and bite-sized goals tailored to your learning pace.
                </p>
              </motion.div>

              <motion.div 
                className="card p-6"
                whileHover={{ y: -5 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.2 }}
              >
                <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center mb-4">
                  <FiMessageSquare className="w-6 h-6 text-secondary-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">Explainer Agent</h3>
                <p className="text-gray-600">
                  Offers context-aware explanations at multiple difficulty levels, from "Explain like I'm 12" to "Exam-level detail".
                </p>
              </motion.div>

              <motion.div 
                className="card p-6"
                whileHover={{ y: -5 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.3 }}
              >
                <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center mb-4">
                  <FiBarChart2 className="w-6 h-6 text-accent-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">Quiz Agent</h3>
                <p className="text-gray-600">
                  Creates adaptive quizzes, evaluates your answers, and identifies weak areas for targeted improvement.
                </p>
              </motion.div>

              <motion.div 
                className="card p-6"
                whileHover={{ y: -5 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.4 }}
              >
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <FiAward className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">Coach Agent</h3>
                <p className="text-gray-600">
                  Tracks your progress, recommends revision schedules, and motivates you with personalized feedback.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-display font-bold mb-4">How Studygeni Works</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Our AI-powered platform adapts to your learning style and syllabus to create a personalized study experience.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <motion.div 
                className="flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                  <FiUpload className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">1. Upload Your Materials</h3>
                <p className="text-gray-600">
                  Upload your syllabus, textbooks, or notes. Our system analyzes and organizes the content into a structured knowledge base.
                </p>
              </motion.div>

              <motion.div 
                className="flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.2 }}
              >
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                  <FiBook className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">2. Get Personalized Plan</h3>
                <p className="text-gray-600">
                  The Guide Agent creates a customized study plan based on your learning goals, pace, and upcoming exams or deadlines.
                </p>
              </motion.div>

              <motion.div 
                className="flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.3 }}
              >
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                  <FiAward className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">3. Learn & Improve</h3>
                <p className="text-gray-600">
                  Study with interactive explanations, take adaptive quizzes, and track your progress with gamified elements that keep you motivated.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Gamification Section */}
        <section className="py-20 bg-gradient-to-r from-accent-500 to-accent-600 text-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-display font-bold mb-4">Learning Made Addictive</h2>
              <p className="text-xl max-w-3xl mx-auto">
                Studygeni transforms studying from a chore into an engaging experience with gamification elements.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <motion.div 
                className="bg-white/10 backdrop-blur-sm rounded-lg p-6"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-xl font-bold mb-4">XP Points & Levels</h3>
                <p className="mb-4">Earn experience points for completing study sessions, mastering concepts, and maintaining consistency.</p>
                <div className="w-full bg-white/20 rounded-full h-2.5">
                  <div className="bg-white h-2.5 rounded-full" style={{ width: '70%' }}></div>
                </div>
                <div className="flex justify-between mt-2 text-sm">
                  <span>Level 7</span>
                  <span>350/500 XP</span>
                </div>
              </motion.div>

              <motion.div 
                className="bg-white/10 backdrop-blur-sm rounded-lg p-6"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <h3 className="text-xl font-bold mb-4">Streaks & Consistency</h3>
                <p className="mb-4">Build daily study streaks and receive rewards for consistent learning habits.</p>
                <div className="flex justify-between">
                  {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                    <div key={day} className="flex flex-col items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-1 ${day < 6 ? 'bg-white text-accent-600' : 'bg-white/30'}`}>
                        {day}
                      </div>
                      <span className="text-xs">{['M', 'T', 'W', 'T', 'F', 'S', 'S'][day-1]}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 text-center text-sm">
                  <span>Current streak: 5 days</span>
                </div>
              </motion.div>

              <motion.div 
                className="bg-white/10 backdrop-blur-sm rounded-lg p-6"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.2 }}
              >
                <h3 className="text-xl font-bold mb-4">Badges & Achievements</h3>
                <p className="mb-4">Unlock badges for reaching milestones and accomplishing learning goals.</p>
                <div className="grid grid-cols-4 gap-2">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((badge) => (
                    <div key={badge} className={`w-12 h-12 rounded-lg ${badge < 6 ? 'bg-white/90' : 'bg-white/20'} flex items-center justify-center`}>
                      {badge < 6 && <FiAward className="w-6 h-6 text-accent-600" />}
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-display font-bold mb-6">Ready to Transform Your Study Experience?</h2>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Join Studygeni today and experience the power of personalized AI tutoring that adapts to your learning style.
            </p>
            <button className="btn btn-primary text-lg px-8 py-3">
              Get Started for Free
            </button>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Studygeni</h3>
              <p className="text-gray-400">
                Your AI-powered study companion that understands your syllabus and personalizes your learning journey.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Features</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white">Multi-Agent Tutoring</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Personalized Learning</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Adaptive Quizzes</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Progress Tracking</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Resources</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white">Help Center</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Blog</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Tutorials</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Contact Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white">About Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Careers</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Studygeni. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}