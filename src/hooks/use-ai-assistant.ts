"use client";

import { useCallback, useMemo, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { APP_ROUTES } from "@/lib/constants/routes";
import { http } from "@/lib/api/client";
import type { AssistantRequestInput, AssistantRole } from "@/lib/validations/assistant.schema";

export interface AssistantMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  createdAt: string;
}

interface AssistantResponse {
  message: AssistantMessage;
  suggestions?: string[];
}

function createMessage(role: AssistantMessage["role"], content: string): AssistantMessage {
  return {
    id: `${role}-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    role,
    content,
    createdAt: new Date().toISOString(),
  };
}

export function useAIAssistant(options: {
  role?: AssistantRole;
  learnerId?: string;
  courseId?: string;
  context?: string;
  initialMessages?: AssistantMessage[];
} = {}) {
  const [messages, setMessages] = useState<AssistantMessage[]>(options.initialMessages ?? []);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const mutation = useMutation({
    mutationFn: async (message: string) => {
      const payload: AssistantRequestInput = {
        message,
        role: options.role ?? "student",
        learnerId: options.learnerId,
        courseId: options.courseId,
        context: options.context,
        history: messages.slice(-10),
      };

      const response = await http.post<{ data: AssistantResponse }, AssistantRequestInput>(
        APP_ROUTES.api.assistant,
        payload,
      );

      return response.data;
    },
    onSuccess: (data) => {
      setMessages((current) => [...current, data.message]);
      setSuggestions(data.suggestions ?? []);
    },
  });

  const sendMessage = useCallback(
    async (content: string) => {
      const trimmed = content.trim();
      if (!trimmed || mutation.isPending) return;

      const userMessage = createMessage("user", trimmed);
      setMessages((current) => [...current, userMessage]);
      await mutation.mutateAsync(trimmed);
    },
    [mutation],
  );

  const clearMessages = useCallback(() => {
    setMessages([]);
    setSuggestions([]);
  }, []);

  return useMemo(
    () => ({
      messages,
      suggestions,
      sendMessage,
      clearMessages,
      isLoading: mutation.isPending,
      error: mutation.error,
    }),
    [messages, suggestions, sendMessage, clearMessages, mutation.isPending, mutation.error],
  );
}
