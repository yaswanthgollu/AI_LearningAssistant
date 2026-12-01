import axios from "axios";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export async function askTutorApi({ question, topic, level, contextText }) {
  const response = await apiClient.post("/chat/ask", {
    question,
    topic,
    level,
    contextText,
  });
  return response.data; // { reply: "..." }
}
