import React from 'react';
import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/common/Navbar';
import Sidebar from '../components/common/Sidebar';
import AIChatbox from '../components/ai/AIChatbox';
import { useApp } from '../context/AppContext';

const MainLayout: React.FC = () => {
  const { state } = useApp();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <Navbar />
      
      <div className="flex">
        <Sidebar />
        
        <main className={`flex-1 transition-all duration-300 ${
          state.sidebarOpen ? 'lg:ml-64' : 'lg:ml-16'
        }`}>
          <div className="p-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-7xl mx-auto"
            >
              <Outlet />
            </motion.div>
          </div>
        </main>
      </div>

      {/* AI Chatbox - only show when user is logged in */}
      {state.user && <AIChatbox />}

      {/* Loading overlay */}
      {state.loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        >
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 flex items-center space-x-3">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-brand-blue"></div>
            <span className="text-gray-900 dark:text-white">Loading...</span>
          </div>
        </motion.div>
      )}

      {/* Error notification */}
      {state.error && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed bottom-4 left-4 bg-red-500 text-white px-4 py-3 rounded-lg shadow-lg z-50"
        >
          <div className="flex items-center justify-between">
            <span>{state.error}</span>
            <button
              onClick={() => {
                // Dispatch action to clear error
              }}
              className="ml-3 text-white hover:text-gray-200"
            >
              ×
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default MainLayout;
