# AI Interview Assistant

An intelligent interview preparation platform designed to help students prepare for technical interviews through resume-based skill detection, personalized question practice, and performance tracking.

## About the Project

AI Interview Assistant is a web-based application that helps students improve their technical interview preparation. Students can upload their resumes, identify relevant technical skills, and practice interview questions based on their knowledge and selected subjects.

The platform also provides an admin dashboard to manage interview questions and monitor the question database.

## Key Features

- **User Authentication:** Secure student and admin login and registration.
- **Resume-Based Practice:** Upload a resume and identify technical skills for personalized practice.
- **Manual Practice:** Select a subject and difficulty level manually.
- **Multiple Difficulty Levels:** Practice Easy, Medium, and Hard questions.
- **Question Management:** Admin can add, view, and manage interview questions.
- **Practice Tests:** Attempt questions and evaluate performance.
- **Test History:** View previous practice attempts and scores.
- **Performance Tracking:** Monitor test results and accuracy.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express.js
- REST APIs

### Database
- PostgreSQL

### Other Tools
- Git and GitHub
- Visual Studio Code
- Postman

## Project Structure

```text
AI-Interview-Assistant/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   ├── uploads/
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/snehah296-cmd/AI-Interview-Assistant.git
```

### 2. Open the Project

```bash
cd AI-Interview-Assistant
```

### 3. Setup Backend

```bash
cd backend
npm install
```

Configure your PostgreSQL database and environment variables before starting the backend.

Start the backend:

```bash
npm run dev
```

### 4. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

### 5. Open the Application

Open the local URL displayed by Vite in your browser.

## Project Objective

The main objective of this project is to provide students with an organized and personalized interview preparation platform. It helps students identify their technical skills, practice relevant questions, and evaluate their preparation progress.

## Future Enhancements

- AI-powered answer evaluation.
- Voice-based interview practice.
- Real-time interview simulation.
- Detailed performance analytics.
- Personalized learning recommendations.

## Developer

**Sneha**

B.Tech – Computer Science and Artificial Intelligence

GitHub: https://github.com/snehah296-cmd

---

## Application Screenshots

### 1. Homepage
![Homepage](screenshots/homepage.png)

### 2. Practice Dashboard
![Practice Dashboard](screenshots/practice-choice.png)

### 3. Resume Skill Detection
![Skill Detection](screenshots/skill-detection.png)

### 4. Practice Settings
![Practice Settings](screenshots/practice-settings.png)

### 5. Interview Practice
![Practice Questions](screenshots/practice-questions.png)

### 6. Test Results
![Test Result](screenshots/test-result.png)

### 7. AI Interview Analysis and test history
![AI Analysis](screenshots/ai-analysis-and-test-history.png)

### 8. Feedback
![AI Analysis](screenshots/feedback.png)
