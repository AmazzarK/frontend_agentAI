import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Clock,
  ArrowRight,
  ArrowLeft,
  Award,
  RotateCcw,
  BookOpen,
  Target
} from 'lucide-react';
import { Card } from '../components/common/Card';
import { useQuizzes } from '../hooks/useApi';

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

interface QuizState {
  currentQuestion: number;
  answers: Record<string, number>;
  showResults: boolean;
  timeRemaining: number;
  isCompleted: boolean;
}

const QuizPage: React.FC = () => {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const { quizzes } = useQuizzes();
  
  const [quizState, setQuizState] = useState<QuizState>({
    currentQuestion: 0,
    answers: {},
    showResults: false,
    timeRemaining: 1800, // 30 minutes
    isCompleted: false
  });

  const quiz = quizzes.find(q => q.id === quizId);

  // Mock questions for demo
  const questions: Question[] = [
    {
      id: '1',
      question: 'What is the correct way to create a React component?',
      options: [
        'function MyComponent() { return <div>Hello</div>; }',
        'const MyComponent = () => { return <div>Hello</div>; }',
        'class MyComponent extends React.Component { render() { return <div>Hello</div>; } }',
        'All of the above'
      ],
      correctAnswer: 3,
      explanation: 'React components can be created using function declarations, arrow functions, or class components. All are valid approaches.'
    },
    {
      id: '2',
      question: 'Which hook is used for side effects in React?',
      options: [
        'useState',
        'useEffect',
        'useContext',
        'useReducer'
      ],
      correctAnswer: 1,
      explanation: 'useEffect is the hook specifically designed for handling side effects like API calls, subscriptions, and manual DOM manipulation.'
    },
    {
      id: '3',
      question: 'What is the virtual DOM in React?',
      options: [
        'A copy of the real DOM kept in memory',
        'A JavaScript representation of the actual DOM',
        'A lightweight copy of the DOM that React uses for efficient updates',
        'All of the above'
      ],
      correctAnswer: 3,
      explanation: 'The virtual DOM is React\'s JavaScript representation of the actual DOM, kept in memory for efficient diffing and updates.'
    }
  ];

  useEffect(() => {
    if (!quiz) {
      navigate('/courses');
      return;
    }

    const timer = setInterval(() => {
      setQuizState(prev => {
        if (prev.timeRemaining <= 1) {
          handleSubmitQuiz();
          return prev;
        }
        return { ...prev, timeRemaining: prev.timeRemaining - 1 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [quiz, navigate]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (answerIndex: number) => {
    const currentQuestionId = questions[quizState.currentQuestion].id;
    setQuizState(prev => ({
      ...prev,
      answers: { ...prev.answers, [currentQuestionId]: answerIndex }
    }));
  };

  const handleNextQuestion = () => {
    if (quizState.currentQuestion < questions.length - 1) {
      setQuizState(prev => ({
        ...prev,
        currentQuestion: prev.currentQuestion + 1
      }));
    }
  };

  const handlePrevQuestion = () => {
    if (quizState.currentQuestion > 0) {
      setQuizState(prev => ({
        ...prev,
        currentQuestion: prev.currentQuestion - 1
      }));
    }
  };

  const handleSubmitQuiz = () => {
    setQuizState(prev => ({
      ...prev,
      showResults: true,
      isCompleted: true
    }));
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach(question => {
      if (quizState.answers[question.id] === question.correctAnswer) {
        correct++;
      }
    });
    return { correct, total: questions.length, percentage: (correct / questions.length) * 100 };
  };

  const restartQuiz = () => {
    setQuizState({
      currentQuestion: 0,
      answers: {},
      showResults: false,
      timeRemaining: 1800,
      isCompleted: false
    });
  };

  if (!quiz) {
    return <div>Loading...</div>;
  }

  const currentQuestion = questions[quizState.currentQuestion];
  const currentAnswer = quizState.answers[currentQuestion.id];
  const score = calculateScore();

  if (quizState.showResults) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="bg-gradient-primary rounded-2xl p-8 text-white mb-6">
            <Award className="h-16 w-16 mx-auto mb-4 text-yellow-300" />
            <h1 className="text-3xl font-bold mb-2">Quiz Completed!</h1>
            <p className="text-brand-light">Great job on completing the {quiz.title}</p>
          </div>

          <Card className="p-8">
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-brand-navy">{score.correct}</div>
                <div className="text-gray-600">Correct Answers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-brand-navy">{score.total}</div>
                <div className="text-gray-600">Total Questions</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-brand-blue">{score.percentage.toFixed(1)}%</div>
                <div className="text-gray-600">Score</div>
              </div>
            </div>

            <div className="flex justify-center space-x-4">
              <button
                onClick={restartQuiz}
                className="flex items-center px-6 py-3 bg-brand-navy text-white rounded-lg hover:bg-brand-deep transition-colors"
              >
                <RotateCcw className="h-5 w-5 mr-2" />
                Retake Quiz
              </button>
              <button
                onClick={() => navigate('/courses')}
                className="flex items-center px-6 py-3 bg-brand-blue text-white rounded-lg hover:bg-brand-navy transition-colors"
              >
                <BookOpen className="h-5 w-5 mr-2" />
                Back to Courses
              </button>
            </div>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Quiz Header */}
      <Card className="p-6 bg-gradient-primary text-white">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold mb-2">{quiz.title}</h1>
            <p className="text-brand-light">Question {quizState.currentQuestion + 1} of {questions.length}</p>
          </div>
          <div className="text-right">
            <div className="flex items-center space-x-2 mb-2">
              <Clock className="h-5 w-5" />
              <span className="text-xl font-mono">{formatTime(quizState.timeRemaining)}</span>
            </div>
            <div className="text-brand-light">Time Remaining</div>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="mt-4">
          <div className="bg-brand-navy rounded-full h-2">
            <div 
              className="bg-brand-light rounded-full h-2 transition-all duration-300"
              style={{ width: `${((quizState.currentQuestion + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>
      </Card>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={quizState.currentQuestion}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="p-8">
            <div className="flex items-start space-x-4 mb-6">
              <div className="bg-brand-blue text-white rounded-full w-8 h-8 flex items-center justify-center font-semibold">
                {quizState.currentQuestion + 1}
              </div>
              <h2 className="text-xl font-semibold text-brand-navy flex-1">
                {currentQuestion.question}
              </h2>
            </div>

            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => handleAnswerSelect(index)}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                    currentAnswer === index
                      ? 'border-brand-blue bg-brand-blue/10 text-brand-navy'
                      : 'border-gray-200 hover:border-brand-light hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      currentAnswer === index
                        ? 'border-brand-blue bg-brand-blue text-white'
                        : 'border-gray-300'
                    }`}>
                      {currentAnswer === index && <div className="w-3 h-3 bg-white rounded-full" />}
                    </div>
                    <span>{option}</span>
                  </div>
                </motion.button>
              ))}
            </div>
          </Card>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <Card className="p-6">
        <div className="flex justify-between items-center">
          <button
            onClick={handlePrevQuestion}
            disabled={quizState.currentQuestion === 0}
            className="flex items-center px-4 py-2 text-brand-navy border border-brand-navy rounded-lg hover:bg-brand-navy hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Previous
          </button>

          <div className="flex items-center space-x-2">
            {questions.map((_, index) => (
              <button
                key={index}
                onClick={() => setQuizState(prev => ({ ...prev, currentQuestion: index }))}
                className={`w-8 h-8 rounded-full ${
                  index === quizState.currentQuestion
                    ? 'bg-brand-blue text-white'
                    : questions[index] && quizState.answers[questions[index].id] !== undefined
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>

          {quizState.currentQuestion === questions.length - 1 ? (
            <button
              onClick={handleSubmitQuiz}
              disabled={currentAnswer === undefined}
              className="flex items-center px-6 py-2 bg-brand-navy text-white rounded-lg hover:bg-brand-deep transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Target className="h-5 w-5 mr-2" />
              Submit Quiz
            </button>
          ) : (
            <button
              onClick={handleNextQuestion}
              disabled={currentAnswer === undefined}
              className="flex items-center px-4 py-2 bg-brand-blue text-white rounded-lg hover:bg-brand-navy transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
              <ArrowRight className="h-5 w-5 ml-2" />
            </button>
          )}
        </div>
      </Card>
    </div>
  );
};

export default QuizPage;
