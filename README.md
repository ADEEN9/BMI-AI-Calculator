# BMI AI Calculator

A full-stack web application that calculates Body Mass Index (BMI) and provides personalized, AI-driven health insights using OpenAI.

## Features

- **BMI Calculation:** Accurately computes BMI based on user input (height and weight).
- **AI Health Insights:** Leverages OpenAI to generate custom recommendations and health advice tailored to the user's metrics.
- **Data Visualization:** Interactive charts using Chart.js to visualize BMI categories and progress.
- **Responsive UI:** Clean and modern frontend built with React and Vite.
- **Database Storage:** Saves user data securely using MongoDB.

## Tech Stack

**Frontend:**
- [React](https://reactjs.org/) (UI Library)
- [Vite](https://vitejs.dev/) (Build Tool)
- [Chart.js](https://www.chartjs.org/) & [react-chartjs-2](https://react-chartjs-2.js.org/) (Data Visualization)
- [Axios](https://axios-http.com/) (HTTP Client)

**Backend:**
- [Node.js](https://nodejs.org/) & [Express](https://expressjs.com/) (Server & API)
- [MongoDB](https://www.mongodb.com/) & [Mongoose](https://mongoosejs.com/) (Database)
- [OpenAI API](https://openai.com/api/) (AI Integration)
- [dotenv](https://www.npmjs.com/package/dotenv) (Environment Variables)
- [CORS](https://www.npmjs.com/package/cors) (Cross-Origin Resource Sharing)

## Prerequisites

- Node.js (v16+ recommended)
- MongoDB Database (Local or MongoDB Atlas)
- OpenAI API Key

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/ADEEN9/BMI-AI-Calculator.git
cd BMI-Cal
```

### 2. Backend Setup

Navigate to the backend directory:
```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory with the following variables:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
OPENAI_API_KEY=your_openai_api_key
```

Start the backend development server:
```bash
npm run dev
```

### 3. Frontend Setup

Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
npm install
```

Start the frontend development server:
```bash
npm run dev
```

## Running the App

Once both servers are running, open your browser and navigate to the URL provided by Vite (usually `http://localhost:5173`).

## License

This project is open-source and available under the [MIT License](LICENSE).
