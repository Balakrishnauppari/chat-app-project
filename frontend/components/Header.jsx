// src/components/Header.jsx
import React from 'react';
import { useTheme } from '../ThemeContext';
import { Lightbulb, Moon } from 'lucide-react'; // Example icons

const Header = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="flex justify-end items-center p-3 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
      <button
        onClick={toggleTheme}
        className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
        title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
      >
        {theme === 'light' ? (
          <Moon className="w-5 h-5 text-gray-600" />
        ) : (
          <Lightbulb className="w-5 h-5 text-yellow-400" />
        )}
      </button>
    </header>
  );
};

export default Header;