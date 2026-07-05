import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

app.get("/", (req, res) => {
  res.send("AI Study Assistant Backend Running 🚀");
});

app.get("/test", (req, res) => {
  res.json({ message: "Backend working ✅" });
});

app.post("/ask", async (req, res) => {
  try {
    const { prompt } = req.body;

    const completion = await client.chat.completions.create({
      model: "openrouter/free",
      messages: [
        {
          role: "system",
          content: "You are a helpful AI Study Assistant."
        },
        {
          role: "user",
          content: prompt
        }
      ]
    });

    res.json({
      answer: completion.choices[0].message.content
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      answer: error.message
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});