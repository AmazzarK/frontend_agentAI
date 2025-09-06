import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Play,
  Clock,
  Users,
  Star,
  BookOpen,
  CheckCircle2,
  Lock,
  ArrowLeft,
  Share2,
  Heart,
  Target,
  ChevronRight
} from 'lucide-react';
import { Card } from '../components/common/Card';
import { useCourses } from '../hooks/useApi';

interface Lesson {
  id: string;
  title: string;
  duration: number;
  type: 'video' | 'text' | 'quiz';
  isCompleted: boolean;
  isLocked: boolean;
}

interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
  isCompleted: boolean;
}

const CourseDetail: React.FC = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { courses, enroll } = useCourses();
  const [activeTab, setActiveTab] = useState<'overview' | 'curriculum' | 'reviews'>('overview');
  const [isEnrolled, setIsEnrolled] = useState(false);

  const course = courses.find(c => c.id === courseId);

  if (!course) {
    return <div>Course not found</div>;
  }

  // Mock course modules and lessons
  const modules: Module[] = [
    {
      id: '1',
      title: 'Introduction to React',
      isCompleted: true,
      lessons: [
        { id: '1', title: 'What is React?', duration: 600, type: 'video', isCompleted: true, isLocked: false },
        { id: '2', title: 'Setting up Development Environment', duration: 900, type: 'video', isCompleted: true, isLocked: false },
        { id: '3', title: 'Your First React Component', duration: 720, type: 'video', isCompleted: false, isLocked: false },
        { id: '4', title: 'Introduction Quiz', duration: 300, type: 'quiz', isCompleted: false, isLocked: false }
      ]
    },
    {
      id: '2',
      title: 'Components and Props',
      isCompleted: false,
      lessons: [
        { id: '5', title: 'Understanding Components', duration: 540, type: 'video', isCompleted: false, isLocked: !isEnrolled },
        { id: '6', title: 'Props and Data Flow', duration: 480, type: 'video', isCompleted: false, isLocked: !isEnrolled },
        { id: '7', title: 'Component Composition', duration: 660, type: 'video', isCompleted: false, isLocked: !isEnrolled }
      ]
    },
    {
      id: '3',
      title: 'State and Lifecycle',
      isCompleted: false,
      lessons: [
        { id: '8', title: 'useState Hook', duration: 720, type: 'video', isCompleted: false, isLocked: !isEnrolled },
        { id: '9', title: 'useEffect Hook', duration: 840, type: 'video', isCompleted: false, isLocked: !isEnrolled },
        { id: '10', title: 'State Management Best Practices', duration: 600, type: 'text', isCompleted: false, isLocked: !isEnrolled }
      ]
    }
  ];

  const totalLessons = modules.reduce((acc, module) => acc + module.lessons.length, 0);
  const completedLessons = modules.reduce((acc, module) => 
    acc + module.lessons.filter(lesson => lesson.isCompleted).length, 0
  );
  const progress = (completedLessons / totalLessons) * 100;

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
  };

  const handleEnroll = async () => {
    await enroll(course.id);
    setIsEnrolled(true);
  };

  const handleLessonClick = (lesson: Lesson) => {
    if (lesson.isLocked) return;
    if (lesson.type === 'quiz') {
      navigate(`/quiz/${lesson.id}`);
    } else {
      navigate(`/lesson/${lesson.id}`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="relative">
        <button
          onClick={() => navigate('/courses')}
          className="flex items-center text-brand-navy hover:text-brand-deep mb-6 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Courses
        </button>

        <div className="bg-gradient-primary rounded-2xl p-8 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-12 -translate-x-12" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-4 mb-4">
                <span className="px-3 py-1 bg-brand-light/20 rounded-full text-sm font-medium">
                  {course.level}
                </span>
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 fill-current text-yellow-300" />
                  <span className="font-semibold">{course.rating}</span>
                  <span className="text-brand-light">({course.enrolledStudents.toLocaleString()} students)</span>
                </div>
              </div>
              
              <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
              <p className="text-xl text-brand-light mb-6">{course.description}</p>
              
              <div className="flex items-center space-x-6 text-brand-light">
                <div className="flex items-center space-x-2">
                  <Clock className="h-5 w-5" />
                  <span>{formatDuration(course.duration)}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <BookOpen className="h-5 w-5" />
                  <span>{totalLessons} lessons</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-5 w-5" />
                  <span>{course.enrolledStudents.toLocaleString()} enrolled</span>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="text-center mb-6">
                <div className="text-3xl font-bold mb-2">${course.price}</div>
                <div className="text-brand-light">One-time payment</div>
              </div>

              {isEnrolled ? (
                <div className="space-y-4">
                  <div className="bg-green-500/20 border border-green-400 rounded-lg p-4 text-center">
                    <CheckCircle2 className="h-6 w-6 mx-auto mb-2 text-green-300" />
                    <div className="font-semibold">Enrolled</div>
                    <div className="text-sm text-green-200">{progress.toFixed(0)}% Complete</div>
                  </div>
                  <button
                    onClick={() => navigate(`/lesson/${modules[0].lessons[0].id}`)}
                    className="w-full bg-white text-brand-navy py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                  >
                    Continue Learning
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleEnroll}
                  className="w-full bg-white text-brand-navy py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors mb-4"
                >
                  Enroll Now
                </button>
              )}

              <div className="flex justify-center space-x-4 text-sm">
                <button className="flex items-center space-x-1 text-brand-light hover:text-white">
                  <Heart className="h-4 w-4" />
                  <span>Save</span>
                </button>
                <button className="flex items-center space-x-1 text-brand-light hover:text-white">
                  <Share2 className="h-4 w-4" />
                  <span>Share</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Card className="p-0 overflow-hidden">
        <div className="border-b border-gray-200">
          <nav className="flex">
            {(['overview', 'curriculum', 'reviews'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 font-medium capitalize transition-colors ${
                  activeTab === tab
                    ? 'text-brand-navy border-b-2 border-brand-navy bg-brand-light/20'
                    : 'text-gray-600 hover:text-brand-navy'
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* What you'll learn */}
              <div>
                <h3 className="text-xl font-semibold text-brand-navy mb-4">What you'll learn</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    'Build interactive web applications with React',
                    'Understand component-based architecture',
                    'Master React hooks and state management',
                    'Implement routing and navigation',
                    'Handle forms and user input',
                    'Connect to APIs and manage data'
                  ].map((item, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5" />
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Prerequisites */}
              <div>
                <h3 className="text-xl font-semibold text-brand-navy mb-4">Prerequisites</h3>
                <div className="space-y-2">
                  <div className="flex items-center space-x-3">
                    <Target className="h-5 w-5 text-brand-blue" />
                    <span>Basic knowledge of JavaScript (ES6+)</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Target className="h-5 w-5 text-brand-blue" />
                    <span>Understanding of HTML and CSS</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Target className="h-5 w-5 text-brand-blue" />
                    <span>Familiarity with modern web development concepts</span>
                  </div>
                </div>
              </div>

              {/* Instructor */}
              <div>
                <h3 className="text-xl font-semibold text-brand-navy mb-4">Meet your instructor</h3>
                <div className="flex items-start space-x-4">
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
                    alt="Instructor"
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-brand-navy">Alex Johnson</h4>
                    <p className="text-brand-blue mb-2">Senior React Developer at TechCorp</p>
                    <p className="text-gray-600 text-sm">
                      Alex has been working with React for over 5 years and has built numerous production applications. 
                      He's passionate about teaching and helping developers master modern web technologies.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'curriculum' && (
            <div className="space-y-6">
              {modules.map((module) => (
                <div key={module.id} className="border border-gray-200 rounded-lg overflow-hidden">
                  <div className="bg-gray-50 p-4 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-brand-navy">{module.title}</h3>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <span>{module.lessons.length} lessons</span>
                        <span>•</span>
                        <span>{formatDuration(module.lessons.reduce((acc, lesson) => acc + lesson.duration, 0))}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="divide-y divide-gray-200">
                    {module.lessons.map((lesson) => (
                      <button
                        key={lesson.id}
                        onClick={() => handleLessonClick(lesson)}
                        disabled={lesson.isLocked}
                        className={`w-full p-4 text-left hover:bg-gray-50 transition-colors ${
                          lesson.isLocked ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            {lesson.isCompleted ? (
                              <CheckCircle2 className="h-5 w-5 text-green-500" />
                            ) : lesson.isLocked ? (
                              <Lock className="h-5 w-5 text-gray-400" />
                            ) : (
                              <Play className="h-5 w-5 text-brand-blue" />
                            )}
                            <div>
                              <div className="font-medium text-gray-900">{lesson.title}</div>
                              <div className="text-sm text-gray-500 capitalize">{lesson.type} • {formatDuration(lesson.duration)}</div>
                            </div>
                          </div>
                          <ChevronRight className="h-5 w-5 text-gray-400" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-brand-navy mb-2">{course.rating}</div>
                  <div className="flex justify-center mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <div className="text-gray-600">Based on {course.enrolledStudents.toLocaleString()} reviews</div>
                </div>
                
                <div className="md:col-span-2">
                  <div className="space-y-2">
                    {[5, 4, 3, 2, 1].map((stars) => (
                      <div key={stars} className="flex items-center space-x-2">
                        <span className="text-sm w-8">{stars}★</span>
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-yellow-400 h-2 rounded-full"
                            style={{ width: `${stars === 5 ? 70 : stars === 4 ? 20 : stars === 3 ? 7 : stars === 2 ? 2 : 1}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-600 w-8">{stars === 5 ? '70%' : stars === 4 ? '20%' : stars === 3 ? '7%' : stars === 2 ? '2%' : '1%'}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sample Reviews */}
              <div className="space-y-4">
                {[
                  {
                    name: 'Sarah Chen',
                    rating: 5,
                    date: '2 weeks ago',
                    comment: 'Excellent course! The instructor explains complex concepts in a very clear and understandable way. The hands-on projects really helped solidify my understanding.'
                  },
                  {
                    name: 'Mike Rodriguez',
                    rating: 5,
                    date: '1 month ago',
                    comment: 'Great course structure and pacing. I went from knowing nothing about React to building my first app. Highly recommended!'
                  },
                  {
                    name: 'Emily Watson',
                    rating: 4,
                    date: '3 weeks ago',
                    comment: 'Very comprehensive course. Some sections could be a bit more detailed, but overall a great learning experience.'
                  }
                ].map((review, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-brand-blue rounded-full flex items-center justify-center text-white font-semibold">
                          {review.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{review.name}</div>
                          <div className="text-sm text-gray-500">{review.date}</div>
                        </div>
                      </div>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`h-4 w-4 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-700">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default CourseDetail;
