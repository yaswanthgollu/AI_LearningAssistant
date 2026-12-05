import { apiClient } from "./authApi";

export async function askTutorApi({
  question,
  topic = "General Study",
  level = "intermediate",
  contextText = "",
  materialId = null,
  sessionId = null,
}) {
  const { data } = await apiClient.post("/chat/ask", {
    question,
    topic,
    level,
    contextText,
    materialId,
    sessionId,
  });
  return data; // { reply: "...", sessionId: "...", messages: [...] }
}

export async function fetchChatSessionApi(materialId = null) {
  const params = materialId ? { materialId } : {};
  const { data } = await apiClient.get("/chat/session", { params });
  return data; // { sessionId: "...", messages: [...] }
}
