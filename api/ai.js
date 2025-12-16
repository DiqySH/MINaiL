import Groq from "groq-sdk";
import messages from "../scripts/messages.js";
import "dotenv/config";
import dotenv from "dotenv";

dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export default async function ai() {
  const completion = await groq.chat.completions.create({
    model: "openai/gpt-oss-120b",
    messages,
  });

  return completion.choices[0].message.content;
}
