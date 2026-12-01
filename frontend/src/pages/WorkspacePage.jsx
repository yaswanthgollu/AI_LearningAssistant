import { useState } from "react";
import {
  FileText,
  Send,
  BrainCircuit,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import MessageBubble from "../components/chat/MessageBubble";
import { askTutorApi } from "../api/chatApi";

const SAMPLE_NOTES = `1. Consistent Hashing
Distributes keys across nodes on a virtual ring so adding or removing a server only remaps K/N keys on average instead of invalidating the entire cache.

2. CAP Theorem
In the presence of a network partition (P), a distributed system must choose between Consistency (C) and Availability (A).`;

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

export default function WorkspacePage({
  level,
  topicTitle = "System Design & Distributed Systems",
}) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState(initialMessages);
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    const userMsg = { role: "user", content: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const { reply } = await askTutorApi({
        question: trimmed,
        topic: topicTitle,
        level,
        contextText: SAMPLE_NOTES,
      });

      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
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

  return (
    <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden bg-slate-50">
      {/* Left Pane: Study Document Viewer (4 cols) */}
      <section className="hidden lg:flex lg:col-span-4 flex-col border-r border-slate-200 bg-white overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-100 flex items-center gap-2 text-sm font-medium text-slate-700">
          <FileText className="w-4 h-4 text-rose-500" />
          <span>System_Design_Notes.pdf</span>
        </div>
        <div className="p-5 overflow-y-auto text-sm text-slate-600 space-y-4 leading-relaxed">
          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
            <h3 className="font-semibold text-slate-800 mb-1">
              1. Consistent Hashing
            </h3>
            <p>
              Distributes keys across nodes on a virtual ring so adding or
              removing a server only remaps K/N keys on average instead of
              invalidating the entire cache.
            </p>
          </div>
          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
            <h3 className="font-semibold text-slate-800 mb-1">
              2. CAP Theorem
            </h3>
            <p>
              In the presence of a network partition (P), a distributed system
              must choose between Consistency (C) and Availability (A).
            </p>
          </div>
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
            <span className="text-xs text-slate-500">5 due</span>
          </div>
          <p className="text-xs text-slate-600">
            Auto-generated key terms from your active study material.
          </p>
          <button className="w-full mt-2 py-1.5 text-xs font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 cursor-pointer">
            Review Cards
          </button>
        </div>

        {/* Quick Quiz Widget */}
        <div className="p-4 rounded-xl border border-slate-200 bg-teal-50/50 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-teal-700 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> Quick Quiz
            </span>
            <span className="text-xs text-slate-500">5 MCQs</span>
          </div>
          <p className="text-xs text-slate-600">
            Test your understanding with AI-graded questions.
          </p>
          <button className="w-full mt-2 py-1.5 text-xs font-medium bg-teal-600 text-white rounded-lg hover:bg-teal-500 cursor-pointer">
            Start Quiz
          </button>
        </div>
      </aside>
    </div>
  );
}
