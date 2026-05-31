import { useState, useRef, useEffect } from "react";
import AppLayout from "@/layouts/AppLayout";
import { AI_SUGGESTIONS } from "@/data/mockData";
import { Send, Bot, User, Sparkles } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: "m1",
    role: "assistant",
    content: "Hello! I'm your EduFlow AI assistant. I can help you with study strategies, task prioritization, academic guidance, and more. What would you like to know?",
    timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  },
];

const CANNED_RESPONSES: Record<string, string> = {
  default: "Based on your current academic profile, I recommend focusing on your high-priority tasks first. Would you like me to help you create a study plan?",
  timer: "For optimal focus, try the Pomodoro technique: 25 minutes of focused work followed by a 5-minute break. After 4 cycles, take a longer 15-30 minute break.",
  deadline: "Looking at your upcoming deadlines, I suggest starting with the Algorithms assignment since it's due soonest and carries the highest priority. Break it into smaller chunks: review concepts today, practice problems tomorrow.",
  study: "Your study pattern shows you're most productive in the morning. Consider scheduling your most challenging subjects (Algorithms, Data Structures) in your morning sessions for better retention.",
  project: "For graduation projects, maintaining a consistent weekly progress update helps supervisors stay informed. Try to submit deliverables at least 2-3 days before deadlines to allow time for feedback.",
};

const QUICK_PROMPTS = [
  "Help me prioritize my tasks",
  "Give me a study plan",
  "When should I study?",
  "Tips for my project",
];

function getResponse(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("timer") || lower.includes("pomodoro") || lower.includes("focus")) return CANNED_RESPONSES.timer;
  if (lower.includes("deadline") || lower.includes("due") || lower.includes("priorit")) return CANNED_RESPONSES.deadline;
  if (lower.includes("study") || lower.includes("learn") || lower.includes("plan")) return CANNED_RESPONSES.study;
  if (lower.includes("project") || lower.includes("graduation") || lower.includes("supervisor")) return CANNED_RESPONSES.project;
  return CANNED_RESPONSES.default;
}

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = {
      id: `m${Date.now()}`,
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);
    setTimeout(() => {
      const reply: Message = {
        id: `m${Date.now() + 1}`,
        role: "assistant",
        content: getResponse(text),
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, reply]);
      setIsTyping(false);
    }, 1200 + Math.random() * 600);
  };

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto h-[calc(100vh-10rem)] flex flex-col gap-4">
        <div>
          <h1 className="text-2xl font-bold text-secondary">AI Assistant</h1>
          <p className="text-muted-foreground text-sm mt-1">Personalized academic guidance powered by AI</p>
        </div>

        {/* Recommendation cards */}
        <div className="grid grid-cols-2 gap-3">
          {AI_SUGGESTIONS.slice(1, 3).map((s, i) => (
            <div key={i} className="bg-gradient-to-br from-primary/5 to-accent/10 border border-accent/20 rounded-xl p-4">
              <div className="flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                <p className="text-xs text-foreground leading-relaxed">{s}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Chat area */}
        <div className="flex-1 bg-white border border-border rounded-xl flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((m) => (
              <div key={m.id} className={`flex items-start gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  m.role === "assistant" ? "bg-accent" : "bg-secondary"
                }`}>
                  {m.role === "assistant"
                    ? <Bot className="w-4 h-4 text-white" />
                    : <User className="w-4 h-4 text-white" />
                  }
                </div>
                <div className={`max-w-xs lg:max-w-md ${m.role === "user" ? "items-end" : "items-start"} flex flex-col gap-1`}>
                  <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                    m.role === "assistant"
                      ? "bg-muted text-foreground rounded-tl-none"
                      : "bg-primary text-white rounded-tr-none"
                  }`}>
                    {m.content}
                  </div>
                  <span className="text-xs text-muted-foreground">{m.timestamp}</span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="bg-muted px-4 py-3 rounded-2xl rounded-tl-none">
                  <div className="flex gap-1 items-center h-4">
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick prompts */}
          <div className="px-4 py-2 border-t border-border flex gap-2 overflow-x-auto">
            {QUICK_PROMPTS.map((p) => (
              <button
                key={p}
                data-testid={`button-quick-prompt-${p.slice(0, 10)}`}
                onClick={() => sendMessage(p)}
                className="whitespace-nowrap text-xs px-3 py-1.5 border border-border rounded-full hover:border-accent hover:text-accent transition-colors text-muted-foreground flex-shrink-0"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border flex gap-3">
            <input
              type="text"
              data-testid="input-chat-message"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") sendMessage(input); }}
              placeholder="Ask me anything about your studies..."
              className="flex-1 px-4 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <button
              data-testid="button-send-message"
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || isTyping}
              className="px-4 py-2.5 bg-primary text-white rounded-xl hover:bg-accent transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
