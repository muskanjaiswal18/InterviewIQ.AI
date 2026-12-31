# InterviewIQ

An AI-powered mock interview platform built with the MERN stack. Practice HR and Technical interviews by voice or text, get every answer scored by AI, and download a detailed PDF report.

**Live Demo:** https://interviewiq-w31j.onrender.com

## Features

- **2 interview modes:** HR and Technical, based on your role and experience level
- **Resume-aware questions:** upload an optional PDF resume (5 MB limit), parsed with pdf.js, to get questions based on your own skills and projects
- **10 questions per session** at **3 difficulty levels** (4 easy, 3 medium, 3 hard), validated before the interview starts
- **Timed answers:** 90, 120 and 180 seconds per question depending on difficulty
- **Voice interviews:** questions are read aloud and answers can be spoken or typed (Web Speech API)
- **AI scoring from 0 to 10** on confidence, communication and correctness, with feedback for every answer (OpenRouter LLM API)
- **Final report** with a Recharts score chart and a downloadable PDF (jsPDF)
- **Interview history** to review past sessions and reports
- **Authentication:** Google sign-in, or email and password with email verification and password reset (Firebase)
- **Credit system** with Razorpay payments: 20 credits are used per interview (Razorpay runs in test mode)

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 19, Vite, Redux Toolkit, React Router, Tailwind CSS, Recharts, Axios, Motion, jsPDF |
| Backend | Node.js, Express 5, JWT, Firebase Admin SDK, cookie-parser, Multer, pdfjs-dist |
| Database | MongoDB with Mongoose (3 models: User, Interview, Payment) |
| AI | OpenRouter LLM API |
| Auth | JWT in httpOnly cookies, Firebase Authentication (Google and email/password) |
| Testing | Node.js test runner |
| Payments | Razorpay with HMAC-SHA256 signature verification |
| Deployment | Render |

## Credit Plans

| Plan | Price | Credits |
| --- | --- | --- |
| Free | Rs. 0 | 200 |
| Starter Pack | Rs. 100 | 300 |
| Pro Pack | Rs. 500 | 1800 |

## API Overview

12 REST endpoints across 4 modules. All endpoints marked "Yes" require a logged-in user (JWT cookie).

| Method | Endpoint | Purpose | Auth |
| --- | --- | --- | --- |
| POST | `/api/auth/google` | Log in with a verified Firebase ID token (Google or email) | No |
| GET | `/api/auth/logout` | Log out | No |
| GET | `/api/user/current-user` | Get the logged-in user | Yes |
| POST | `/api/user/add-trial-credits` | Add trial credits | Yes |
| POST | `/api/interview/resume` | Upload and analyze a PDF resume | Yes |
| POST | `/api/interview/generate-questions` | Generate 10 questions | Yes |
| POST | `/api/interview/submit-answer` | Submit and score an answer | Yes |
| POST | `/api/interview/finish` | Finish the interview and compute the final score | Yes |
| GET | `/api/interview/get-interview` | List the user's interviews | Yes |
| GET | `/api/interview/report/:id` | Get one interview report | Yes |
| POST | `/api/payment/order` | Create a Razorpay order | Yes |
| POST | `/api/payment/verify` | Verify the payment and add credits | Yes |

## Project Structure

```
InterviewIQ.AI/
├── client/                 # React frontend (Vite)
│   └── src/
│       ├── pages/          # Home, Auth, InterviewPage, InterviewHistory, Pricing, InterviewReport
│       ├── components/     # Navbar, Footer, Timer, Step1SetUp, Step2Interview, Step3Report, AuthModal
│       └── App.jsx
└── server/                 # Express backend
    ├── routes/             # auth, user, interview, payment
    ├── controllers/
    ├── models/             # User, Interview, Payment
    ├── middlewares/        # auth check, multer upload
    ├── services/           # OpenRouter and Razorpay
    ├── tests/              # payment, login and ownership tests
    └── index.js
```

## Getting Started

### Prerequisites

- Node.js 22 or later
- A MongoDB database (local or MongoDB Atlas)
- An [OpenRouter](https://openrouter.ai) API key
- A Razorpay account (test keys are enough)
- A Firebase project with Google and Email/Password sign-in enabled (to use your own, change the project ID in `client/src/utils/firebase.js` and `server/controllers/auth.controller.js`)

### 1. Clone the repository

```bash
git clone https://github.com/muskanjaiswal18/InterviewIQ.AI.git
cd InterviewIQ.AI
```

### 2. Set up the server

```bash
cd server
npm install
```

Create a `server/.env` file:

```env
PORT=8000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=a_long_random_string
OPENROUTER_API_KEY=your_openrouter_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

Start the server:

```bash
npm run dev
```

### 3. Set up the client

```bash
cd ../client
npm install
```

Create a `client/.env` file:

```env
VITE_FIREBASE_APIKEY=your_firebase_api_key
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

Start the client:

```bash
npm run dev
```

### 4. Point the app to your local server

The production URLs are set in the code, so change them for local development:

- In `client/src/App.jsx`, set `ServerUrl` to `http://localhost:8000`
- In `server/index.js`, set the CORS `origin` to `http://localhost:5173`

Never commit your `.env` files. They are listed in `.gitignore`.

## Running Tests

```bash
cd server
npm test
```

The tests cover server-side pricing, payment signature checks, token verification and interview ownership. They do not call a real database or payment service.

## Security

- Prices and credits are decided on the server
- Firebase ID tokens are verified on the server, and unverified emails are refused
- Only the owner can submit, finish or view an interview
- Sessions use JWT in httpOnly cookies

## How It Works

1. Choose a role, experience level and interview mode, and optionally upload your resume.
2. The server sends your details to the OpenRouter LLM and receives 10 questions at 3 difficulty levels.
3. Each question is read aloud with a countdown timer. Answer by voice or text.
4. Every answer is scored from 0 to 10 on confidence, communication and correctness, with written feedback.
5. At the end you get a score chart and a PDF report, and the session is saved to your history.

## Author

**Muskan Jaiswal**

- GitHub: [muskanjaiswal18](https://github.com/muskanjaiswal18)
- LinkedIn: [muskanjaiswal18](https://linkedin.com/in/muskanjaiswal18)