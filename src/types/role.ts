export type UserRole = "student" | "instructor" | "admin";

export type Permission =
  | "dashboard:read"
  | "learners:read"
  | "learners:write"
  | "courses:read"
  | "courses:write"
  | "risk:read"
  | "risk:write"
  | "ai:use"
  | "insights:read"
  | "settings:manage";

export interface RoleDefinition {
  role: UserRole;
  label: string;
  description: string;
  permissions: Permission[];
  defaultRoute: string;
}

export const ROLE_LABELS: Record<UserRole, string> = {
  student: "Student",
  instructor: "Instructor",
  admin: "Administrator",
};

export const ROLE_ROUTE_MAP: Record<UserRole, string> = {
  student: "/student",
  instructor: "/instructor",
  admin: "/admin",
};

export const ROLE_DEFINITIONS: Record<UserRole, RoleDefinition> = {
  student: {
    role: "student",
    label: ROLE_LABELS.student,
    description: "Learner-facing access for personalized paths, progress, and AI support.",
    permissions: ["dashboard:read", "courses:read", "ai:use"],
    defaultRoute: ROLE_ROUTE_MAP.student,
  },
  instructor: {
    role: "instructor",
    label: ROLE_LABELS.instructor,
    description: "Instructor access for cohorts, learner risk, interventions, and insights.",
    permissions: [
      "dashboard:read",
      "learners:read",
      "learners:write",
      "courses:read",
      "risk:read",
      "risk:write",
      "ai:use",
      "insights:read",
    ],
    defaultRoute: ROLE_ROUTE_MAP.instructor,
  },
  admin: {
    role: "admin",
    label: ROLE_LABELS.admin,
    description: "Full platform access for operational dashboards, courses, users, and settings.",
    permissions: [
      "dashboard:read",
      "learners:read",
      "learners:write",
      "courses:read",
      "courses:write",
      "risk:read",
      "risk:write",
      "ai:use",
      "insights:read",
      "settings:manage",
    ],
    defaultRoute: ROLE_ROUTE_MAP.admin,
  },
};

export const hasPermission = (role: UserRole, permission: Permission): boolean => {
  return ROLE_DEFINITIONS[role].permissions.includes(permission);
};

export const canAccessRoleArea = (currentRole: UserRole, targetRole: UserRole): boolean => {
  const hierarchy: Record<UserRole, number> = {
    student: 1,
    instructor: 2,
    admin: 3,
  };

  return hierarchy[currentRole] >= hierarchy[targetRole];
};
