"use client";

import { forwardRef, type SelectHTMLAttributes } from "react";
import { FiChevronDown } from "react-icons/fi";
import { cn } from "@/lib/utils";

export interface SelectOption {
  label: string;
  value: string;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options?: SelectOption[];
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, options = [], placeholder = "Select option", id, children, ...props }, ref) => {
    const selectId = id ?? props.name;

    return (
      <label className="block space-y-2" htmlFor={selectId}>
        {label ? <span className="text-sm font-semibold text-slate-800">{label}</span> : null}
        <span className="relative block">
          <select
            ref={ref}
            id={selectId}
            className={cn(
              "h-11 w-full appearance-none rounded-xl border border-slate-200 bg-white px-3 pr-10 text-sm text-slate-900 shadow-sm outline-none transition",
              "focus:border-slate-400 focus:ring-4 focus:ring-slate-100",
              error && "border-red-300 focus:border-red-400 focus:ring-red-50",
              className,
            )}
            {...props}
          >
            <option value="">{placeholder}</option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
            {children}
          </select>
          <FiChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
        </span>
        {error ? <p className="text-xs font-medium text-red-600">{error}</p> : null}
      </label>
    );
  },
);

Select.displayName = "Select";
