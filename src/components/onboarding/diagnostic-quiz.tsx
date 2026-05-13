"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { diagnosticQuestions } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

interface DiagnosticQuizProps {
  onComplete?: (score: number) => void;
}

export function DiagnosticQuiz({ onComplete }: DiagnosticQuizProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const score = useMemo(
    () => diagnosticQuestions.reduce((total, question) => total + (answers[question.id] === question.answerIndex ? 1 : 0), 0),
    [answers],
  );
  const complete = Object.keys(answers).length === diagnosticQuestions.length;

  return (
    <div className="space-y-4">
      {diagnosticQuestions.map((question, index) => (
        <Card key={question.id}>
          <CardContent className="p-5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge>Question {index + 1}</Badge>
              <Badge variant="info">{question.topic}</Badge>
            </div>
            <h3 className="mt-4 font-bold text-slate-950">{question.question}</h3>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {question.options.map((option, optionIndex) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setAnswers((current) => ({ ...current, [question.id]: optionIndex }))}
                  className={cn(
                    "rounded-xl border p-3 text-left text-sm font-medium transition",
                    answers[question.id] === optionIndex ? "border-slate-950 bg-slate-950 text-white" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
      <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center">
        <p className="text-sm font-semibold text-slate-600">Score preview: {score}/{diagnosticQuestions.length}</p>
        <Button disabled={!complete} onClick={() => onComplete?.(Math.round((score / diagnosticQuestions.length) * 100))}>
          Complete diagnostic
        </Button>
      </div>
    </div>
  );
}
