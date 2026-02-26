import React, { useState, useEffect } from "react";
import axios from "axios";
import { Line } from "react-chartjs-2";
import "chart.js/auto";
import "./App.css";

function App() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [bmiStatus, setBmiStatus] = useState("");
  const [bmiData, setBmiData] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  // AI chat states
  const [showChat, setShowChat] = useState(false);
  const [messages, setMessages] = useState([]);
  const [userInput, setUserInput] = useState("");

  // BMI Status Logic
  const getBmiStatus = (bmi) => {
    if (bmi < 18.5) return "Underweight";
    if (bmi >= 18.5 && bmi <= 24.9) return "Normal Weight";
    if (bmi >= 25 && bmi <= 29.9) return "Overweight";
    return "Obese";
  };

  // Suggestions Logic
  const generateAISuggestion = () => {
    if (!bmi || !bmiStatus) return "Please calculate your BMI first.";

    switch (bmiStatus) {
      case "Underweight":
        return `
You are underweight.

🍽 Diet:
• Increase calorie intake
• Nuts, avocados, eggs, peanut butter
• Add lean meats & dairy

🏋️ Workouts:
• Squats, lunges, light weights
• Focus on muscle gain

✨ Tip:
Eat 5–6 small meals a day and increase protein.`;

      case "Normal Weight":
        return `
Great! You are in the healthy range.

🍽 Diet:
• Balanced meals (veggies, protein, whole grains)
• Adequate hydration

🏋️ Workouts:
• 20–30 min cardio
• Mix with strength training

✨ Tip:
Keep consistent to maintain your health.`;

      case "Overweight":
        return `
You are slightly above ideal weight.

🍽 Diet:
• Reduce fried & sugary foods
• Increase fiber and vegetables

🏋️ Workouts:
• Brisk walking, jogging, cycling
• Light strength training

✨ Tip:
Aim for 30 minutes of daily activity.`;

      case "Obese":
        return `
You fall into the obese range.

🍽 Diet:
• Reduce calorie intake
• Focus on vegetables, fruits, lean protein

🏋️ Workouts:
• Start slowly: walking, cycling, low-impact exercises

✨ Tip:
Gradually increase workout intensity — avoid heavy lifting at first.`;

      default:
        return "Please calculate your BMI first.";
    }
  };

  // Chat Send Message
  const handleSend = () => {
    if (!userInput.trim()) return;

    // Add user message
    setMessages((prev) => [...prev, { sender: "user", text: userInput }]);

    // Add AI reply
    const reply = generateAISuggestion();
    setMessages((prev) => [...prev, { sender: "ai", text: reply }]);

    setUserInput("");
  };

  // Fetch BMI history
  const fetchData = async () => {
    const res = await axios.get("http://localhost:5001/api/bmi");
    setBmiData(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Submit BMI Calculation
  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await axios.post("http://localhost:5001/api/bmi", {
      height,
      weight,
    });

    setBmi(res.data.bmi);
    setBmiStatus(getBmiStatus(res.data.bmi));
    fetchData();
  };

  // Chart Design
  const chartData = {
    labels: bmiData.map((e) => new Date(e.date).toLocaleDateString()),
    datasets: [
      {
        label: "BMI History",
        data: bmiData.map((e) => e.bmi),
        borderColor: "#3A7BFF",
        backgroundColor: "rgba(58, 123, 255, 0.2)",
        pointBackgroundColor: "#FF5C8D",
        pointBorderColor: "#fff",
        pointRadius: 5,
        pointHoverRadius: 7,
        borderWidth: 3,
        tension: 0.4,
        fill: true,
      },
    ],
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <div className="card-container">

        <h1>BMI Calculator</h1>

        <button className="toggle" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "🌞 Light Mode" : "🌙 Dark Mode"}
        </button>

        <form onSubmit={handleSubmit}>
          <input
            type="number"
            placeholder="Height (cm)"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Weight (kg)"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            required
          />

          <button type="submit">Calculate BMI</button>
        </form>

        {/* BMI Result + Status */}
        {bmi && (
          <div className="result-box">
            <h2>Your BMI: {bmi}</h2>
            <h3>Status: {bmiStatus}</h3>
          </div>
        )}

        <div className="chart-container">
          <Line data={chartData} />
        </div>

      </div>

      {/* AI Assist Floating Icon */}
      <div className="ai-icon" onClick={() => setShowChat(!showChat)}>
        🤖
      </div>

      {/* Chat Window */}
      {showChat && (
        <div className="chat-window">
          <h3>AI Fitness Assistant</h3>

          <div className="chat-messages">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={msg.sender === "user" ? "msg user" : "msg ai"}
              >
                {msg.text}
              </div>
            ))}
          </div>

          <div className="chat-input">
            <input
              type="text"
              placeholder="Ask something..."
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
            />
            <button onClick={handleSend}>Send</button>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
