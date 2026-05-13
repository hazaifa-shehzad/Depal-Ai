"use client";

import { useState } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { LearnerGoalStep } from "@/components/onboarding/learner-goal-step";
import { SkillProfileStep } from "@/components/onboarding/skill-profile-step";
import { DiagnosticQuiz } from "@/components/onboarding/diagnostic-quiz";

export function OnboardingForm() {
  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState<string>();
  const [profile, setProfile] = useState({ name: "", program: "" });

  const steps = [
    {
      title: "Tell us about your learning goal",
      description: "AtomPath AI uses your goals to personalize the roadmap.",
      content: <LearnerGoalStep selectedGoal={goal} onSelect={setGoal} />,
    },
    {
      title: "Basic learner profile",
      description: "This can later be connected with real authentication and student records.",
      content: (
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Full name" placeholder="e.g. Hazaifa" value={profile.name} onChange={(event) => setProfile((current) => ({ ...current, name: event.target.value }))} />
          <Input label="Preferred program" placeholder="e.g. Data Science Bootcamp" value={profile.program} onChange={(event) => setProfile((current) => ({ ...current, program: event.target.value }))} />
        </div>
      ),
    },
    {
      title: "Skill baseline",
      description: "A clean baseline helps recommend the right modules instead of a static catalog.",
      content: <SkillProfileStep />,
    },
    {
      title: "Diagnostic quiz",
      description: "A short check to detect weak topics and route the learner intelligently.",
      content: <DiagnosticQuiz />,
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>{steps[step].title}</CardTitle>
        <CardDescription>{steps[step].description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-6 grid grid-cols-4 gap-2">
          {steps.map((item, index) => (
            <div key={item.title} className={`h-2 rounded-full ${index <= step ? "bg-slate-950" : "bg-slate-200"}`} />
          ))}
        </div>
        {steps[step].content}
        <div className="mt-8 flex justify-between gap-3">
          <Button variant="secondary" disabled={step === 0} onClick={() => setStep((value) => Math.max(value - 1, 0))}>
            <FiArrowLeft /> Back
          </Button>
          <Button disabled={step === 0 && !goal} onClick={() => setStep((value) => Math.min(value + 1, steps.length - 1))}>
            {step === steps.length - 1 ? "Finish" : "Next"} <FiArrowRight />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
