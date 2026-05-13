import { FiMessageSquare, FiRefreshCcw, FiUsers } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const suggestions = [
  {
    icon: <FiRefreshCcw />,
    title: "Run targeted revision sprint",
    description: "Assign a 35-minute micro-module for Model Evaluation to learners below 55% mastery.",
  },
  {
    icon: <FiUsers />,
    title: "Create peer support pods",
    description: "Group high-performing and struggling learners around the same project milestone.",
  },
  {
    icon: <FiMessageSquare />,
    title: "Send personalized nudges",
    description: "Use last activity and quiz results to send concise, context-aware reminders.",
  },
];

export function InterventionSuggestions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Intervention Suggestions</CardTitle>
        <CardDescription>Actionable recommendations instructors can apply immediately.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {suggestions.map((suggestion) => (
          <div key={suggestion.title} className="flex flex-col gap-4 rounded-2xl border border-slate-100 p-4 sm:flex-row sm:items-start">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-xl text-slate-700">{suggestion.icon}</div>
            <div className="flex-1">
              <h3 className="font-bold text-slate-950">{suggestion.title}</h3>
              <p className="mt-1 text-sm leading-6 text-slate-500">{suggestion.description}</p>
            </div>
            <Button variant="secondary" size="sm">Apply</Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
