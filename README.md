# AtomPath AI 🎓

**An Intelligent Learning Platform with AI-Powered Instructor Suggestions & Real-Time Risk Prediction**

---

## 📋 Problem Statement

Educational institutions struggle to:
- **Identify at-risk learners** in real-time before they fall behind
- **Provide targeted interventions** with minimal instructor effort
- **Predict learning outcomes** based on engagement patterns and performance metrics
- **Track learner progress** across multiple courses and cohorts
- **Automate knowledge gap detection** for struggling concepts

**AtomPath AI** solves these problems by combining AI-powered analytics, risk prediction, and instructor intelligence tools to create a responsive, data-driven learning environment.

---

## ✨ Features

### 🤖 AI-Powered Instructor Intelligence
- **Smart Suggestions**: AI generates contextual intervention recommendations for at-risk learners
- **Risk Prediction**: Machine learning models predict learner risk levels based on historical data
- **Concept Analysis**: Identifies struggling concepts automatically across the cohort
- **Action Types**: Supports multiple intervention types (Revision Resource, Mentor Check-in, Extra Assignment, Live Session, Progress Review)

### 📊 Real-Time Analytics Dashboard
- **Cohort Health Snapshot**: Active learners, completion rate, quiz averages, and risk distribution
- **At-Risk Learners Table**: Filterable, sortable learner rankings with detailed performance metrics
- **Intervention Tracking**: View and manage all instructor suggestions with priority levels
- **Learning Path Visualization**: Progress tracking and achievement milestones

### 👥 Role-Based Access Control
- **Instructor Dashboard**: Full access to cohort intelligence and suggestion management
- **Student Dashboard**: Personalized learning path, progress tracking, and AI study assistance
- **Admin Analytics**: System-wide metrics and cohort performance overview
- **Onboarding Flow**: Setup and configuration wizards for new users

### 🔄 Integrated AI Chat Assistant
- **Context-Aware Support**: AI assistant understands learner goals and course context
- **Study Assistance**: Real-time help with concepts and problem-solving
- **Progress Insights**: AI-powered suggestions for improving performance

### 💾 Data Persistence
- **Firestore Integration**: Real-time data storage and synchronization
- **Firebase Authentication**: Secure user access and management
- **Cloud Storage**: Course materials and progress snapshots

### 🎨 Responsive UI/UX
- **Motion-Based Design**: Smooth animations and transitions using Framer Motion
- **Mobile-Friendly**: Works seamlessly on desktop, tablet, and mobile devices
- **Dark/Light Themes**: Adaptive theming for different environments
- **Accessibility**: Built with WCAG guidelines in mind

---

## 🛠️ Tech Stack

### **Frontend**
- **Framework**: [Next.js 16](https://nextjs.org) with App Router & TypeScript
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com) + [CVA](https://cva.style/docs)
- **Animations**: [Framer Motion](https://www.framer.com/motion)
- **Forms**: [React Hook Form](https://react-hook-form.com) + [Zod](https://zod.dev)
- **UI Components**: Custom component library (Button, Modal, Input, Select, Badge, etc.)
- **Icons**: [Lucide React](https://lucide.dev)
- **Charts**: [Recharts](https://recharts.org)

### **Backend & AI**
- **API Routes**: Next.js API Routes (TypeScript)
- **AI Models**:
  - [Google Generative AI (Gemini)](https://ai.google.dev) for instructor insights & suggestions
  - [OpenAI](https://openai.com/api) for alternative AI processing
- **Notifications**: [Sonner](https://sonner.emilkowal.ski) (toast notifications)

### **Database & Storage**
- **Firestore**: Real-time NoSQL database
- **Firebase**: Authentication, hosting, and analytics
- **Firebase Admin SDK**: Backend admin operations

### **State Management & Data Fetching**
- **Zustand**: Lightweight state management (dashboard filters, UI state)
- **TanStack React Query**: Server state management and caching
- **React Hooks**: Local component state

### **Development Tools**
- **Package Manager**: npm
- **Build Tool**: Next.js built-in compiler
- **Linting**: ESLint with Next.js config
- **Formatting**: Prettier
- **TypeScript**: Full type safety and IDE support

### **Deployment**
- **Hosting**: [Vercel](https://vercel.com)
- **Environment**: Node.js runtime with serverless functions

---

## 🚀 Steps to Run the Project

### **Prerequisites**
- Node.js 18+ and npm installed
- A Google Firebase project with Firestore enabled
- Google Cloud API key for Gemini AI
- OpenAI API key (optional)

### **1. Clone the Repository**
```bash
git clone https://github.com/hazaifa-shehzad/Depal-Ai.git
cd atompath-ai
```

### **2. Install Dependencies**
```bash
npm install
```

### **3. Set Up Environment Variables**
Create a `.env.local` file in the project root with the following variables:

```env
# Gemini AI
GEMINI_API_KEY=your_gemini_api_key_here

# Firebase (Public - Next.js public prefix)
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id

# Firebase Admin (Private - for backend operations)
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=your_service_account_email
FIREBASE_PRIVATE_KEY=your_private_key

# App Config
NEXT_PUBLIC_APP_NAME=AtomPath AI
```

### **4. Run the Development Server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### **5. Build for Production**
```bash
npm run build
npm start
```

### **6. Seed Firestore (Optional)**
To populate sample data:
```bash
npm run seed:firestore
```

### **7. Deploy to Vercel**
```bash
# Ensure all environment variables are set in Vercel project settings
vercel deploy
```

---

## 📁 Project Structure

```
atompath-ai/
├── src/
│   ├── app/                          # Next.js App Router pages
│   │   ├── admin/                   # Admin dashboard
│   │   ├── instructor/              # Instructor intelligence
│   │   ├── student/                 # Student learning dashboard
│   │   ├── onboarding/              # Setup wizards
│   │   ├── api/                     # API routes
│   │   │   ├── ai/                 # AI endpoints
│   │   │   ├── courses/            # Course management
│   │   │   ├── learners/           # Learner data
│   │   │   └── risk-prediction/    # Risk scoring
│   │   ├── layout.tsx              # Root layout
│   │   └── page.tsx                # Home page
│   │
│   ├── components/                  # Reusable React components
│   │   ├── admin/                  # Admin-specific components
│   │   ├── instructor/             # Instructor UI components
│   │   ├── student/                # Student UI components
│   │   ├── assistant/              # AI chat components
│   │   ├── charts/                 # Chart components
│   │   ├── layout/                 # Layout components
│   │   ├── motion/                 # Animated components
│   │   ├── ui/                     # Base UI components
│   │   └── providers/              # Context & provider wrappers
│   │
│   ├── features/                    # Feature-specific logic
│   │   ├── analytics/              # Dashboard analytics
│   │   ├── instructor-intelligence/# Instructor suggestions & risk prediction
│   │   ├── learning-path/          # Student learning paths
│   │   └── risk-prediction/        # AI risk scoring models
│   │
│   ├── hooks/                       # Custom React hooks
│   │   ├── use-ai-assistant.ts
│   │   ├── use-dashboard-filters.ts
│   │   ├── use-instructor-insights.ts
│   │   ├── use-learning-path.ts
│   │   ├── use-merged-learners.ts
│   │   └── use-risk-prediction.ts
│   │
│   ├── lib/                         # Utility functions & config
│   │   ├── firebase.ts             # Firebase initialization
│   │   ├── query-client.ts         # React Query setup
│   │   ├── mock-data.ts            # Sample data
│   │   ├── utils.ts                # Helper utilities
│   │   ├── api/                    # API client functions
│   │   ├── constants/              # Configuration constants
│   │   └── validations/            # Input validation schemas
│   │
│   ├── store/                       # Zustand state stores
│   │   ├── dashboard-store.ts
│   │   ├── learner-store.ts
│   │   └── ui-store.ts
│   │
│   ├── types/                       # TypeScript type definitions
│   │   ├── ai.ts                   # AI-related types
│   │   ├── api.ts                  # API response types
│   │   ├── course.ts               # Course types
│   │   ├── dashboard.ts            # Dashboard types
│   │   ├── learner.ts              # Learner profile types
│   │   ├── lms.ts                  # Learning management types
│   │   ├── risk.ts                 # Risk prediction types
│   │   └── role.ts                 # User role types
│   │
│   ├── data/                        # Static data & fixtures
│   │   ├── atomcamp-courses.ts
│   │   ├── dashboard-metrics.ts
│   │   ├── demo-scenarios.ts
│   │   ├── instructor-insights.ts
│   │   ├── learners.ts
│   │   └── quiz-questions.ts
│   │
│   └── styles/                      # Global styles
│       └── theme.css
│
├── public/                          # Static assets
├── scripts/                         # Build & utility scripts
├── next.config.ts                   # Next.js configuration
├── tsconfig.json                    # TypeScript configuration
├── tailwind.config.ts               # Tailwind CSS configuration
├── postcss.config.mjs               # PostCSS configuration
├── eslint.config.mjs                # ESLint configuration
└── package.json                     # Dependencies & scripts
```

---

## 👥 Team Members

| Name | Role | GitHub |
|------|------|--------|
| Hazaifa Shehzad | Lead Developer | [@hazaifa-shehzad](https://github.com/hazaifa-shehzad) |

---

## 📞 Support & Contact

For questions, issues, or contributions:
- 🐛 **Bug Reports**: [GitHub Issues](https://github.com/hazaifa-shehzad/Depal-Ai/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/hazaifa-shehzad/Depal-Ai/discussions)
- 📧 **Email**: hazaifa@example.com

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 🙏 Acknowledgments

- [Google Generative AI](https://ai.google.dev) for Gemini API
- [Firebase/Firestore](https://firebase.google.com) for backend infrastructure
- [Next.js](https://nextjs.org) for the React framework
- [Tailwind CSS](https://tailwindcss.com) for styling utilities
- [Vercel](https://vercel.com) for hosting and deployment

---

**Last Updated**: May 2026  
**Status**: Active Development ✅
