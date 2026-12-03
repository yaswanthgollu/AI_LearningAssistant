import axios from "axios";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
});

export async function fetchFlashcardsApi({
  topic,
  level,
  contextText,
  count = 5,
}) {
  const { data } = await apiClient.post("/study-tools/flashcards", {
    topic,
    level,
    contextText,
    count,
  });
  return data.flashcards || []; // res = { flashcards: [...] }
}


export async function fetchQuizApi({ topic, level, contextText, count = 5 }) {
    const { data } = await apiClient.post("/study-tools/quiz", {
        topic,
        level,
        contextText,
        count,
    });
    return data.quiz || []; // res = { quiz: [...] }
}