import React, { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  SkipBack,
  SkipForward,
  ArrowLeft,
  CheckCircle2,
  FileText,
  Download,
  MessageSquare,
  ThumbsUp,
  Clock,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { Card } from '../components/common/Card';

interface LessonData {
  id: string;
  title: string;
  description: string;
  type: 'video' | 'text';
  videoUrl?: string;
  content?: string;
  duration: number;
  transcript?: string;
}

interface Note {
  id: string;
  timestamp: number;
  content: string;
  createdAt: string;
}

const LessonViewer: React.FC = () => {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'notes' | 'resources'>('overview');
  const [newNote, setNewNote] = useState('');
  const [notes, setNotes] = useState<Note[]>([
    {
      id: '1',
      timestamp: 120,
      content: 'Important concept about React components',
      createdAt: '2024-01-15T10:30:00Z'
    }
  ]);

  // Mock lesson data
  const lesson: LessonData = {
    id: lessonId || '1',
    title: 'Understanding React Components',
    description: 'Learn the fundamentals of React components and how to create reusable UI elements.',
    type: 'video',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    duration: 900,
    transcript: `Welcome to this lesson on React components. In this video, we'll explore the fundamental building blocks of React applications.

React components are the core of every React application. They allow you to split the UI into independent, reusable pieces, and think about each piece in isolation.

There are two main types of components in React: functional components and class components. In modern React development, we primarily use functional components with hooks.

Let's start by creating our first functional component...`
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vol = parseFloat(e.target.value);
    setVolume(vol);
    if (videoRef.current) {
      videoRef.current.volume = vol;
    }
    setIsMuted(vol === 0);
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const skipTime = (seconds: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.max(0, Math.min(duration, currentTime + seconds));
    }
  };

  const addNote = () => {
    if (newNote.trim()) {
      const note: Note = {
        id: Date.now().toString(),
        timestamp: currentTime,
        content: newNote.trim(),
        createdAt: new Date().toISOString()
      };
      setNotes([...notes, note]);
      setNewNote('');
    }
  };

  const jumpToTimestamp = (timestamp: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = timestamp;
      setCurrentTime(timestamp);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/course/1')}
          className="flex items-center text-brand-navy hover:text-brand-deep transition-colors"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Course
        </button>
        
        <button className="flex items-center px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
          <CheckCircle2 className="h-5 w-5 mr-2" />
          Mark as Complete
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Video Player */}
          {lesson.type === 'video' && (
            <Card className="p-0 overflow-hidden bg-black">
              <div className="relative aspect-video">
                <video
                  ref={videoRef}
                  src={lesson.videoUrl}
                  onTimeUpdate={handleTimeUpdate}
                  onLoadedMetadata={handleLoadedMetadata}
                  onEnded={() => setIsPlaying(false)}
                  className="w-full h-full object-cover"
                  poster="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=450&fit=crop"
                />
                
                {/* Video Controls Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4 space-y-4">
                    {/* Progress Bar */}
                    <div className="relative">
                      <input
                        type="range"
                        min={0}
                        max={duration || 0}
                        value={currentTime}
                        onChange={handleSeek}
                        className="w-full h-2 bg-white/30 rounded-lg appearance-none cursor-pointer slider"
                      />
                      <div 
                        className="absolute top-0 left-0 h-2 bg-brand-blue rounded-lg pointer-events-none"
                        style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
                      />
                    </div>
                    
                    {/* Controls */}
                    <div className="flex items-center justify-between text-white">
                      <div className="flex items-center space-x-4">
                        <button
                          onClick={handlePlayPause}
                          className="p-2 hover:bg-white/20 rounded-full transition-colors"
                        >
                          {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
                        </button>
                        
                        <button
                          onClick={() => skipTime(-10)}
                          className="p-1 hover:bg-white/20 rounded-full transition-colors"
                        >
                          <SkipBack className="h-5 w-5" />
                        </button>
                        
                        <button
                          onClick={() => skipTime(10)}
                          className="p-1 hover:bg-white/20 rounded-full transition-colors"
                        >
                          <SkipForward className="h-5 w-5" />
                        </button>
                        
                        <div className="flex items-center space-x-2">
                          <button onClick={toggleMute} className="p-1 hover:bg-white/20 rounded-full transition-colors">
                            {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                          </button>
                          <input
                            type="range"
                            min={0}
                            max={1}
                            step={0.1}
                            value={isMuted ? 0 : volume}
                            onChange={handleVolumeChange}
                            className="w-20"
                          />
                        </div>
                        
                        <span className="text-sm font-mono">
                          {formatTime(currentTime)} / {formatTime(duration)}
                        </span>
                      </div>
                      
                      <button className="p-2 hover:bg-white/20 rounded-full transition-colors">
                        <Maximize className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* Lesson Info */}
          <Card className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-brand-navy mb-2">{lesson.title}</h1>
                <p className="text-gray-600">{lesson.description}</p>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <Clock className="h-4 w-4" />
                <span>{formatTime(lesson.duration)}</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-2 text-brand-blue hover:text-brand-navy transition-colors">
                <ThumbsUp className="h-5 w-5" />
                <span>Helpful</span>
              </button>
              <button className="flex items-center space-x-2 text-brand-blue hover:text-brand-navy transition-colors">
                <MessageSquare className="h-5 w-5" />
                <span>Discuss</span>
              </button>
              <button className="flex items-center space-x-2 text-brand-blue hover:text-brand-navy transition-colors">
                <Download className="h-5 w-5" />
                <span>Download</span>
              </button>
            </div>
          </Card>

          {/* Transcript */}
          {lesson.transcript && (
            <Card className="p-6">
              <button
                onClick={() => setShowTranscript(!showTranscript)}
                className="flex items-center justify-between w-full text-left"
              >
                <h3 className="text-lg font-semibold text-brand-navy">Transcript</h3>
                {showTranscript ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
              </button>
              
              {showTranscript && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-4 pt-4 border-t border-gray-200"
                >
                  <div className="prose prose-sm max-w-none text-gray-700 whitespace-pre-line">
                    {lesson.transcript}
                  </div>
                </motion.div>
              )}
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Tabs */}
          <Card className="p-0 overflow-hidden">
            <div className="border-b border-gray-200">
              <nav className="flex">
                {(['overview', 'notes', 'resources'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 px-4 py-3 text-sm font-medium capitalize transition-colors ${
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

            <div className="p-4 max-h-96 overflow-y-auto">
              {activeTab === 'overview' && (
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-brand-navy mb-2">Key Concepts</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• Functional vs Class Components</li>
                      <li>• Component Props and State</li>
                      <li>• JSX Syntax and Elements</li>
                      <li>• Component Lifecycle</li>
                      <li>• Event Handling</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-brand-navy mb-2">Learning Objectives</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li>• Understand component architecture</li>
                      <li>• Create reusable components</li>
                      <li>• Implement proper data flow</li>
                      <li>• Handle user interactions</li>
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'notes' && (
                <div className="space-y-4">
                  {/* Add Note */}
                  <div className="space-y-2">
                    <textarea
                      value={newNote}
                      onChange={(e) => setNewNote(e.target.value)}
                      placeholder="Add a note at current timestamp..."
                      className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-brand-blue"
                      rows={3}
                    />
                    <button
                      onClick={addNote}
                      disabled={!newNote.trim()}
                      className="w-full py-2 bg-brand-blue text-white rounded-lg hover:bg-brand-navy transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Add Note
                    </button>
                  </div>

                  {/* Notes List */}
                  <div className="space-y-3">
                    {notes.map((note) => (
                      <div key={note.id} className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <button
                            onClick={() => jumpToTimestamp(note.timestamp)}
                            className="text-sm font-mono text-brand-blue hover:text-brand-navy"
                          >
                            {formatTime(note.timestamp)}
                          </button>
                          <span className="text-xs text-gray-500">
                            {new Date(note.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-sm text-gray-700">{note.content}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'resources' && (
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-brand-navy mb-3">Downloads</h4>
                    <div className="space-y-2">
                      {[
                        { name: 'Lesson Slides.pdf', size: '2.4 MB', icon: FileText },
                        { name: 'Code Examples.zip', size: '1.8 MB', icon: FileText },
                        { name: 'Exercise Files.zip', size: '3.2 MB', icon: FileText }
                      ].map((resource, index) => (
                        <button
                          key={index}
                          className="w-full flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                          <resource.icon className="h-5 w-5 text-brand-blue" />
                          <div className="flex-1 text-left">
                            <div className="font-medium text-gray-900">{resource.name}</div>
                            <div className="text-sm text-gray-500">{resource.size}</div>
                          </div>
                          <Download className="h-4 w-4 text-gray-400" />
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-brand-navy mb-3">External Links</h4>
                    <div className="space-y-2">
                      {[
                        'React Official Documentation',
                        'MDN Web Docs - JavaScript',
                        'Create React App Guide'
                      ].map((link, index) => (
                        <a
                          key={index}
                          href="#"
                          className="block p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors text-sm text-brand-blue hover:text-brand-navy"
                        >
                          {link}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Next Lesson */}
          <Card className="p-4">
            <h4 className="font-semibold text-brand-navy mb-3">Up Next</h4>
            <div className="flex items-center space-x-3">
              <div className="w-16 h-12 bg-brand-light rounded-lg flex items-center justify-center">
                <Play className="h-6 w-6 text-brand-navy" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-gray-900">Props and Data Flow</div>
                <div className="text-sm text-gray-500">12 min</div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LessonViewer;
