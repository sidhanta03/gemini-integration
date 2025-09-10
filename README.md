# 🌟 Gemini API Integration with React Components

This project integrates the **Google Gemini 2.0 Flash API** with a minimal React frontend and a secure Node.js + Express backend.  
It features two reusable React components — **BlurText** and **MagnetLines** — to create an interactive, clean UI.

---

## ✨ Features

- **Gemini API Integration**  
  Send queries to the Gemini 2.0 Flash API and display responses in a scrollable box.

- **BlurText Component**  
  Displays text with a configurable blur effect that sharpens on hover or via props.

- **MagnetLines Component**  
  Renders animated lines that follow the cursor with a magnetic effect, customizable for count and color.

- **Clean UI**  
  Minimal design with a loading state, error handling, and responsive layout.

---

## 🔧 Prerequisites

- **Node.js**: Version 16+ (recommended: 18.x)
- **npm**: Version 8+ (comes with Node.js)
- **Git**
- A valid **Gemini API key** from [Google AI Studio](https://ai.google.dev/)

---

## 🚀 Installation

### 1. Clone the Repository
```bash
git clone <repository-url>
cd gemini-integration


Backend Setup
cd gemini-backend
npm install


Create a .env file in the backend root:

touch .env


Add your Gemini API key:

GEMINI_API_KEY=your-api-key-here


Start the backend server:

node server.js


➡️ Runs on http://localhost:5000

3. Frontend Setup
cd gemini-frontend
npm install


Ensure the vite.config.js proxy points to the backend (http://localhost:5000).

Start the development server:

npm run dev


➡️ Runs on http://localhost:5173

🖥️ Usage

Open http://localhost:5173
 in your browser.

Hover over the "Ask Gemini AI" text → see blur effect.

Move your cursor over the canvas → see magnetic lines follow.

Enter a query in the input box → click "Ask Gemini" → view response in the scrollable box.

Test error handling with an empty query or invalid API key.

📂 Project Structure
gemini-integration/
├── gemini-backend/
│   ├── server.js        # Express server with Gemini API endpoint
│   ├── .env             # Environment variables (API key)
│   └── package.json
├── gemini-frontend/
│   ├── src/
│   │   ├── App.jsx        # Main app with Gemini integration and components
│   │   ├── App.css        # Styles for main app
│   │   ├── BlurText.jsx   # Blur text component
│   │   ├── BlurText.css   # Styles for BlurText
│   │   ├── MagnetLines.jsx # Magnetic lines component
│   │   ├── MagnetLines.css # Styles for MagnetLines
│   │   └── index.jsx      # React entry point
│   ├── vite.config.js   # Vite config with proxy
│   └── package.json
└── README.md

⚙️ Configuration
Backend

Update .env with your Gemini API key.

Modify server.js for additional Gemini API settings (e.g., safety filters).

Frontend

BlurText: Adjust props (text, blurAmount, transitionDuration, isBlurred).

MagnetLines: Adjust props (lineCount, lineColor, attractionStrength, canvasWidth, canvasHeight).

Update vite.config.js proxy for production deployment.

📚 Explore More

Gemini API Docs

Vite Docs

React Docs

Express Docs

🛠️ Troubleshooting

Backend errors: Check server.js logs, verify GEMINI_API_KEY in .env.

Frontend errors: Ensure backend runs on port 5000; check browser console for CORS/fetch issues.

Canvas issues: Adjust canvasWidth / canvasHeight in MagnetLines props.

.
Set GEMINI_API_KEY in environment variables.

Frontend:

npm run build




