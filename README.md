# Feedback Form Application

A full-stack feedback form application built with React and Node.js/Express.

## Tech Stack

- **Frontend:** React (with basic hooks), HTML/CSS
- **Backend:** Node.js (Express)
- **Database:** In-memory storage

## Project Structure

```
Asgnmt-2/
├── backend/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── FeedbackForm.js
│   │   │   ├── FeedbackForm.css
│   │   │   ├── FeedbackList.js
│   │   │   └── FeedbackList.css
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

The backend server will run on `http://localhost:3001`

For development with auto-reload:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000` and automatically open in your browser.

## API Endpoints

### POST /feedback
Submit a new feedback.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "This is my feedback message"
}
```

**Response:**
```json
{
  "success": true,
  "feedback": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "message": "This is my feedback message",
    "timestamp": "2025-12-11T22:54:00.000Z"
  }
}
```

### GET /feedback
Retrieve all feedbacks.

**Response:**
```json
[
  {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "message": "This is my feedback message",
    "timestamp": "2025-12-11T22:54:00.000Z"
  }
]
```

## Approach

### Backend Implementation
- Used Express.js to create RESTful API endpoints
- Implemented CORS middleware to allow frontend-backend communication
- Used in-memory array storage for simplicity (can be easily replaced with SQLite or other databases)
- Added basic validation for required fields
- Each feedback is assigned a unique ID and timestamp

### Frontend Implementation
- Created a React application using functional components and hooks
- Used `useState` for form state management and feedback list
- Used `useEffect` to fetch feedbacks on component mount
- Implemented form validation on both client and server side
- Created separate components for form submission and feedback display
- Responsive design with CSS for better user experience
- Real-time feedback list updates after submission

### Key Features
- Form validation (client and server side)
- Success/error message display
- Responsive layout
- Clean and modern UI
- Real-time feedback list updates

## Concepts Demonstrated

- **Forms:** React form handling with controlled components
- **POST/GET flow:** Complete HTTP request/response cycle
- **State Management:** Using React hooks (useState, useEffect)
- **API Integration:** Fetch API for backend communication
- **Error Handling:** Client and server-side error handling

## Notes

- The backend uses in-memory storage, so data will be lost when the server restarts
- For production use, consider implementing SQLite or another persistent database
- The frontend proxy is configured to forward API requests to the backend

