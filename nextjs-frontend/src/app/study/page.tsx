'use client';

import React, { useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSend, FiUpload, FiMic, FiMicOff } from 'react-icons/fi';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { UploadMaterialsModal } from '@/components/study/UploadMaterialsModal';
import { StudyTimer } from '@/components/study/StudyTimer';
import { AgentMessage } from '@/components/study/AgentMessage';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { useToasts } from '@/components/ui/Toast';
import { apiService } from '@/lib/api';
import { debounce } from '@/lib/utils';

interface Message {
  id: string;
  type: 'user' | 'agent';
  content: string;
  agent?: 'guide' | 'explainer' | 'quiz' | 'coach';
  timestamp: Date;
}

export default function StudyRoom() {
  const [activeAgent, setActiveAgent] = useState<'guide' | 'explainer' | 'quiz' | 'coach'>('guide');
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [isVoiceRecording, setIsVoiceRecording] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { showError, showSuccess } = useToasts();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = useCallback(async (message: string) => {
    if (!message.trim() || isLoading) return;

    const userMessage: Message = {
      id: Math.random().toString(36).substring(2, 9),
      type: 'user',
      content: message,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      let response;
      
      switch (activeAgent) {
        case 'guide':
          response = await apiService.generateStudyPlan(message);
          break;
        case 'explainer':
          response = await apiService.getExplanation(message);
          break;
        case 'quiz':
          response = await apiService.generateQuiz(message);
          break;
        case 'coach':
          response = await apiService.getCoachingFeedback({ question: message });
          break;
        default:
          response = await apiService.askQuestion(message);
      }

      const agentMessage: Message = {
        id: Math.random().toString(36).substring(2, 9),
        type: 'agent',
        content: typeof response === 'string' ? response : JSON.stringify(response, null, 2),
        agent: activeAgent,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, agentMessage]);
      showSuccess('Response received', `${activeAgent} agent has responded to your question`);
    } catch (error) {
      console.error('Error sending message:', error);
      showError(
        'Failed to get response', 
        error instanceof Error ? error.message : 'Please try again'
      );
    } finally {
      setIsLoading(false);
      setTimeout(scrollToBottom, 100);
    }
  }, [activeAgent, isLoading, showError, showSuccess]);

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(inputValue);
    }
  };

  const handleVoiceToggle = () => {
    if (isVoiceRecording) {
      // Stop recording logic here
      setIsVoiceRecording(false);
      showSuccess('Voice recording stopped', 'Processing your voice input...');
    } else {
      // Start recording logic here
      setIsVoiceRecording(true);
      showSuccess('Voice recording started', 'Speak your question clearly');
    }
  };

  const agentConfigs = {
    guide: {
      name: 'Study Guide',
      description: 'Helps you plan and organize your study sessions',
      color: 'primary',
      bgColor: 'bg-primary-50',
      textColor: 'text-primary-800',
    },
    explainer: {
      name: 'Explainer',
      description: 'Provides detailed explanations of complex concepts',
      color: 'secondary',
      bgColor: 'bg-secondary-50',
      textColor: 'text-secondary-800',
    },
    quiz: {
      name: 'Quiz Master',
      description: 'Creates practice questions and tests your knowledge',
      color: 'accent',
      bgColor: 'bg-accent-50',
      textColor: 'text-accent-800',
    },
    coach: {
      name: 'Learning Coach',
      description: 'Provides feedback and motivation for your progress',
      color: 'green',
      bgColor: 'bg-green-50',
      textColor: 'text-green-800',
    },
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          showUpload={true} 
          onUploadClick={() => setShowUploadModal(true)} 
        />
        
        <div className="flex-1 flex overflow-hidden">
          {/* Study Timer Sidebar */}
          <div className="w-80 bg-white border-r border-gray-200 p-6 overflow-y-auto">
            <StudyTimer />
            
            {/* Current Topic Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-4 bg-gradient-to-br from-primary-50 to-purple-50 rounded-xl border border-primary-200"
            >
              <h3 className="font-semibold text-primary-800 mb-2">Current Topic</h3>
              <p className="text-sm text-primary-700 mb-3">Thermodynamics: Entropy & Second Law</p>
              <div className="w-full bg-white rounded-full h-2 mb-2">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '65%' }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="bg-gradient-to-r from-primary-500 to-purple-500 h-2 rounded-full"
                />
              </div>
              <div className="flex justify-between text-xs text-primary-600">
                <span>65% Complete</span>
                <span>35 min left</span>
              </div>
            </motion.div>

            {/* Study Materials */}
            <div className="mt-6">
              <h3 className="font-semibold text-gray-800 mb-3">Study Materials</h3>
              <div className="space-y-2">
                {[
                  { name: 'Thermodynamics Textbook', type: 'PDF', color: 'bg-blue-100 text-blue-700' },
                  { name: 'Lecture Notes', type: 'DOC', color: 'bg-green-100 text-green-700' },
                  { name: 'Practice Problems', type: 'PDF', color: 'bg-purple-100 text-purple-700' },
                ].map((material, index) => (
                  <motion.div
                    key={material.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                    className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                  >
                    <div className={`w-8 h-8 rounded ${material.color} flex items-center justify-center mr-3`}>
                      <span className="text-xs font-medium">{material.type}</span>
                    </div>
                    <span className="text-sm font-medium text-gray-700">{material.name}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Chat Area */}
          <div className="flex-1 flex flex-col">
            {/* Agent Selection */}
            <div className="bg-white border-b border-gray-200 p-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-800">AI Tutor Team</h2>
                <div className="text-sm text-gray-500">
                  Choose your learning companion
                </div>
              </div>
              
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {Object.entries(agentConfigs).map(([key, config]) => {
                  const isActive = activeAgent === key;
                  return (
                    <motion.button
                      key={key}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setActiveAgent(key as any)}
                      className={`
                        p-4 rounded-xl border-2 transition-all duration-200 text-left
                        ${isActive 
                          ? `${config.bgColor} border-${config.color}-300 shadow-lg` 
                          : 'bg-gray-50 border-gray-200 hover:border-gray-300'
                        }
                      `}
                    >
                      <h3 className={`font-semibold text-sm ${isActive ? config.textColor : 'text-gray-700'}`}>
                        {config.name}
                      </h3>
                      <p className={`text-xs mt-1 ${isActive ? 'text-gray-600' : 'text-gray-500'}`}>
                        {config.description}
                      </p>
                      {isActive && (
                        <motion.div
                          layoutId="activeIndicator"
                          className={`w-2 h-2 bg-${config.color}-500 rounded-full mt-2`}
                        />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
              <div className="max-w-4xl mx-auto space-y-6">
                <AnimatePresence>
                  {messages.length === 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center py-12"
                    >
                      <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-2xl">🤖</span>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-2">
                        Welcome to your AI Study Room!
                      </h3>
                      <p className="text-gray-600 mb-4">
                        Start a conversation with any of your AI tutors to begin learning.
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-md mx-auto">
                        {[
                          'What should I study today?',
                          'Explain entropy in simple terms',
                          'Create a quiz on thermodynamics',
                          'How am I progressing?'
                        ].map((suggestion, index) => (
                          <motion.button
                            key={suggestion}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 * index }}
                            onClick={() => handleSendMessage(suggestion)}
                            className="text-left p-3 bg-white rounded-lg border border-gray-200 hover:border-primary-300 hover:shadow-md transition-all duration-200 text-sm"
                          >
                            {suggestion}
                          </motion.button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      {message.type === 'user' ? (
                        <div className="max-w-md bg-primary-600 text-white rounded-2xl rounded-br-md px-4 py-3">
                          <p className="text-sm">{message.content}</p>
                        </div>
                      ) : (
                        <AgentMessage
                          agent={message.agent || 'guide'}
                          message={message.content}
                        />
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>

                {isLoading && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex justify-start"
                  >
                    <div className="bg-white rounded-2xl rounded-bl-md px-4 py-3 border border-gray-200">
                      <LoadingSpinner size="sm" text="Thinking..." />
                    </div>
                  </motion.div>
                )}
                
                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Input Area */}
            <div className="bg-white border-t border-gray-200 p-4">
              <div className="max-w-4xl mx-auto">
                <div className="flex items-end space-x-3">
                  <div className="flex-1 relative">
                    <textarea
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder={`Ask the ${agentConfigs[activeAgent].name}...`}
                      className="w-full p-4 pr-12 border border-gray-300 rounded-2xl resize-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      rows={1}
                      style={{ minHeight: '52px', maxHeight: '120px' }}
                      disabled={isLoading}
                    />
                    <button
                      onClick={handleVoiceToggle}
                      className={`absolute right-3 top-1/2 transform -translate-y-1/2 p-2 rounded-full transition-colors
                        ${isVoiceRecording 
                          ? 'bg-red-100 text-red-600 hover:bg-red-200' 
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                    >
                      {isVoiceRecording ? <FiMicOff className="w-4 h-4" /> : <FiMic className="w-4 h-4" />}
                    </button>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleSendMessage(inputValue)}
                    disabled={!inputValue.trim() || isLoading}
                    className="btn btn-primary p-4 rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <FiSend className="w-5 h-5" />
                  </motion.button>
                </div>
                
                <p className="text-xs text-gray-500 mt-2 text-center">
                  Press Enter to send, Shift+Enter for new line
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Upload Modal */}
      <UploadMaterialsModal 
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
      />
    </div>
  );
}
