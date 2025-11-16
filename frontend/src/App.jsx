import React, { useState } from 'react';
import { Routes, Route, useParams } from 'react-router-dom';

// FIX: Reverted imports back to the '.js' extension to match the error log, 
// assuming your physical component files on disk are named .js (e.g., Sidebar.js).
import Sidebar from './components/Sidebar.js';
import ThemeToggle from './components/ThemeToggle.js';
import ChatWindow from './components/ChatWindow.js'; // Renamed back to ChatWindow

// Define the API URL
const API_URL = 'http://localhost:5000'; 

// Wrapper component to pass the sessionId to ChatWindow
const ChatWindowWrapper = ({ API_URL }) => {
    const { sessionId } = useParams();
    // Use the functional component name to avoid naming conflict
    return <ChatWindow API_URL={API_URL} sessionId={sessionId} />;
}

// Simple Landing Page (Used when no chat is selected)
const LandingPage = () => (
  <div className="flex flex-col items-center justify-center h-full p-8 text-center">
    <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
      Welcome to Lumibyte Chat
    </h1>
    <p className="text-lg text-gray-600 dark:text-gray-400">
      Click the **"New Chat"** button in the sidebar to begin.
    </p>
  </div>
);

function App() {
  // State for the collapsible sidebar
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen overflow-hidden">
      
      {/* 1. Sidebar - Passes API_URL and state handlers */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
        API_URL={API_URL} 
      />
      
      <div className="flex-1 flex flex-col">
        
        {/* 2. Header (we use the ThemeToggle directly here) */}
        <header className="flex justify-between items-center p-3 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
            <button 
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="p-2 rounded-full text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
            >
                 {isSidebarOpen ? 'Collapse <<' : 'Expand >>'}
            </button>
            <ThemeToggle />
        </header>

        {/* 3. Main Content */}
        <main className="flex-1 overflow-y-auto">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            {/* Pass API_URL and use the wrapper to access sessionId */}
            <Route path="/chat/:sessionId" element={<ChatWindowWrapper API_URL={API_URL} />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;