"use client";

import { AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FiSend } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ChatMessage } from "@/components/assistant/chat-message";
import { SuggestedPrompts } from "@/components/assistant/suggested-prompts";
import type { ChatMessageItem } from "@/types/lms";

const initialMessages: ChatMessageItem[] = [
  {
    id: "welcome",
    role: "assistant",
    content: "Hi! I can explain your progress, recommend the next module, or create a focused study plan.",
    timestamp: "Now",
  },
];

export function AiChatPanel() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");

  const sendMessage = (content = input) => {
    const cleanContent = content.trim();
    if (!cleanContent) return;

    const userMessage: ChatMessageItem = {
      id: crypto.randomUUID(),
      role: "user",
      content: cleanContent,
      timestamp: "Now",
    };

    const assistantMessage: ChatMessageItem = {
      id: crypto.randomUUID(),
      role: "assistant",
      content: "Based on your current profile, I recommend focusing on one weak topic first, completing a short practice task, and checking progress again after the next module.",
      timestamp: "Now",
    };

    setMessages((current) => [...current, userMessage, assistantMessage]);
    setInput("");
  };

  return (
    <Card id="assistant">
      <CardHeader>
        <CardTitle>AI Learning Assistant</CardTitle>
        <CardDescription>Demo-ready chat UI. Connect this with `/api/ai/*` routes for real AI responses.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-4 max-h-96 space-y-4 overflow-y-auto rounded-2xl bg-slate-50 p-4">
          <AnimatePresence initial={false}>
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
          </AnimatePresence>
        </div>
        <SuggestedPrompts onSelect={sendMessage} />
        <div className="mt-4 flex gap-2">
          <Input value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => event.key === "Enter" && sendMessage()} placeholder="Ask about your learning path..." />
          <Button size="icon" onClick={() => sendMessage()} aria-label="Send message"><FiSend /></Button>
        </div>
      </CardContent>
    </Card>
  );
}
