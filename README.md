# Frontend AgentAI - AI-Powered Learning Platform

A modern, responsive frontend application for an AI-powered learning platform built with React, TypeScript, and Tailwind CSS.

## 🚀 Features

### **Core Features**
- **Student Dashboard** - Personalized learning progress tracking
- **Course Management** - Browse, enroll, and track course progress
- **Interactive Quizzes** - Comprehensive quiz system with timer and scoring
- **AI Tutor** - 24/7 AI-powered learning assistant
- **Lesson Viewer** - Advanced video player with notes and resources
- **Course Details** - Detailed course information with curriculum and reviews

### **Design & UX**
- **Custom Brand Colors** - Professional blue color scheme (#001f42, #00345d, #79a1c0, #d0dee8)
- **Dark/Light Mode** - Complete theme switching support
- **Responsive Design** - Mobile-first approach with Tailwind CSS
- **Smooth Animations** - Framer Motion for enhanced user experience
- **Modern UI Components** - Clean, professional interface design

### **Technical Features**
- **TypeScript** - Full type safety and better developer experience
- **React Router** - Client-side routing with protected routes
- **Context API** - State management for user authentication and app state
- **React Query** - Efficient data fetching and caching
- **Hot Module Replacement** - Fast development with Vite

## 🛠️ Technology Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom theme
- **Animations**: Framer Motion
- **Routing**: React Router v6
- **State Management**: React Context API + useReducer
- **Data Fetching**: React Query
- **Icons**: Lucide React
- **Development**: ESLint, TypeScript

## 📁 Project Structure

```
src/
├── components/
│   ├── ai/
│   │   └── AIChatbox.tsx        # AI chat interface
│   ├── common/
│   │   ├── Card.tsx             # Reusable card component
│   │   ├── DarkModeToggle.tsx   # Theme switcher
│   │   ├── Form.tsx             # Form components
│   │   ├── Navbar.tsx           # Navigation header
│   │   └── Sidebar.tsx          # Side navigation
│   └── dashboard/
│       ├── MentorStats.tsx      # Mentor dashboard stats
│       └── StudentStats.tsx     # Student dashboard stats
├── context/
│   └── AppContext.tsx           # Global app state
├── hooks/
│   └── useApi.ts                # Custom API hooks
├── layouts/
│   └── MainLayout.tsx           # Main application layout
├── pages/
│   ├── AITutorPage.tsx          # AI tutor interface
│   ├── CourseDetail.tsx         # Individual course page
│   ├── CourseList.tsx           # Course catalog
│   ├── DashboardMentor.tsx      # Mentor dashboard
│   ├── DashboardStudent.tsx     # Student dashboard
│   ├── LessonViewer.tsx         # Video lesson player
│   ├── Login.tsx                # Authentication
│   ├── QuizPage.tsx             # Individual quiz interface
│   ├── QuizzesPage.tsx          # Quiz catalog
│   └── Signup.tsx               # User registration
├── utils/
│   └── index.ts                 # Utility functions
├── App.tsx                      # Root component with routing
├── main.tsx                     # Application entry point
└── index.css                    # Global styles and Tailwind
```

## 🎨 Custom Theme

The application uses a custom blue color palette:

- **brand-deep**: #001f42 (Deep navy blue)
- **brand-navy**: #00345d (Medium navy blue)
- **brand-blue**: #79a1c0 (Light blue)
- **brand-light**: #d0dee8 (Very light blue)

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/AmazzarK/frontend_agentAI.git
   cd frontend_agentAI
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📱 Pages Overview

### **Dashboard**
- Student and mentor-specific dashboards
- Progress tracking and statistics
- Quick access to courses and achievements

### **Courses**
- Course catalog with search and filtering
- Detailed course pages with curriculum
- Lesson viewer with video player and resources

### **Quizzes**
- Interactive quiz catalog
- Timed quizzes with immediate feedback
- Progress tracking and scoring

### **AI Tutor**
- Real-time chat interface
- Smart suggestions and quick actions
- 24/7 learning assistance

## 🎯 Key Features Implemented

### **Authentication & Routing**
- Protected routes for authenticated users
- Public routes with redirect logic
- Role-based navigation (student/mentor)

### **Responsive Design**
- Mobile-first approach
- Tablet and desktop optimizations
- Consistent spacing and typography

### **Performance Optimizations**
- Lazy loading of components
- Efficient state management
- Optimized bundle size

### **Developer Experience**
- TypeScript for type safety
- ESLint for code quality
- Hot module replacement for fast development
- VS Code settings for optimal development

## 🔧 Configuration

The project includes optimized VS Code settings for:
- Tailwind CSS IntelliSense
- TypeScript support
- Auto-completion and suggestions
- Linting and formatting

## 🚀 Deployment

The application is ready for deployment on platforms like:
- Vercel
- Netlify
- AWS S3 + CloudFront
- Any static hosting service

Build for production:
```bash
npm run build
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙋‍♂️ Support

For any questions or issues, please open an issue on GitHub or contact the development team.

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**
