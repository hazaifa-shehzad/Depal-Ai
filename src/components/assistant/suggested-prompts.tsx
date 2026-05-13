"use client";

import { FiZap } from "react-icons/fi";

const prompts = [
  "Why am I behind this week?",
  "Suggest my next module",
  "Explain my weakest topic",
  "Create a 3-day study plan",
];

interface SuggestedPromptsProps {
  onSelect: (prompt: string) => void;
}

export function SuggestedPrompts({ onSelect }: SuggestedPromptsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {prompts.map((prompt) => (
        <button
          key={prompt}
          type="button"
          onClick={() => onSelect(prompt)}
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-slate-950 hover:text-slate-950"
        >
          <FiZap /> {prompt}
        </button>
      ))}
    </div>
  );
}
