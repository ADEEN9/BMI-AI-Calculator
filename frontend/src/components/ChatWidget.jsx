app.post("/api/chat", (req, res) => {
    const { message, height, weight } = req.body;

    // 1️⃣ If the user says hi/hello/thanks → reply normally
    const text = message?.toLowerCase() || "";
    if (text.includes("hi") || text.includes("hello")) {
        return res.json({ reply: "Hi! I'm your BMI Assistant 😊" });
    }

    if (text.includes("thanks") || text.includes("thank you")) {
        return res.json({ reply: "You’re welcome Ameen! 😊" });
    }

    if (text.includes("bye")) {
        return res.json({ reply: "Bye! Have a healthy day 😇" });
    }

    // 2️⃣ If height & weight provided → calculate BMI
    if (height && weight) {
        const hMeters = height / 100;
        const bmi = (weight / (hMeters * hMeters)).toFixed(2);

        let status = "";
        if (bmi < 18.5) status = "Underweight";
        else if (bmi < 24.9) status = "Normal weight";
        else if (bmi < 29.9) status = "Overweight";
        else status = "Obese";

        return res.json({
            reply: `Your BMI is ${bmi} and you are categorized as ${status}.`
        });
    }

    // 3️⃣ If message is something else → general fallback
    return res.json({
        reply: "Tell me your height and weight, or ask anything! 😊"
    });
});
