// src/components/Sidebar.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import { MessageSquare, Plus, User } from 'lucide-react';

const API_URL = 'http://localhost:5000'; // Define backend URL

const Sidebar = () => {
  const [sessions, setSessions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch session list on component mount
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    try {
      const response = await fetch(`${API_URL}/api/sessions`);
      const data = await response.json();
      setSessions(data);
    } catch (error) {
      console.error("Error fetching sessions:", error);
    }
  };

  const startNewChat = async () => {
    try {
      const response = await fetch(`${API_URL}/api/new-chat`);
      const data = await response.json();
      navigate(`/chat/${data.sessionId}`); // Redirect to new session
    } catch (error) {
      console.error("Error starting new chat:", error);
    }
  };

  return (
    <div className="w-64 flex flex-col p-4 bg-gray-100 dark:bg-gray-800 border-r border-gray-300 dark:border-gray-700 transition-all duration-300">
      {/* New Chat Button */}
      <button
        onClick={startNewChat}
        className="flex items-center justify-center gap-2 p-3 mb-4 rounded-lg bg-green-500 hover:bg-green-600 text-white font-semibold transition"
      >
        <Plus className="w-4 h-4" /> New Chat
      </button>

      {/* Sessions List */}
      <div className="flex-1 overflow-y-auto space-y-2">
        <h3 className="text-xs font-semibold uppercase text-gray-500 dark:text-gray-400 mb-2">
          History
        </h3>
        {sessions.map(session => (
          <NavLink
            key={session.id}
            to={`/chat/${session.id}`}
            className={({ isActive }) =>
              `flex items-center p-2 rounded-lg text-sm truncate transition ${
                isActive
                  ? 'bg-gray-300 dark:bg-gray-700 font-medium'
                  : 'hover:bg-gray-200 dark:hover:bg-gray-700'
              }`
            }
          >
            <MessageSquare className="w-4 h-4 mr-2 flex-shrink-0" />
            {session.title}
          </NavLink>
        ))}
      </div>

      {/* User Info (Bottom) */}
      <div className="mt-4 pt-4 border-t border-gray-300 dark:border-gray-700">
        <div className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 cursor-pointer">
          <User className="w-5 h-5" />
          <span className="text-sm font-medium">Test User</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;