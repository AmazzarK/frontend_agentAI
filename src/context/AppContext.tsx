import React, { createContext, useContext, useReducer, ReactNode } from 'react';

// Types
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'student' | 'mentor';
  avatar?: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  duration: number;
  level: 'beginner' | 'intermediate' | 'advanced';
  thumbnail: string;
  enrolledStudents: number;
  rating: number;
  price: number;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string;
  duration: number;
  type: 'video' | 'text' | 'quiz';
  completed: boolean;
  content?: string;
  videoUrl?: string;
}

export interface Quiz {
  id: string;
  title: string;
  questions: Question[];
  timeLimit: number;
  passingScore: number;
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

// State
interface AppState {
  user: User | null;
  courses: Course[];
  enrolledCourses: Course[];
  currentCourse: Course | null;
  darkMode: boolean;
  sidebarOpen: boolean;
  loading: boolean;
  error: string | null;
}

// Actions
type AppAction =
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'SET_COURSES'; payload: Course[] }
  | { type: 'SET_ENROLLED_COURSES'; payload: Course[] }
  | { type: 'SET_CURRENT_COURSE'; payload: Course | null }
  | { type: 'TOGGLE_DARK_MODE' }
  | { type: 'TOGGLE_SIDEBAR' }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'ENROLL_COURSE'; payload: string }
  | { type: 'COMPLETE_LESSON'; payload: { courseId: string; lessonId: string } };

// Initial state
const initialState: AppState = {
  user: null,
  courses: [],
  enrolledCourses: [],
  currentCourse: null,
  darkMode: false,
  sidebarOpen: false,
  loading: false,
  error: null,
};

// Reducer
const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_COURSES':
      return { ...state, courses: action.payload };
    case 'SET_ENROLLED_COURSES':
      return { ...state, enrolledCourses: action.payload };
    case 'SET_CURRENT_COURSE':
      return { ...state, currentCourse: action.payload };
    case 'TOGGLE_DARK_MODE':
      return { ...state, darkMode: !state.darkMode };
    case 'TOGGLE_SIDEBAR':
      return { ...state, sidebarOpen: !state.sidebarOpen };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'ENROLL_COURSE':
      const courseToEnroll = state.courses.find(c => c.id === action.payload);
      if (courseToEnroll && !state.enrolledCourses.find(c => c.id === action.payload)) {
        return {
          ...state,
          enrolledCourses: [...state.enrolledCourses, courseToEnroll],
        };
      }
      return state;
    case 'COMPLETE_LESSON':
      return {
        ...state,
        enrolledCourses: state.enrolledCourses.map(course =>
          course.id === action.payload.courseId
            ? {
                ...course,
                lessons: course.lessons.map(lesson =>
                  lesson.id === action.payload.lessonId
                    ? { ...lesson, completed: true }
                    : lesson
                ),
              }
            : course
        ),
        currentCourse: state.currentCourse?.id === action.payload.courseId
          ? {
              ...state.currentCourse,
              lessons: state.currentCourse.lessons.map(lesson =>
                lesson.id === action.payload.lessonId
                  ? { ...lesson, completed: true }
                  : lesson
              ),
            }
          : state.currentCourse,
      };
    default:
      return state;
  }
};

// Context
const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

// Provider
export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Apply dark mode to document
  React.useEffect(() => {
    if (state.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.darkMode]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

// Hook
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
