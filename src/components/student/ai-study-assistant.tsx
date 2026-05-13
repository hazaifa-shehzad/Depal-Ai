"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { FormEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { AnimatedButton } from "@/components/motion/animated-button";
import { APP_ROUTES } from "@/lib/constants/routes";
import type { AssistantApiResponse, AssistantLearnerContext } from "@/types/ai";

type ChatMessage = {
  id: string;
  role: "assistant" | "user";
  text: string;
  focusArea?: string;
  confidence?: number;
  source?: "gemini" | "fallback";
  suggestedActions?: string[];
};

interface AiStudyAssistantProps {
  learnerContext: AssistantLearnerContext;
}

const suggestedPrompts = [
  "What should I study next?",
  "How can I improve my quiz score?",
  "Create a 7-day study plan",
  "Why is my risk score low?",
] as const;

function createMessageId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  return `message-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function buildWelcomeMessage(learnerName: string): ChatMessage {
  return {
    id: createMessageId(),
    role: "assistant",
    text: `Welcome back ${learnerName}. I can help you understand your progress, next module, weak areas, and weekly study plan.`,
  };
}

function isAssistantResponse(value: unknown): value is AssistantApiResponse {
  return typeof value === "object" && value !== null && "answer" in value;
}

function formatConfidence(confidence?: number) {
  if (typeof confidence !== "number" || Number.isNaN(confidence)) return null;
  return `${Math.round(Math.min(1, Math.max(0, confidence)) * 100)}% confidence`;
}

export function AiStudyAssistant({ learnerContext }: AiStudyAssistantProps) {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(() => [buildWelcomeMessage(learnerContext.name)]);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    container.scrollTo({
      top: container.scrollHeight,
      behavior: "smooth",
    });
  }, [isSending, messages]);

  async function sendQuestion(input: string) {
    const trimmedQuestion = input.trim();
    if (!trimmedQuestion || isSending) return;

    const userMessage: ChatMessage = {
      id: createMessageId(),
      role: "user",
      text: trimmedQuestion,
    };

    setMessages((current) => [...current, userMessage]);
    setQuestion("");
    setError(null);
    setIsSending(true);

    try {
      const response = await fetch(APP_ROUTES.api.assistant, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: trimmedQuestion,
          learnerContext,
        }),
      });

      const payload: unknown = await response.json();

      if (!response.ok || !isAssistantResponse(payload)) {
        const message =
          typeof payload === "object" && payload !== null && "message" in payload && typeof payload.message === "string"
            ? payload.message
            : "The AI assistant could not answer right now.";
        throw new Error(message);
      }

      const assistantMessage: ChatMessage = {
        id: createMessageId(),
        role: "assistant",
        text: payload.answer,
        focusArea: payload.focusArea,
        confidence: payload.confidence,
        source: payload.source,
        suggestedActions: payload.suggestedActions,
      };

      setMessages((current) => [...current, assistantMessage]);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "The AI assistant request failed.");
    } finally {
      setIsSending(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendQuestion(question);
  }

  function handleClearChat() {
    setMessages([buildWelcomeMessage(learnerContext.name)]);
    setQuestion("");
    setError(null);
  }

  return (
    <div className="glass-card p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="section-label">AI study assistant</p>
          <p className="mt-2 text-sm font-semibold text-slate-500">
            Personalized coaching for {learnerContext.goal.toLowerCase()}.
          </p>
        </div>
        <AnimatedButton
          type="button"
          onClick={handleClearChat}
          className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-600"
          disabled={isSending}
        >
          Clear chat
        </AnimatedButton>
      </div>

      <div ref={scrollContainerRef} className="mt-5 max-h-[27rem] min-h-[20rem] space-y-3 overflow-y-auto rounded-[1.75rem] border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
        <AnimatePresence initial={false}>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              layout
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className={`max-w-[92%] rounded-[1.5rem] border px-4 py-3 text-sm leading-6 shadow-sm ${
                message.role === "user"
                  ? "ml-auto border-blue-600 bg-blue-600 text-white"
                  : "border-slate-200 bg-white text-slate-700"
              }`}
            >
              <p>{message.text}</p>

              {message.role === "assistant" && (message.focusArea || message.confidence || message.source) ? (
                <div className="mt-3 flex flex-wrap gap-2 text-xs font-bold">
                  {message.focusArea ? (
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700">Focus: {message.focusArea}</span>
                  ) : null}
                  {formatConfidence(message.confidence) ? (
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-600">{formatConfidence(message.confidence)}</span>
                  ) : null}
                  {message.source ? (
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-emerald-700">
                      {message.source === "gemini" ? "Gemini" : "Fallback"}
                    </span>
                  ) : null}
                </div>
              ) : null}

              {message.role === "assistant" && message.suggestedActions?.length ? (
                <div className="mt-3 space-y-2">
                  {message.suggestedActions.slice(0, 3).map((action) => (
                    <div key={action} className="rounded-2xl bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600">
                      {action}
                    </div>
                  ))}
                </div>
              ) : null}
            </motion.div>
          ))}

          {isSending ? (
            <motion.div
              key="assistant-loading"
              layout
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[92%] rounded-[1.5rem] border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="flex gap-1">
                  {[0, 1, 2].map((dot) => (
                    <motion.span
                      key={dot}
                      className="h-2.5 w-2.5 rounded-full bg-blue-500"
                      animate={{ opacity: [0.35, 1, 0.35], y: [0, -2, 0] }}
                      transition={{ duration: 0.8, repeat: Number.POSITIVE_INFINITY, delay: dot * 0.12 }}
                    />
                  ))}
                </div>
                <span className="font-semibold">AI is analyzing your learner profile...</span>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {suggestedPrompts.map((prompt) => (
          <AnimatedButton
            key={prompt}
            type="button"
            onClick={() => void sendQuestion(prompt)}
            className="rounded-full border border-blue-100 bg-blue-50 px-3 py-2 text-sm font-bold text-blue-700"
            disabled={isSending}
          >
            {prompt}
          </AnimatedButton>
        ))}
      </div>

      {error ? (
        <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
          {error}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3 sm:flex-row">
        <input
          className="input-field"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="Ask about your progress, roadmap, or weekly study plan..."
          disabled={isSending}
        />
        <AnimatedButton type="submit" className="primary-btn shrink-0 sm:min-w-28" disabled={isSending}>
          {isSending ? "Thinking..." : "Ask"}
        </AnimatedButton>
      </form>
    </div>
  );
}
