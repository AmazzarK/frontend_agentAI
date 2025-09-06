import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className, 
  hover = false, 
  onClick 
}) => {
  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.02 } : undefined}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className={cn(
        'bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700',
        hover && 'cursor-pointer hover:shadow-lg hover:border-gray-300 dark:hover:border-gray-600',
        className
      )}
    >
      {children}
    </motion.div>
  );
};

interface CourseCardProps {
  course: {
    id: string;
    title: string;
    description: string;
    instructor: string;
    duration: number;
    level: string;
    thumbnail: string;
    enrolledStudents: number;
    rating: number;
    price: number;
  };
  onEnroll?: (courseId: string) => void;
  isEnrolled?: boolean;
}

export const CourseCard: React.FC<CourseCardProps> = ({ 
  course, 
  onEnroll, 
  isEnrolled = false 
}) => {
  const levelColors = {
    beginner: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    intermediate: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    advanced: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
  };

  return (
    <Card hover className="overflow-hidden group">
      <div className="relative">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3">
          <span className={cn(
            'px-2 py-1 text-xs font-medium rounded-full',
            levelColors[course.level as keyof typeof levelColors]
          )}>
            {course.level}
          </span>
        </div>
        <div className="absolute top-3 right-3 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm">
          {Math.floor(course.duration / 60)}h {course.duration % 60}m
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
          {course.title}
        </h3>
        
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
          {course.description}
        </p>
        
        <div className="flex items-center mb-4">
          <div className="flex items-center text-yellow-400">
            {'★'.repeat(Math.floor(course.rating))}
            {'☆'.repeat(5 - Math.floor(course.rating))}
          </div>
          <span className="ml-1 text-sm text-gray-600 dark:text-gray-400">
            {course.rating} ({course.enrolledStudents.toLocaleString()})
          </span>
        </div>
        
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-gray-600 dark:text-gray-400">
            by {course.instructor}
          </span>
          <span className="text-lg font-bold text-brand-blue dark:text-brand-light">
            ${course.price}
          </span>
        </div>
        
        <button
          onClick={() => onEnroll?.(course.id)}
          disabled={isEnrolled}
          className={cn(
            'w-full py-2 px-4 rounded-lg font-medium transition-colors',
            isEnrolled
              ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 cursor-default'
              : 'bg-brand-navy text-white hover:bg-brand-deep dark:bg-brand-blue dark:hover:bg-brand-navy'
          )}
        >
          {isEnrolled ? 'Enrolled' : 'Enroll Now'}
        </button>
      </div>
    </Card>
  );
};

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon: React.ReactNode;
  color?: 'blue' | 'green' | 'yellow' | 'lightblue' | 'red';
}

export const StatsCard: React.FC<StatsCardProps> = ({ 
  title, 
  value, 
  change, 
  icon, 
  color = 'blue' 
}) => {
  const colorClasses = {
    blue: 'bg-brand-blue/10 dark:bg-brand-blue/20 text-brand-navy dark:text-brand-blue',
    green: 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400',
    yellow: 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400',
    lightblue: 'bg-brand-light/50 dark:bg-brand-light/20 text-brand-deep dark:text-brand-light',
    red: 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400',
  };

  return (
    <Card>
      <div className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
              {title}
            </p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
              {value}
            </p>
            {change !== undefined && (
              <p className={cn(
                'text-sm mt-2 flex items-center',
                change >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
              )}>
                <span className="mr-1">
                  {change >= 0 ? '↗' : '↘'}
                </span>
                {Math.abs(change)}% from last month
              </p>
            )}
          </div>
          <div className={cn('p-3 rounded-lg', colorClasses[color])}>
            {icon}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default Card;
