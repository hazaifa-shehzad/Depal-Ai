"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  instructorSuggestionActionTypes,
  instructorSuggestionPriorities,
  type CreateInstructorSuggestionInput,
  type InstructorSuggestionActionType,
  type InstructorSuggestionPriority,
} from "@/features/instructor-intelligence/instructor.types";
import type { StoredCohortLearner } from "@/types/ai";

const suggestionSchema = z.object({
  suggestion: z.string().trim().min(10, "Suggestion must be at least 10 characters."),
  priority: z.enum(instructorSuggestionPriorities),
  actionType: z.enum(instructorSuggestionActionTypes),
});

export type InstructorSuggestionFormValues = z.infer<typeof suggestionSchema>;

interface InstructorSuggestionModalProps {
  learner: StoredCohortLearner | null;
  instructorName: string;
  isSaving: boolean;
  open: boolean;
  onClose: () => void;
  onSubmit: (input: CreateInstructorSuggestionInput) => Promise<void>;
}

const priorityOptions = instructorSuggestionPriorities.map((priority) => ({
  label: priority.charAt(0).toUpperCase() + priority.slice(1),
  value: priority,
}));

const actionTypeOptions = instructorSuggestionActionTypes.map((actionType) => ({
  label: actionType,
  value: actionType,
}));

function getRiskBadgeVariant(riskLevel: StoredCohortLearner["riskLevel"]): "danger" | "warning" | "success" {
  if (riskLevel === "high") return "danger";
  if (riskLevel === "medium") return "warning";
  return "success";
}

export function InstructorSuggestionModal({
  learner,
  instructorName,
  isSaving,
  open,
  onClose,
  onSubmit,
}: InstructorSuggestionModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InstructorSuggestionFormValues>({
    resolver: zodResolver(suggestionSchema),
    defaultValues: {
      suggestion: "",
      priority: "medium",
      actionType: "Mentor Check-in",
    },
  });

  useEffect(() => {
    if (!open) return;

    reset({
      suggestion: "",
      priority: "medium",
      actionType: "Mentor Check-in",
    });
  }, [open, reset]);

  async function handleValidSubmit(values: InstructorSuggestionFormValues) {
    if (!learner) return;

    await onSubmit({
      learnerId: learner.id,
      learnerName: learner.name,
      instructorName,
      suggestion: values.suggestion,
      priority: values.priority as InstructorSuggestionPriority,
      actionType: values.actionType as InstructorSuggestionActionType,
    });
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Add instructor suggestion"
      description="Save a targeted intervention for this learner in Firestore."
      size="lg"
      footer={
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Button type="button" variant="secondary" onClick={onClose} disabled={isSaving}>
            Cancel
          </Button>
          <Button type="submit" form="instructor-suggestion-form" className="bg-blue-600 hover:bg-blue-700" isLoading={isSaving}>
            Save suggestion
          </Button>
        </div>
      }
    >
      {learner ? (
        <form id="instructor-suggestion-form" className="space-y-5" onSubmit={handleSubmit(handleValidSubmit)}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Learner name" value={learner.name} readOnly />
            <div className="space-y-2">
              <span className="text-sm font-semibold text-slate-800">Risk level</span>
              <div className="flex h-11 items-center rounded-xl border border-slate-200 bg-slate-50 px-3">
                <Badge variant={getRiskBadgeVariant(learner.riskLevel)}>
                  {learner.riskLevel.charAt(0).toUpperCase() + learner.riskLevel.slice(1)} risk
                </Badge>
              </div>
            </div>
          </div>

          <Textarea
            label="Suggestion"
            placeholder="Write a focused intervention the learner should complete before the next checkpoint."
            hint="Minimum 10 characters."
            rows={5}
            error={errors.suggestion?.message}
            {...register("suggestion")}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <Select
              label="Priority"
              options={priorityOptions}
              error={errors.priority?.message}
              {...register("priority")}
            />
            <Select
              label="Action type"
              options={actionTypeOptions}
              error={errors.actionType?.message}
              {...register("actionType")}
            />
          </div>
        </form>
      ) : null}
    </Modal>
  );
}
