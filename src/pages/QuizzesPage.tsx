import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Clock,
  Users,
  Star,
  Play,
  Trophy,
  Target,
  BookOpen,
  Filter,
  Search
} from 'lucide-react';
import { Card } from '../components/common/Card';

interface Quiz {
  id: string;
  title: string;
  description: string;
  subject: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: number; // in minutes
  questions: number;
  participants: number;
  rating: number;
  thumbnail: string;
  completed?: boolean;
  score?: number;
}

const QuizzesPage: React.FC = () => {
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [selectedSubject, setSelectedSubject] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const quizzes: Quiz[] = [
    {
      id: '1',
      title: 'JavaScript Fundamentals',
      description: 'Test your knowledge of JavaScript basics, variables, functions, and DOM manipulation.',
      subject: 'Programming',
      difficulty: 'Beginner',
      duration: 15,
      questions: 20,
      participants: 1234,
      rating: 4.8,
      thumbnail: '/api/placeholder/300/200',
      completed: true,
      score: 85
    },
    {
      id: '2',
      title: 'React Hooks Deep Dive',
      description: 'Advanced quiz covering useState, useEffect, useContext, and custom hooks.',
      subject: 'Programming',
      difficulty: 'Advanced',
      duration: 25,
      questions: 15,
      participants: 856,
      rating: 4.9,
      thumbnail: '/api/placeholder/300/200'
    },
    {
      id: '3',
      title: 'Database Design Principles',
      description: 'Test your understanding of relational databases, normalization, and SQL queries.',
      subject: 'Database',
      difficulty: 'Intermediate',
      duration: 30,
      questions: 25,
      participants: 642,
      rating: 4.7,
      thumbnail: '/api/placeholder/300/200'
    },
    {
      id: '4',
      title: 'Machine Learning Basics',
      description: 'Introduction to ML concepts, algorithms, and practical applications.',
      subject: 'AI/ML',
      difficulty: 'Beginner',
      duration: 20,
      questions: 18,
      participants: 1156,
      rating: 4.6,
      thumbnail: '/api/placeholder/300/200'
    },
    {
      id: '5',
      title: 'Advanced Python Programming',
      description: 'Decorators, generators, metaclasses, and advanced Python concepts.',
      subject: 'Programming',
      difficulty: 'Advanced',
      duration: 35,
      questions: 22,
      participants: 423,
      rating: 4.8,
      thumbnail: '/api/placeholder/300/200'
    },
    {
      id: '6',
      title: 'Web Security Fundamentals',
      description: 'Learn about common web vulnerabilities and security best practices.',
      subject: 'Security',
      difficulty: 'Intermediate',
      duration: 28,
      questions: 20,
      participants: 789,
      rating: 4.7,
      thumbnail: '/api/placeholder/300/200'
    }
  ];

  const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];
  const subjects = ['All', 'Programming', 'Database', 'AI/ML', 'Security'];

  const filteredQuizzes = quizzes.filter(quiz => {
    const matchesDifficulty = selectedDifficulty === 'All' || quiz.difficulty === selectedDifficulty;
    const matchesSubject = selectedSubject === 'All' || quiz.subject === selectedSubject;
    const matchesSearch = quiz.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         quiz.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesDifficulty && matchesSubject && matchesSearch;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'Advanced': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-brand-deep via-brand-navy to-brand-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="flex items-center justify-center mb-6">
              <div className="bg-white bg-opacity-20 rounded-full p-4">
                <GraduationCap className="h-12 w-12" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Test Your Knowledge
            </h1>
            <p className="text-xl text-brand-light mb-8 max-w-3xl mx-auto">
              Challenge yourself with our comprehensive quizzes and track your learning progress
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-brand-light">{quizzes.length}</div>
                <div className="text-sm text-brand-light">Available Quizzes</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-brand-light">
                  {quizzes.reduce((acc, quiz) => acc + quiz.participants, 0).toLocaleString()}
                </div>
                <div className="text-sm text-brand-light">Total Attempts</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-brand-light">
                  {subjects.length - 1}
                </div>
                <div className="text-sm text-brand-light">Subject Areas</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-brand-light">4.7</div>
                <div className="text-sm text-brand-light">Average Rating</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters and Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-8"
        >
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search quizzes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center space-x-2">
                <Filter className="h-5 w-5 text-gray-500" />
                <select
                  value={selectedDifficulty}
                  onChange={(e) => setSelectedDifficulty(e.target.value)}
                  className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent"
                >
                  {difficulties.map(difficulty => (
                    <option key={difficulty} value={difficulty}>{difficulty}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center space-x-2">
                <BookOpen className="h-5 w-5 text-gray-500" />
                <select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent"
                >
                  {subjects.map(subject => (
                    <option key={subject} value={subject}>{subject}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quiz Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredQuizzes.map((quiz, index) => (
            <motion.div
              key={quiz.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
            >
              <Card className="h-full hover:shadow-lg transition-all duration-300 group">
                <div className="relative">
                  {/* Thumbnail */}
                  <div className="aspect-video bg-gradient-to-br from-brand-blue to-brand-navy rounded-lg mb-4 flex items-center justify-center">
                    <GraduationCap className="h-12 w-12 text-brand-light" />
                  </div>
                  
                  {/* Completion Badge */}
                  {quiz.completed && (
                    <div className="absolute top-2 right-2 bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium flex items-center">
                      <Trophy className="h-3 w-3 mr-1" />
                      {quiz.score}%
                    </div>
                  )}
                  
                  {/* Difficulty Badge */}
                  <div className="absolute top-2 left-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(quiz.difficulty)}`}>
                      {quiz.difficulty}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-brand-blue dark:text-brand-light font-medium">
                      {quiz.subject}
                    </span>
                    <div className="flex items-center text-yellow-500">
                      <Star className="h-4 w-4 fill-current" />
                      <span className="text-sm text-gray-600 dark:text-gray-400 ml-1">
                        {quiz.rating}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-brand-blue transition-colors">
                    {quiz.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                    {quiz.description}
                  </p>

                  <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {quiz.duration} min
                    </div>
                    <div className="flex items-center">
                      <Target className="h-4 w-4 mr-1" />
                      {quiz.questions} questions
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      {quiz.participants.toLocaleString()}
                    </div>
                  </div>

                  <Link
                    to={`/quiz/${quiz.id}`}
                    className="w-full bg-brand-navy text-white py-2 px-4 rounded-lg hover:bg-brand-deep transition-colors flex items-center justify-center font-medium"
                  >
                    <Play className="h-4 w-4 mr-2" />
                    {quiz.completed ? 'Retake Quiz' : 'Start Quiz'}
                  </Link>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* No Results */}
        {filteredQuizzes.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <GraduationCap className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No quizzes found
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              Try adjusting your filters or search query.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default QuizzesPage;
