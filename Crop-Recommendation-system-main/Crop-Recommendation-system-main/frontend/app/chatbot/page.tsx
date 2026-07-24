'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Send, Bot, User, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { sendChatMessage, RateLimitError } from '@/lib/api';
import { ChatMessage } from '@/types';

// Client-side only time formatter to avoid hydration mismatch
function MessageTime({ timestamp }: { timestamp: string }) {
  const [formattedTime, setFormattedTime] = useState('');
  
  useEffect(() => {
    setFormattedTime(
      new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    );
  }, [timestamp]);
  
  return <span className="text-xs text-green-400 mt-2 block">{formattedTime}</span>;
}

const quickQuestions = [
  'What fertilizers should I use?',
  'How to improve soil health?',
  'Best irrigation practices?',
  'How to prevent crop diseases?',
  'Tips to increase yield?',
];

export default function ChatbotPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: 'Hello! I am your AI farming assistant. I can help you with crop recommendations, fertilizer advice, pest control, and general farming tips. What would you like to know?',
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (messageText: string = input) => {
    if (!messageText.trim() || loading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: messageText,
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await sendChatMessage({ message: messageText });
      
      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.response,
        timestamp: response.timestamp,
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      
      let errorContent = 'Sorry, I encountered an error. Please try again later.';
      
      if (error instanceof RateLimitError) {
        errorContent = '⏱️ ' + error.message + '\n\nPlease wait a moment before sending another message. The system is experiencing high traffic.';
      } else if (error instanceof Error) {
        errorContent = '⚠️ ' + error.message;
      }
      
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: errorContent,
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="neu-page min-h-screen flex flex-col">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="neu-raised mx-4 mt-4 p-4 flex items-center justify-between"
      >
        <div className="flex items-center">
          <Link href="/results">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="neu-inset p-2 rounded-full mr-4"
            >
              <ArrowLeft className="w-5 h-5 text-green-700" />
            </motion.button>
          </Link>
          <div className="flex items-center gap-3">
            <div className="neu-raised w-10 h-10 flex items-center justify-center rounded-full">
              <Bot className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-green-800">AI Farming Assistant</h1>
              <p className="text-xs text-green-500">Ask me anything about farming</p>
            </div>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-yellow-500" />
          <span className="text-sm text-green-600">Powered by AI</span>
        </div>
      </motion.div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {messages.map((message, index) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: index * 0.05 }}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex items-start gap-3 max-w-[80%] ${message.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`neu-raised w-10 h-10 flex items-center justify-center rounded-full flex-shrink-0 ${
                  message.role === 'user' ? 'bg-green-100' : ''
                }`}>
                  {message.role === 'user' ? (
                    <User className="w-5 h-5 text-green-600" />
                  ) : (
                    <Bot className="w-5 h-5 text-green-600" />
                  )}
                </div>
                <div className={`neu-card py-3 px-4 ${
                  message.role === 'user' 
                    ? 'bg-green-50' 
                    : ''
                }`}>
                  <p className="text-green-800 whitespace-pre-wrap text-sm leading-relaxed">
                    {message.content}
                  </p>
                  <MessageTime timestamp={message.timestamp} />
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className="flex items-start gap-3">
              <div className="neu-raised w-10 h-10 flex items-center justify-center rounded-full">
                <Bot className="w-5 h-5 text-green-600" />
              </div>
              <div className="neu-inset py-3 px-4">
                <div className="flex gap-1">
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity, delay: 0 }}
                    className="w-2 h-2 bg-green-400 rounded-full"
                  />
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity, delay: 0.1 }}
                    className="w-2 h-2 bg-green-400 rounded-full"
                  />
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity, delay: 0.2 }}
                    className="w-2 h-2 bg-green-400 rounded-full"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Questions */}
      {messages.length < 3 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="px-4 pb-2"
        >
          <p className="text-sm text-green-600 mb-2">Quick questions:</p>
          <div className="flex flex-wrap gap-2">
            {quickQuestions.map((question, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSend(question)}
                className="neu-inset px-3 py-2 rounded-full text-xs text-green-700 hover:bg-green-50 transition-colors"
              >
                {question}
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Input */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-4"
      >
        <div className="neu-raised p-2 flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about fertilizers, diseases, irrigation..."
            className="flex-1 bg-transparent border-none outline-none px-3 py-2 text-green-800 placeholder-green-400"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSend()}
            disabled={loading || !input.trim()}
            className="neu-button p-3 disabled:opacity-50"
          >
            <Send className="w-5 h-5" />
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
