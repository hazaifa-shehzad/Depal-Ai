"use client";

import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, hint, id, rows = 4, ...props }, ref) => {
    const textareaId = id ?? props.name;

    return (
      <label className="block space-y-2" htmlFor={textareaId}>
        {label ? <span className="text-sm font-semibold text-slate-800">{label}</span> : null}
        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          className={cn(
            "w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-900 shadow-sm outline-none transition",
            "placeholder:text-slate-400 focus:border-slate-400 focus:ring-4 focus:ring-slate-100",
            error && "border-red-300 focus:border-red-400 focus:ring-red-50",
            className,
          )}
          {...props}
        />
        {error ? <p className="text-xs font-medium text-red-600">{error}</p> : hint ? <p className="text-xs text-slate-500">{hint}</p> : null}
      </label>
    );
  },
);

Textarea.displayName = "Textarea";
