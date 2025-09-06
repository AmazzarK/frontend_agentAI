import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Clock,
  Trophy,
  TrendingUp,
  Play,
  CheckCircle2,
  Star,
} from 'lucide-react';
import { Card, StatsCard, CourseCard } from '../components/common/Card';
import { useCourses } from '../hooks/useApi';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';

const DashboardStudent: React.FC = () => {
  const { enrolledCourses, courses } = useCourses();

  // Mock data for charts
  const progressData = [
    { name: 'Week 1', progress: 20 },
    { name: 'Week 2', progress: 35 },
    { name: 'Week 3', progress: 50 },
    { name: 'Week 4', progress: 75 },
    { name: 'Week 5', progress: 85 },
  ];

  const skillData = [
    { name: 'React', value: 85 },
    { name: 'JavaScript', value: 90 },
    { name: 'CSS', value: 75 },
    { name: 'Node.js', value: 60 },
  ];

  const timeSpentData = [
    { name: 'React Course', hours: 25 },
    { name: 'JavaScript', hours: 20 },
    { name: 'CSS Basics', hours: 15 },
    { name: 'Node.js', hours: 10 },
  ];

  // Calculate stats
  const totalCourses = enrolledCourses.length;
  const completedLessons = enrolledCourses.reduce((acc, course) => 
    acc + course.lessons.filter(lesson => lesson.completed).length, 0
  );
  const totalLessons = enrolledCourses.reduce((acc, course) => acc + course.lessons.length, 0);
  const progressPercentage = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  const recentCourses = enrolledCourses.slice(0, 3);
  const suggestedCourses = courses.filter(course => 
    !enrolledCourses.find(enrolled => enrolled.id === course.id)
  ).slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-primary rounded-2xl p-8 text-white"
      >
        <h1 className="text-3xl font-bold mb-2">Welcome back, Student!</h1>
        <p className="text-brand-light mb-6">
          Continue your learning journey and achieve your goals
        </p>
        
        <div className="flex items-center space-x-6">
          <div className="text-center">
            <div className="text-2xl font-bold">{totalCourses}</div>
            <div className="text-sm text-brand-light">Enrolled Courses</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">{completedLessons}</div>
            <div className="text-sm text-brand-light">Completed Lessons</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">{progressPercentage}%</div>
            <div className="text-sm text-brand-light">Overall Progress</div>
          </div>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Courses Enrolled"
          value={totalCourses}
          change={12}
          icon={<BookOpen className="h-6 w-6" />}
          color="blue"
        />
        <StatsCard
          title="Completed Lessons"
          value={completedLessons}
          change={8}
          icon={<CheckCircle2 className="h-6 w-6" />}
          color="green"
        />
        <StatsCard
          title="Study Hours"
          value="42h"
          change={15}
          icon={<Clock className="h-6 w-6" />}
          color="yellow"
        />
        <StatsCard
          title="Achievements"
          value={5}
          change={25}
          icon={<Trophy className="h-6 w-6" />}
          color="lightblue"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Progress Chart */}
        <Card>
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Learning Progress
            </h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={progressData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="progress" 
                  stroke="#3B82F6" 
                  strokeWidth={3}
                  dot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Time Spent Chart */}
        <Card>
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Time Spent by Course
            </h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={timeSpentData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="hours" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Current Courses */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Continue Learning
          </h2>
          <Link 
            to="/courses" 
            className="text-brand-blue hover:text-brand-deep dark:text-brand-light font-medium"
          >
            View All →
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentCourses.map((course) => {
            const completedCount = course.lessons.filter(l => l.completed).length;
            const progress = Math.round((completedCount / course.lessons.length) * 100);
            
            return (
              <Card key={course.id} hover>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {course.title}
                    </h3>
                    <span className="text-xs bg-brand-light text-brand-deep dark:bg-brand-navy dark:text-brand-light px-2 py-1 rounded-full">
                      {progress}%
                    </span>
                  </div>
                  
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-4">
                    <div 
                      className="bg-brand-blue h-2 rounded-full transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-4">
                    <span>{completedCount}/{course.lessons.length} lessons</span>
                    <span>{course.duration} min</span>
                  </div>
                  
                  <Link
                    to={`/courses/${course.id}`}
                    className="flex items-center justify-center w-full bg-brand-navy text-white py-2 px-4 rounded-lg hover:bg-brand-deep transition-colors"
                  >
                    <Play className="h-4 w-4 mr-2" />
                    Continue
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Suggested Courses */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Recommended for You
          </h2>
          <Link 
            to="/courses" 
            className="text-brand-blue hover:text-brand-deep dark:text-brand-light font-medium"
          >
            Explore More →
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {suggestedCourses.map((course) => (
            <CourseCard 
              key={course.id} 
              course={course}
              onEnroll={() => {}}
            />
          ))}
        </div>
      </div>

      {/* Skills Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Skill Progress
            </h3>
            <div className="space-y-4">
              {skillData.map((skill, index) => (
                <div key={skill.name}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-700 dark:text-gray-300">{skill.name}</span>
                    <span className="text-gray-600 dark:text-gray-400">{skill.value}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.value}%` }}
                      transition={{ duration: 1, delay: index * 0.2 }}
                      className="bg-gradient-to-r from-brand-blue to-brand-light h-2 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Recent Achievements
            </h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900/20 rounded-full flex items-center justify-center">
                  <Trophy className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Course Completion</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Completed React Basics</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-brand-light dark:bg-brand-navy/20 rounded-full flex items-center justify-center">
                  <Star className="h-5 w-5 text-brand-blue dark:text-brand-light" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Perfect Score</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">100% on JavaScript Quiz</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Streak Milestone</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">7-day learning streak</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default DashboardStudent;
