# AI Resume & Cover Letter Builder

An elegant, modern, and high-performance React web application designed to help job seekers build professional resumes and cover letters in minutes, powered by artificial intelligence.

---

## 🌟 Key Features

*   **AI-Powered Generation**: Leverages Google Gemini AI to draft high-impact work achievements, project summaries, and professional skill listings customized to your target role.
*   **Real-Time Live Preview**: Instantly renders and updates your resume template layout side-by-side as you type.
*   **Multiple Premium Templates**: Switch between clean minimal layouts and modern bold designs with a single click.
*   **Custom PDF Export**: Download highly polished, printer-ready, and ATS-friendly PDF documents locally.
*   **Secure Authentication**: Fully integrated with Firebase Auth supporting Email/Password accounts and Google One-Tap Login.
*   **Modern Glassmorphism UI**: Beautifully designed responsive interface using dark slate styling, radial gradient meshes, and smooth Framer Motion transitions.

---

## 🛠️ Tech Stack

*   **Frontend**: React (v18), Vite, Tailwind CSS, Framer Motion
*   **Backend & Auth**: Firebase Client SDK
*   **AI Core**: Google Gemini API (`@google/generative-ai`)
*   **Rendering Utilities**: HTML2Canvas, JSPDF, React-to-Print

---

## 🚀 Getting Started

### Prerequisites

*   Node.js (v18 or higher)
*   npm (v9 or higher)

### Setup & Installation

1.  **Clone & Navigate to Project Root**:
    ```bash
    git clone <your-repository-url>
    cd <project-folder>
    ```

2.  **Install Dependencies**:
    ```bash
    npm install
    ```

3.  **Environment Configuration**:
    Create a `.env` file in the root directory and add your own credentials:
    ```env
    VITE_FIREBASE_API_KEY=your_firebase_api_key
    VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
    VITE_FIREBASE_PROJECT_ID=your_project_id
    VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
    VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
    VITE_FIREBASE_APP_ID=your_app_id
    VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id

    VITE_GEMINI_API_KEY=your_gemini_api_key
    ```

4.  **Run Locally in Development Mode**:
    ```bash
    npm run dev
    ```

5.  **Build for Production**:
    ```bash
    npm run build
    ```

---

## 🔒 License & Credits

Developed and designed entirely by me. All rights reserved.
