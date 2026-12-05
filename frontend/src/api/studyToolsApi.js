import { apiClient } from "./authApi";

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
