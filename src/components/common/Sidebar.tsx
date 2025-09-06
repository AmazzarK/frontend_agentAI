import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Home, 
  BookOpen, 
  GraduationCap, 
  Brain, 
  BarChart3, 
  Users, 
  Settings, 
  HelpCircle,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const Sidebar: React.FC = () => {
  const { state, dispatch } = useApp();
  const location = useLocation();

  const toggleSidebar = () => {
    dispatch({ type: 'TOGGLE_SIDEBAR' });
  };

  const isActive = (path: string) => location.pathname === path;

  const navigationItems = [
    { 
      name: 'Dashboard', 
      path: state.user?.role === 'student' ? '/dashboard/student' : '/dashboard/mentor', 
      icon: Home 
    },
    { name: 'Courses', path: '/courses', icon: BookOpen },
    { name: 'Quizzes', path: '/quizzes', icon: GraduationCap },
    { name: 'AI Tutor', path: '/ai-tutor', icon: Brain },
  ];

  // Add role-specific items
  if (state.user?.role === 'mentor') {
    navigationItems.push(
      { name: 'Analytics', path: '/analytics', icon: BarChart3 },
      { name: 'Students', path: '/students', icon: Users }
    );
  }

  const bottomItems = [
    { name: 'Settings', path: '/settings', icon: Settings },
    { name: 'Help', path: '/help', icon: HelpCircle },
  ];

  if (!state.user) {
    return null; // Don't show sidebar if user is not logged in
  }

  return (
    <>
      {/* Mobile overlay */}
      {state.sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ 
          width: state.sidebarOpen ? 256 : 64,
          x: state.sidebarOpen ? 0 : -200
        }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className={`fixed left-0 top-16 h-[calc(100vh-4rem)] bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 z-30 lg:translate-x-0 ${
          state.sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Toggle button */}
          <div className="hidden lg:flex justify-end p-2">
            <button
              onClick={toggleSidebar}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            >
              {state.sidebarOpen ? (
                <ChevronLeft className="h-5 w-5" />
              ) : (
                <ChevronRight className="h-5 w-5" />
              )}
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 py-4 space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200 group ${
                    active
                      ? 'bg-brand-light dark:bg-brand-navy/50 text-brand-deep dark:text-brand-light border-r-2 border-brand-blue'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className={`h-5 w-5 ${state.sidebarOpen ? 'mr-3' : 'mx-auto'} ${
                    active ? 'text-brand-blue dark:text-brand-light' : ''
                  }`} />
                  <motion.span
                    initial={false}
                    animate={{ 
                      opacity: state.sidebarOpen ? 1 : 0,
                      width: state.sidebarOpen ? 'auto' : 0
                    }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden whitespace-nowrap"
                  >
                    {item.name}
                  </motion.span>
                  
                  {/* Tooltip for collapsed state */}
                  {!state.sidebarOpen && (
                    <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 dark:bg-gray-700 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
                      {item.name}
                    </div>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Bottom navigation */}
          <div className="px-3 py-4 space-y-2 border-t border-gray-200 dark:border-gray-700">
            {bottomItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200 group ${
                    active
                      ? 'bg-brand-light dark:bg-brand-navy/50 text-brand-deep dark:text-brand-light'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className={`h-5 w-5 ${state.sidebarOpen ? 'mr-3' : 'mx-auto'}`} />
                  <motion.span
                    initial={false}
                    animate={{ 
                      opacity: state.sidebarOpen ? 1 : 0,
                      width: state.sidebarOpen ? 'auto' : 0
                    }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden whitespace-nowrap"
                  >
                    {item.name}
                  </motion.span>
                  
                  {/* Tooltip for collapsed state */}
                  {!state.sidebarOpen && (
                    <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 dark:bg-gray-700 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
                      {item.name}
                    </div>
                  )}
                </Link>
              );
            })}
          </div>

          {/* User info in collapsed state */}
          {!state.sidebarOpen && state.user && (
            <div className="px-3 py-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex justify-center">
                <img
                  src={state.user.avatar || 'https://via.placeholder.com/32'}
                  alt={state.user.name}
                  className="h-8 w-8 rounded-full"
                />
              </div>
            </div>
          )}
        </div>
      </motion.aside>
    </>
  );
};

export default Sidebar;
