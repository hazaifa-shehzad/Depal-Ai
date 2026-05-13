import {
  collection,
  doc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  where,
  Timestamp,
} from "firebase/firestore";
import { v4 as uuidv4 } from "uuid";
import { firebaseDb, isFirebaseConfigured } from "@/lib/firebase";
import type {
  CreateInstructorSuggestionInput,
  InstructorSuggestion,
  InstructorSuggestionActionType,
  InstructorSuggestionPriority,
} from "./instructor.types";

const COLLECTION_NAME = "instructorSuggestions";

function getSuggestionsCollection() {
  if (!isFirebaseConfigured || !firebaseDb) {
    throw new Error("Firebase Firestore is not configured for instructor suggestions.");
  }

  return collection(firebaseDb, COLLECTION_NAME);
}

function getPriorityValue(value: unknown): InstructorSuggestionPriority {
  if (value === "high" || value === "medium" || value === "low") {
    return value;
  }

  return "medium";
}

function getActionTypeValue(value: unknown): InstructorSuggestionActionType {
  if (
    value === "Revision Resource" ||
    value === "Mentor Check-in" ||
    value === "Extra Assignment" ||
    value === "Live Session" ||
    value === "Progress Review"
  ) {
    return value;
  }

  return "Mentor Check-in";
}

function toIsoString(value: unknown, fallback: string): string {
  if (value instanceof Timestamp) {
    return value.toDate().toISOString();
  }

  if (typeof value === "string" && value.trim().length > 0) {
    return value;
  }

  return fallback;
}

function toTimeValue(value: string): number {
  const parsed = Date.parse(value);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function normalizeSuggestion(
  value: Record<string, unknown>,
  fallbackId: string,
  fallbackCreatedAt: string,
): InstructorSuggestion {
  const createdAt = toIsoString(value.createdAt, fallbackCreatedAt);
  const updatedAt = toIsoString(value.updatedAt, createdAt);

  return {
    id: typeof value.id === "string" && value.id.trim().length > 0 ? value.id : fallbackId,
    learnerId: typeof value.learnerId === "string" ? value.learnerId : "",
    learnerName: typeof value.learnerName === "string" ? value.learnerName : "Learner",
    instructorName: typeof value.instructorName === "string" ? value.instructorName : "AtomPath Instructor",
    suggestion: typeof value.suggestion === "string" ? value.suggestion : "",
    priority: getPriorityValue(value.priority),
    actionType: getActionTypeValue(value.actionType),
    status: "pending",
    createdAt,
    updatedAt,
  };
}

function sortByNewest(firstSuggestion: InstructorSuggestion, secondSuggestion: InstructorSuggestion): number {
  return toTimeValue(secondSuggestion.createdAt) - toTimeValue(firstSuggestion.createdAt);
}

export async function createInstructorSuggestion(
  input: CreateInstructorSuggestionInput,
): Promise<InstructorSuggestion> {
  const suggestionsCollection = getSuggestionsCollection();
  const id = uuidv4();
  const now = new Date().toISOString();

  await setDoc(doc(suggestionsCollection, id), {
    id,
    learnerId: input.learnerId,
    learnerName: input.learnerName,
    instructorName: input.instructorName,
    suggestion: input.suggestion.trim(),
    priority: input.priority,
    actionType: input.actionType,
    status: "pending",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  return {
    id,
    learnerId: input.learnerId,
    learnerName: input.learnerName,
    instructorName: input.instructorName,
    suggestion: input.suggestion.trim(),
    priority: input.priority,
    actionType: input.actionType,
    status: "pending",
    createdAt: now,
    updatedAt: now,
  };
}

export async function getInstructorSuggestionsByLearnerId(learnerId: string): Promise<InstructorSuggestion[]> {
  const suggestionsCollection = getSuggestionsCollection();
  const snapshot = await getDocs(query(suggestionsCollection, where("learnerId", "==", learnerId)));

  return snapshot.docs
    .map((document) =>
      normalizeSuggestion(
        document.data() as Record<string, unknown>,
        document.id,
        new Date().toISOString(),
      ),
    )
    .sort(sortByNewest);
}

export async function getAllInstructorSuggestions(): Promise<InstructorSuggestion[]> {
  const suggestionsCollection = getSuggestionsCollection();
  const snapshot = await getDocs(suggestionsCollection);

  return snapshot.docs
    .map((document) =>
      normalizeSuggestion(
        document.data() as Record<string, unknown>,
        document.id,
        new Date().toISOString(),
      ),
    )
    .sort(sortByNewest);
}
