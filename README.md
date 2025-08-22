# StudyGenie 🧞‍♂️

An AI-powered study companion that transforms your learning experience with personalized tutoring, interactive quizzes, and intelligent study planning.

## ✨ Features

### 🤖 AI Tutor Team
- **Study Guide Agent**: Helps plan and organize your study sessions
- **Explainer Agent**: Provides detailed explanations of complex concepts
- **Quiz Master Agent**: Creates practice questions and tests your knowledge
- **Learning Coach Agent**: Provides feedback and motivation for your progress

### 📚 Study Management
- Real-time chat interface with AI tutors
- Study timer with progress tracking
- Material upload and management
- Progress tracking and achievements
- Personalized study plans

### 💻 Modern Tech Stack
- **Frontend**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Framer Motion
- **Backend**: FastAPI (Python)
- **UI Components**: Custom component library

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- Python 3.8+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/StudyGenie.git
   cd StudyGenie
   ```

2. **Setup Frontend**
   ```bash
   cd nextjs-frontend
   npm install
   npm run dev
   ```
   The frontend will be available at `http://localhost:3001`

3. **Setup Backend**
   ```bash
   cd studygeni/backend
   pip install -r requirements.txt
   python main.py
   ```
   The backend API will be available at `http://localhost:8000`

## 📁 Project Structure

```
StudyGenie/
├── nextjs-frontend/          # Next.js frontend application
│   ├── src/
│   │   ├── app/             # Next.js app router pages
│   │   ├── components/      # Reusable UI components
│   │   └── lib/            # Utility functions and API
│   ├── public/             # Static assets
│   └── package.json
├── studygeni/              # Legacy frontend (Vite)
│   ├── frontend/          # Vite React application
│   └── backend/           # FastAPI backend
└── src/                   # Additional source files
```

## 🎯 Usage

1. **Start Studying**: Navigate to the `/study` page
2. **Choose Your Tutor**: Select from 4 specialized AI agents
3. **Upload Materials**: Add your study materials via the upload modal
4. **Start Learning**: Begin chatting with your chosen AI tutor
5. **Track Progress**: Monitor your study time and achievements

## 🛠️ Development

### Frontend Development
```bash
cd nextjs-frontend
npm run dev        # Start development server
npm run build      # Build for production
npm run lint       # Run ESLint
```

### Backend Development
```bash
cd studygeni/backend
python main.py     # Start FastAPI server
```

## 📝 API Endpoints

- `POST /generate-study-plan` - Generate personalized study plans
- `POST /generate-quiz` - Create practice quizzes
- `POST /get-explanation` - Get detailed explanations
- `POST /coaching-feedback` - Receive learning feedback
- `POST /upload-materials` - Upload study materials

## 🎨 UI Components

### Custom Components
- **AgentMessage**: AI tutor message display
- **StudyTimer**: Pomodoro-style study timer
- **UploadMaterialsModal**: File upload interface
- **LoadingSpinner**: Animated loading states
- **ErrorBoundary**: Graceful error handling

### Design System
- Modern glass morphism effects
- Responsive design for all devices
- Smooth animations and transitions
- Accessible color palette
- Custom Tailwind configuration

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with Next.js and React
- Styled with Tailwind CSS
- Animated with Framer Motion
- AI powered learning experience

## 📞 Support

If you have any questions or need help, please open an issue or contact the development team.

---

Made with ❤️ for better learning experiences
