import { useState, useEffect } from "react";
import {
  FileText,
  Send,
  BrainCircuit,
  CheckCircle2,
  Loader2,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
} from "lucide-react";
import MessageBubble from "../components/chat/MessageBubble";
import { askTutorApi, fetchChatSessionApi } from "../api/chatApi";
import { fetchFlashcardsApi, fetchQuizApi } from "../api/studyToolsApi";

const initialMessages = [
  {
    role: "assistant",
    content: `Welcome! Ask me anything about your uploaded notes, or switch the mode above (**ELI5**, **Standard**, **Deep Dive**) to adjust how I explain concepts.

For example, in distributed systems, replication lag can be modeled as:
$$\\text{Lag}(t) = R_{\\text{write}}(t) - R_{\\text{replicate}}(t)$$

And here is a quick helper snippet for consistent hashing ring lookup:
\`\`\`javascript
function getNode(hash, ringKeys) {
  for (const key of ringKeys) {
    if (hash <= key) return key;
  }
  return ringKeys[0];
}
\`\`\``,
  },
];

export default function WorkspacePage({ level, material }) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState(initialMessages);
  const [sessionId, setSessionId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Flashcards state
  const [cards, setCards] = useState([]);
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [loadingCards, setLoadingCards] = useState(false);
  const [flashcardError, setFlashcardError] = useState("");

  // Quiz state
  const [questions, setQuestions] = useState([]);
  const [qIndex, setQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [loadingQuiz, setLoadingQuiz] = useState(false);

  const studyPayload = {
    topic: material?.title || "General Study",
    level,
    contextText: material?.content || "",
    count: 5,
  };

  const rawId = material?._id || material?.id || null;
  const materialId =
    typeof rawId === "string" && /^[0-9a-fA-F]{24}$/.test(rawId) ? rawId : null;

  // Fetch or create a chat session when the material changes
  useEffect(() => {
    let isActive = true;

    async function loadSession() {
      try {
        const data = await fetchChatSessionApi(materialId);
        if (!isActive) return;

        setSessionId(data.sessionId || null);
        setMessages(data.messages.length > 0 ? data.messages : initialMessages);
      } catch (error) {
        console.error("Error fetching chat session:", error);
      }
    }

    loadSession();

    return () => {
      isActive = false;
    };
  }, [materialId]);

  const handleSend = async (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    const userMsg = { role: "user", content: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await askTutorApi({
        question: trimmed,
        topic: studyPayload.topic,
        level,
        contextText: studyPayload.contextText,
        materialId,
        sessionId,
      });

      if (response.sessionId) {
        setSessionId(response.sessionId);
      }

      setMessages(
        response.messages && response.messages.length > 0
          ? response.messages
          : [
              ...messages,
              { role: "user", content: trimmed },
              { role: "assistant", content: response.reply },
            ],
      );
    } catch (err) {
      const errorMsg =
        err.response?.data?.error ||
        "Could not reach the backend server. Check that Express is running on port 5000 and GEMINI_API_KEY is valid.";
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: `**Error:** ${errorMsg}` },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateFlashcards = async () => {
    setLoadingCards(true);
    setFlashcardError("");
    setIsFlipped(false);
    setCardIndex(0);
    try {
      const generated = await fetchFlashcardsApi(studyPayload);
      setCards(generated);
    } catch (err) {
      console.error("Flashcard generation failed:", err);
      setFlashcardError(
        err.response?.data?.error || "Could not generate flashcards.",
      );
    } finally {
      setLoadingCards(false);
    }
  };

  const handleGenerateQuiz = async () => {
    setLoadingQuiz(true);
    setQIndex(0);
    setSelectedOption(null);
    setScore(0);
    setQuizCompleted(false);
    try {
      const generated = await fetchQuizApi(studyPayload);
      setQuestions(generated);
    } catch (err) {
      console.error("Quiz generation failed:", err);
    } finally {
      setLoadingQuiz(false);
    }
  };

  const handleSelectAnswer = (idx) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    if (idx === questions[qIndex]?.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (qIndex + 1 < questions.length) {
      setQIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setQuizCompleted(true);
    }
  };

  const activeCard = cards[cardIndex];
  const activeQuestion = questions[qIndex];

  return (
    <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden bg-slate-50">
      {/* Left Pane: Study Document Viewer (4 cols) */}
      <section className="hidden lg:flex lg:col-span-4 flex-col border-r border-slate-200 bg-white overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between text-sm font-medium text-slate-700">
          <div className="flex items-center gap-2 truncate">
            <FileText className="w-4 h-4 text-rose-500 shrink-0" />
            <span className="truncate">
              {material?.fileName || "Study_Notes.txt"}
            </span>
          </div>
          {material?.charCount && (
            <span className="text-[11px] text-slate-400 shrink-0">
              {material.charCount.toLocaleString()} chars
            </span>
          )}
        </div>
        <div className="p-5 overflow-y-auto text-sm text-slate-600 whitespace-pre-wrap leading-relaxed">
          {material?.content}
        </div>
      </section>

      {/* Center Pane: AI Tutor Chat (5 cols) */}
      <section className="col-span-1 lg:col-span-5 flex flex-col border-r border-slate-200 overflow-hidden">
        <div className="flex-1 p-5 overflow-y-auto space-y-4">
          {messages.map((msg, idx) => (
            <MessageBubble key={idx} role={msg.role} content={msg.content} />
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="flex items-center gap-2 rounded-2xl px-4 py-3 text-sm bg-white border border-slate-200 text-slate-500">
                <Loader2 className="w-4 h-4 animate-spin text-indigo-600" />
                <span>Thinking...</span>
              </div>
            </div>
          )}
        </div>

        {/* Chat Input */}
        <form
          onSubmit={handleSend}
          className="p-4 bg-white border-t border-slate-200 flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
            placeholder="Ask a question about this document..."
            className="flex-1 text-sm bg-slate-100 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="p-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white rounded-xl transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </section>

      {/* Right Pane: Active Study Tools (3 cols) */}
      <aside className="hidden lg:flex lg:col-span-3 flex-col bg-white p-5 overflow-y-auto space-y-5">
        <h2 className="text-sm font-semibold text-slate-800">Study Tools</h2>

        {/* Flashcard Widget */}
        <div className="p-4 rounded-xl border border-slate-200 bg-indigo-50/50 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-indigo-700 flex items-center gap-1.5">
              <BrainCircuit className="w-4 h-4" /> Flashcards Deck
            </span>
            <span className="text-xs text-slate-500">
              {cards.length > 0 ? `${cardIndex + 1}/${cards.length}` : "0/0"}
            </span>
            {cards.length > 0 && (
              <button
                onClick={handleGenerateFlashcards}
                disabled={loadingCards}
                title="Regenerate flashcards"
                className="p-1 text-indigo-600 hover:bg-indigo-100 rounded cursor-pointer"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${loadingCards ? "animate-spin" : ""}`}
                />
              </button>
            )}
          </div>
          {cards.length === 0 ? (
            <>
              <p className="text-xs text-slate-600">
                Generate key concept cards from your active study material.
              </p>
              {flashcardError && (
                <p role="alert" className="text-xs text-rose-600">
                  {flashcardError}
                </p>
              )}
              <button
                onClick={handleGenerateFlashcards}
                disabled={loadingCards}
                className="w-full py-1.5 text-xs font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 disabled:opacity-60 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {loadingCards && (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                )}
                {loadingCards ? "Generating..." : "Generate Flashcards"}
              </button>
            </>
          ) : (
            <div className="space-y-2.5">
              <div
                onClick={() => setIsFlipped((prev) => !prev)}
                className="min-h-[105px] p-3 rounded-lg bg-white border border-indigo-200 flex flex-col justify-between cursor-pointer hover:border-indigo-400 transition-colors"
              >
                <span className="text-[10px] font-semibold uppercase tracking-wider text-indigo-500">
                  {isFlipped ? "Answer" : "Prompt — click to flip"}
                </span>
                <p className="text-xs text-slate-800 font-medium my-1.5 leading-relaxed">
                  {isFlipped ? activeCard.back : activeCard.front}
                </p>
                <span className="text-[10px] text-slate-400 flex items-center gap-1 self-end">
                  <RotateCw className="w-3 h-3" /> Flip
                </span>
              </div>

              <div className="flex items-center justify-between">
                <button
                  onClick={() => {
                    setIsFlipped(false);
                    setCardIndex(
                      (prev) => (prev - 1 + cards.length) % cards.length,
                    );
                  }}
                  className="p-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5 text-slate-600" />
                </button>
                <button
                  onClick={() => {
                    setIsFlipped(false);
                    setCardIndex((prev) => (prev + 1) % cards.length);
                  }}
                  className="p-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Quick Quiz Widget */}
        <div className="p-4 rounded-xl border border-slate-200 bg-teal-50/50 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-teal-700 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> Quick Quiz
            </span>
            <span className="text-xs text-slate-500">
              {questions.length > 0
                ? `${qIndex + 1}/${questions.length}`
                : "5 MCQs"}
            </span>
          </div>

          {questions.length === 0 ? (
            <>
              <p className="text-xs text-slate-600">
                Test your understanding with AI-generated multiple-choice
                questions.
              </p>
              <button
                onClick={handleGenerateQuiz}
                disabled={loadingQuiz}
                className="w-full py-1.5 text-xs font-medium bg-teal-600 text-white rounded-lg hover:bg-teal-500 disabled:opacity-60 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {loadingQuiz && (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                )}
                {loadingQuiz ? "Building Quiz..." : "Start Quiz"}
              </button>
            </>
          ) : quizCompleted ? (
            <div className="space-y-2.5 text-center py-1">
              <p className="text-xs font-semibold text-slate-800">
                Quiz Complete! Score: {score} / {questions.length}
              </p>
              <button
                onClick={handleGenerateQuiz}
                disabled={loadingQuiz}
                className="w-full py-1.5 text-xs font-medium bg-teal-600 text-white rounded-lg hover:bg-teal-500 cursor-pointer"
              >
                New Quiz
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              <p className="text-xs font-medium text-slate-800 leading-snug">
                {activeQuestion.question}
              </p>

              <div className="space-y-1.5">
                {activeQuestion.options.map((opt, idx) => {
                  const isChosen = selectedOption === idx;
                  const isCorrect = activeQuestion.correctIndex === idx;
                  let style =
                    "bg-white border-slate-200 text-slate-700 hover:border-teal-400";

                  if (selectedOption !== null) {
                    if (isCorrect) {
                      style =
                        "bg-emerald-50 border-emerald-500 text-emerald-800 font-medium";
                    } else if (isChosen) {
                      style = "bg-rose-50 border-rose-500 text-rose-800";
                    } else {
                      style = "bg-white border-slate-200 text-slate-400";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectAnswer(idx)}
                      disabled={selectedOption !== null}
                      className={`w-full text-left text-xs p-2 rounded-lg border transition-colors cursor-pointer ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div className="space-y-2 pt-1">
                  <p className="text-[11px] text-slate-600 bg-white/80 p-2 rounded-lg border border-slate-200">
                    {activeQuestion.explanation}
                  </p>
                  <button
                    onClick={handleNextQuestion}
                    className="w-full py-1.5 text-xs font-medium bg-teal-600 text-white rounded-lg hover:bg-teal-500 cursor-pointer"
                  >
                    {qIndex + 1 < questions.length
                      ? "Next Question"
                      : "See Score"}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
