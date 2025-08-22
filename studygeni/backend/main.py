from fastapi import FastAPI, UploadFile, File, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Dict, Any
import os
import PyPDF2
from io import BytesIO

# ============================================================================
# AGENT FUNCTIONS (Placeholder implementations)
# ============================================================================

def guide_agent(syllabus_text: str) -> Dict[str, Any]:
    """
    Study Guide Agent - Creates a weekly study plan from syllabus
    TODO: Replace with actual LLM integration
    """
    # Extract topic from syllabus text (simplified)
    topic = "the provided course material"
    if len(syllabus_text) > 50:
        # Try to extract a meaningful topic from the first sentence
        first_sentence = syllabus_text.split('.')[0][:100]
        topic = first_sentence if first_sentence else "the provided course material"
    
    sample_plan = {
        "course_overview": f"Study plan generated for: {topic}",
        "weekly_schedule": [
            {
                "week": 1,
                "topic": "Foundation Concepts",
                "tasks": [
                    "Read chapters 1-2",
                    "Complete practice exercises",
                    "Review key definitions"
                ],
                "estimated_hours": 8
            },
            {
                "week": 2,
                "topic": "Core Principles",
                "tasks": [
                    "Study chapters 3-4",
                    "Work on problem sets",
                    "Prepare for quiz"
                ],
                "estimated_hours": 10
            },
            {
                "week": 3,
                "topic": "Advanced Applications",
                "tasks": [
                    "Read chapters 5-6",
                    "Complete case studies",
                    "Review and synthesize"
                ],
                "estimated_hours": 12
            }
        ],
        "study_tips": [
            "Break study sessions into 45-minute blocks",
            "Use active recall techniques",
            "Form study groups for difficult concepts"
        ]
    }
    return sample_plan

def explainer_agent(question: str, context: str = "") -> Dict[str, Any]:
    """
    Explainer Agent - Provides detailed explanations for questions
    TODO: Replace with actual LLM integration
    """
    explanation = {
        "question": question,
        "explanation": f"This is a placeholder explanation for: '{question}'. "
                      f"The explanation would analyze the question, break it down into key concepts, "
                      f"and provide a comprehensive answer using the context: '{context[:100]}...' "
                      f"In a real implementation, this would use advanced language models to provide "
                      f"detailed, accurate explanations tailored to the student's level.",
        "key_concepts": [
            "Concept 1: Related to the main topic",
            "Concept 2: Supporting principle",
            "Concept 3: Practical application"
        ],
        "examples": [
            "Example 1: Real-world application",
            "Example 2: Step-by-step demonstration"
        ],
        "further_reading": [
            "Chapter 5 - Advanced Topics",
            "External resource: Related documentation"
        ]
    }
    return explanation

def quiz_agent(topic: str, difficulty: str = "medium") -> Dict[str, Any]:
    """
    Quiz Agent - Generates multiple choice questions
    TODO: Replace with actual LLM integration
    """
    # Difficulty mapping for sample questions
    difficulty_levels = {
        "easy": "basic concepts and definitions",
        "medium": "application and analysis",
        "hard": "synthesis and evaluation"
    }
    
    quiz_data = {
        "topic": topic,
        "difficulty": difficulty,
        "description": f"Sample quiz on {topic} - {difficulty_levels.get(difficulty, 'general')} level",
        "questions": [
            {
                "id": 1,
                "question": f"Which of the following best describes {topic}?",
                "options": [
                    f"A foundational concept in {topic}",
                    f"An advanced application of {topic}",
                    f"A methodology related to {topic}",
                    f"None of the above"
                ],
                "correct_answer": 0,
                "explanation": f"This option correctly identifies the fundamental nature of {topic}"
            },
            {
                "id": 2,
                "question": f"What is the primary benefit of understanding {topic}?",
                "options": [
                    "Improved problem-solving skills",
                    "Better theoretical knowledge",
                    "Enhanced practical applications",
                    "All of the above"
                ],
                "correct_answer": 3,
                "explanation": f"Understanding {topic} provides comprehensive benefits across multiple areas"
            },
            {
                "id": 3,
                "question": f"Which scenario would best demonstrate the application of {topic}?",
                "options": [
                    "Real-world problem solving",
                    "Academic research projects",
                    "Professional development",
                    "All scenarios are applicable"
                ],
                "correct_answer": 3,
                "explanation": f"{topic} has broad applications across various contexts and scenarios"
            }
        ],
        "total_questions": 3,
        "passing_score": 2
    }
    return quiz_data

def coach_agent(user_history: Dict[str, Any]) -> Dict[str, Any]:
    """
    Coach Agent - Provides motivational feedback and study recommendations
    TODO: Replace with actual LLM integration
    """
    # Extract some stats from user history (with defaults)
    sessions_completed = user_history.get("sessions_completed", 5)
    quizzes_taken = user_history.get("quizzes_taken", 3)
    avg_score = user_history.get("average_score", 75)
    study_streak = user_history.get("study_streak", 7)
    
    # Generate motivational feedback based on performance
    if avg_score >= 85:
        performance_feedback = "Excellent work! You're demonstrating strong mastery of the material."
        motivation_level = "high"
    elif avg_score >= 70:
        performance_feedback = "Good progress! You're on the right track with solid understanding."
        motivation_level = "medium"
    else:
        performance_feedback = "Keep pushing forward! Every study session brings you closer to success."
        motivation_level = "encouraging"
    
    coaching_response = {
        "performance_summary": {
            "sessions_completed": sessions_completed,
            "quizzes_taken": quizzes_taken,
            "average_score": avg_score,
            "study_streak": study_streak
        },
        "motivational_message": performance_feedback,
        "personalized_recommendations": [
            f"Based on your {study_streak}-day study streak, try to maintain consistent daily practice",
            f"With {sessions_completed} sessions completed, consider increasing session duration by 10-15 minutes",
            f"Your {avg_score}% average suggests focusing on areas where you scored below 80%"
        ],
        "next_goals": [
            "Complete 2 more practice quizzes this week",
            "Increase average score by 5 points",
            "Extend study streak to 14 days"
        ],
        "study_tips": [
            "Use the Pomodoro Technique for better focus",
            "Review mistakes from previous quizzes",
            "Connect new concepts to previously learned material"
        ],
        "encouragement": "Remember: progress, not perfection. You're building valuable knowledge with each study session! 🌟"
    }
    return coaching_response

# ============================================================================

# Create FastAPI app instance
app = FastAPI(title="StudyGeni API", description="AI-powered study assistant", version="1.0.0")

# Create uploads directory if it doesn't exist
UPLOAD_DIR = "./uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

# Add CORS middleware to allow frontend connections
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],  # React dev servers
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models for request/response
class QuestionRequest(BaseModel):
    question: str

class AnswerResponse(BaseModel):
    answer: str

class PDFUploadResponse(BaseModel):
    message: str
    content_preview: str

# Agent request/response models
class GuideRequest(BaseModel):
    syllabus_text: str

class ExplainerRequest(BaseModel):
    question: str
    context: str = ""

class QuizRequest(BaseModel):
    topic: str
    difficulty: str = "medium"

class CoachRequest(BaseModel):
    user_history: Dict[str, Any]

# Root endpoint
@app.get("/")
async def root():
    """Root endpoint to check if API is running"""
    return {"message": "StudyGeni API running"}

# Ask endpoint
@app.post("/ask", response_model=AnswerResponse)
async def ask_question(request: QuestionRequest):
    """
    Endpoint to process questions and return AI responses
    Currently returns a placeholder response
    """
    # Placeholder response - will be replaced with actual AI logic later
    placeholder_answer = f"AI response will go here for question: '{request.question}'"
    
    return AnswerResponse(answer=placeholder_answer)

@app.post("/upload_pdf", response_model=PDFUploadResponse)
async def upload_pdf(file: UploadFile = File(...)):
    """
    Endpoint to upload and process PDF files
    Extracts text content and returns a preview
    """
    # Validate file type
    if not file.filename.lower().endswith('.pdf'):
        raise HTTPException(status_code=400, detail="Only PDF files are allowed")
    
    try:
        # Read file content
        content = await file.read()
        
        # Save file to uploads directory
        file_path = os.path.join(UPLOAD_DIR, file.filename)
        with open(file_path, "wb") as f:
            f.write(content)
        
        # Extract text from PDF
        pdf_text = ""
        with open(file_path, "rb") as pdf_file:
            pdf_reader = PyPDF2.PdfReader(pdf_file)
            
            # Extract text from all pages
            for page_num in range(len(pdf_reader.pages)):
                page = pdf_reader.pages[page_num]
                pdf_text += page.extract_text() + "\n"
        
        # Get first 300 characters for preview
        content_preview = pdf_text[:300].strip()
        if len(pdf_text) > 300:
            content_preview += "..."
        
        return PDFUploadResponse(
            message="PDF uploaded successfully",
            content_preview=content_preview
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing PDF: {str(e)}")
    
    finally:
        # Reset file pointer for potential future use
        await file.seek(0)

# ============================================================================
# AGENT ENDPOINTS
# ============================================================================

@app.post("/guide")
async def create_study_guide(request: GuideRequest):
    """
    Study Guide Agent endpoint
    Creates a weekly study plan from syllabus text
    """
    try:
        result = guide_agent(request.syllabus_text)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error creating study guide: {str(e)}")

@app.post("/explain")
async def explain_concept(request: ExplainerRequest):
    """
    Explainer Agent endpoint
    Provides detailed explanations for questions with context
    """
    try:
        result = explainer_agent(request.question, request.context)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error generating explanation: {str(e)}")

@app.post("/quiz")
async def generate_quiz(request: QuizRequest):
    """
    Quiz Agent endpoint
    Generates multiple choice questions for a topic
    """
    # Validate difficulty level
    valid_difficulties = ["easy", "medium", "hard"]
    if request.difficulty not in valid_difficulties:
        raise HTTPException(
            status_code=400, 
            detail=f"Difficulty must be one of: {valid_difficulties}"
        )
    
    try:
        result = quiz_agent(request.topic, request.difficulty)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error generating quiz: {str(e)}")

@app.post("/coach")
async def get_coaching(request: CoachRequest):
    """
    Coach Agent endpoint
    Provides motivational feedback and study recommendations
    """
    try:
        result = coach_agent(request.user_history)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error generating coaching feedback: {str(e)}")

# ============================================================================

# Health check endpoint (bonus)
@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "service": "StudyGeni API"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
