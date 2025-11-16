// src/components/ChatWindow.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import TableResponse from './TableResponse';
import { Send, ThumbsUp, ThumbsDown } from 'lucide-react';

const API_URL = 'http://localhost:5000';

const ChatWindow = () => {
  const { sessionId } = useParams();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  // 1. Fetch history when sessionId changes
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await fetch(`${API_URL}/api/session/${sessionId}`);
        const history = await response.json();
        setMessages(history);
      } catch (error) {
        console.error("Error fetching history:", error);
        setMessages([]);
      }
    };
    fetchHistory();
  }, [sessionId]);

  // Scroll to bottom whenever messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // 2. Handle New Message Submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { sender: 'user', text: input.trim() };
    setMessages((prev) => [...prev, userMessage]); // Optimistic update
    setInput('');

    try {
      const response = await fetch(`${API_URL}/api/chat/${sessionId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: userMessage.text }),
      });
      const botResponseData = await response.json();

      const botMessage = {
        sender: 'bot',
        text: botResponseData.description,
        data: botResponseData.tableData,
      };

      // Replace or append the final bot response
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Error sending message:", error);
      setMessages((prev) => [
        ...prev,
        { sender: 'bot', text: 'Sorry, I failed to get a response.' },
      ]);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-900">
      {/* Chat History Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-3xl p-4 rounded-xl shadow-md ${
                msg.sender === 'user'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100'
              }`}
            >
              <p className="mb-2">{msg.text}</p>
              {/* Render Table Response if data exists (for bot only) */}
              {msg.sender === 'bot' && msg.data && (
                <>
                  <TableResponse tableData={msg.data} />
                  {/* Feedback Buttons */}
                  <div className="flex space-x-2 mt-2">
                    <button className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600">
                      <ThumbsUp className="w-4 h-4" />
                    </button>
                    <button className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600">
                      <ThumbsDown className="w-4 h-4" />
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
        <div className="flex items-center bg-white dark:bg-gray-700 rounded-full shadow-lg p-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question..."
            className="flex-1 p-2 bg-transparent focus:outline-none text-gray-900 dark:text-gray-100"
          />
          <button
            type="submit"
            className="p-3 ml-2 rounded-full bg-blue-500 hover:bg-blue-600 text-white transition disabled:opacity-50"
            disabled={!input.trim()}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChatWindow;