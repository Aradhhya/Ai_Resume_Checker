# AI Resume Checker

An AI-powered Full-Stack Resume Checker built using the **MERN Stack** (MongoDB, Express.js, React.js, Node.js). The application analyzes uploaded PDF resumes, evaluates their ATS (Applicant Tracking System) compatibility, provides detailed AI-generated feedback, rewrites weak resume content, and tracks every improvement with version history.

## ✨ Features

- 📄 Upload resumes in PDF format
- 🤖 AI-powered resume analysis using Google Gemini AI
- 📊 ATS readiness score with detailed breakdown
- ✅ Highlights resume strengths and achievements
- ⚠️ Detects weaknesses and missing keywords
- ✍️ AI-generated improvements for weak bullet points
- 📚 Resume version history tracking
- 🔍 Side-by-side comparison between resume versions
- 🎨 Modern responsive UI built with Tailwind CSS and shadcn/ui
- ⚡ Fast and seamless user experience


## 🛠 Tech Stack

### Frontend
- React.js
- Tailwind CSS
- shadcn/ui
- Axios
- React Router

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### AI Integration
- Google Gemini AI API


## 📂 Project Structure

AI-Resume-Checker/
│
├── client/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── hooks/
│   └── assets/
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── utils/
│
└── README.md


## ⚙️ How It Works

1. Upload your resume in PDF format.
2. The backend extracts resume content.
3. Google Gemini AI analyzes the resume.
4. The application generates:
   - ATS Readiness Score
   - Resume Strengths
   - Improvement Suggestions
   - Missing Keywords
   - AI-Rewritten Bullet Points
5. Users can save multiple resume versions.
6. Compare different versions with a side-by-side diff to     track improvements.


## 🎯 Key Highlights

- AI-powered ATS evaluation
- Intelligent resume enhancement
- Secure resume storage and management
- Resume version control
- Responsive and modern user interface
- Component-based architecture
- RESTful API integration
- Real-time AI feedback

## 🔮 Future Enhancements

- Multi-language resume analysis
- Cover letter generation
- Resume templates
- Interview question recommendations
- Job description matching
- Resume keyword optimization
- Download optimized resume as PDF
- User analytics dashboard

## 📄 License

This project is developed for educational and portfolio purposes.