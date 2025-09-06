import { useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { useApp } from '../context/AppContext';
import type { Course, User, Quiz } from '../context/AppContext';

// Mock API functions (replace with actual API calls)
const api = {
  login: async (email: string, _password: string): Promise<User> => {
    // Mock login
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {
      id: '1',
      email,
      name: 'John Doe',
      role: 'student',
      avatar: 'https://via.placeholder.com/40',
    };
  },

  getCourses: async (): Promise<Course[]> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return [
      {
        id: '1',
        title: 'Introduction to React',
        description: 'Learn the basics of React and build modern web applications',
        instructor: 'Jane Smith',
        duration: 120,
        level: 'beginner',
        thumbnail: 'https://via.placeholder.com/300x200',
        enrolledStudents: 1250,
        rating: 4.8,
        price: 99,
        lessons: [
          {
            id: '1',
            title: 'Getting Started with React',
            duration: 15,
            type: 'video',
            completed: false,
            videoUrl: 'https://example.com/video1',
          },
          {
            id: '2',
            title: 'React Components',
            duration: 20,
            type: 'video',
            completed: false,
            videoUrl: 'https://example.com/video2',
          },
        ],
      },
      {
        id: '2',
        title: 'Advanced JavaScript',
        description: 'Master advanced JavaScript concepts and patterns',
        instructor: 'Mike Johnson',
        duration: 180,
        level: 'advanced',
        thumbnail: 'https://via.placeholder.com/300x200',
        enrolledStudents: 850,
        rating: 4.9,
        price: 149,
        lessons: [
          {
            id: '3',
            title: 'Closures and Scope',
            duration: 25,
            type: 'video',
            completed: false,
            videoUrl: 'https://example.com/video3',
          },
        ],
      },
    ];
  },

  enrollCourse: async (_courseId: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
  },

  getQuizzes: async (): Promise<Quiz[]> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return [
      {
        id: '1',
        title: 'React Basics Quiz',
        timeLimit: 30,
        passingScore: 70,
        questions: [
          {
            id: '1',
            question: 'What is JSX?',
            options: [
              'JavaScript XML',
              'Java Syntax Extension',
              'JavaScript Extension',
              'None of the above',
            ],
            correctAnswer: 0,
            explanation: 'JSX stands for JavaScript XML and allows you to write HTML-like syntax in JavaScript.',
          },
        ],
      },
    ];
  },
};

// Auth hook
export const useAuth = () => {
  const { state, dispatch } = useApp();
  const queryClient = useQueryClient();

  const loginMutation = useMutation(
    ({ email, password }: { email: string; password: string }) =>
      api.login(email, password),
    {
      onSuccess: (user) => {
        dispatch({ type: 'SET_USER', payload: user });
        localStorage.setItem('user', JSON.stringify(user));
      },
      onError: (_error) => {
        dispatch({ type: 'SET_ERROR', payload: 'Login failed' });
      },
    }
  );

  const logout = () => {
    dispatch({ type: 'SET_USER', payload: null });
    localStorage.removeItem('user');
    queryClient.clear();
  };

  return {
    user: state.user,
    login: loginMutation.mutate,
    logout,
    isLoggingIn: loginMutation.isLoading,
    loginError: loginMutation.error,
  };
};

// Courses hook
export const useCourses = () => {
  const { state, dispatch } = useApp();

  const coursesQuery = useQuery('courses', api.getCourses, {
    onSuccess: (courses) => {
      dispatch({ type: 'SET_COURSES', payload: courses });
    },
    onError: () => {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to load courses' });
    },
  });

  const enrollMutation = useMutation(api.enrollCourse, {
    onSuccess: (_, courseId) => {
      dispatch({ type: 'ENROLL_COURSE', payload: courseId });
    },
    onError: () => {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to enroll in course' });
    },
  });

  return {
    courses: state.courses,
    enrolledCourses: state.enrolledCourses,
    currentCourse: state.currentCourse,
    isLoading: coursesQuery.isLoading,
    enroll: enrollMutation.mutate,
    isEnrolling: enrollMutation.isLoading,
    setCurrentCourse: (course: Course | null) =>
      dispatch({ type: 'SET_CURRENT_COURSE', payload: course }),
    completeLesson: (courseId: string, lessonId: string) =>
      dispatch({ type: 'COMPLETE_LESSON', payload: { courseId, lessonId } }),
  };
};

// Quizzes hook
export const useQuizzes = () => {
  const quizzesQuery = useQuery('quizzes', api.getQuizzes);

  return {
    quizzes: quizzesQuery.data || [],
    isLoading: quizzesQuery.isLoading,
    error: quizzesQuery.error,
  };
};

// Dark mode hook
export const useDarkMode = () => {
  const { state, dispatch } = useApp();

  const toggleDarkMode = () => {
    dispatch({ type: 'TOGGLE_DARK_MODE' });
    localStorage.setItem('darkMode', (!state.darkMode).toString());
  };

  // Initialize dark mode from localStorage
  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode');
    if (savedDarkMode === 'true' && !state.darkMode) {
      dispatch({ type: 'TOGGLE_DARK_MODE' });
    }
  }, [state.darkMode, dispatch]);

  return {
    darkMode: state.darkMode,
    toggleDarkMode,
  };
};
