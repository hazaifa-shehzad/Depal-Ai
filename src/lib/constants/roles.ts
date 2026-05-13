export const USER_ROLES = {
  student: "student",
  instructor: "instructor",
  admin: "admin",
} as const;

export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES];

export const ROLE_LABELS: Record<UserRole, string> = {
  student: "Student",
  instructor: "Instructor",
  admin: "Administrator",
};

export const ROLE_HOME_ROUTE: Record<UserRole, string> = {
  student: "/student",
  instructor: "/instructor",
  admin: "/admin",
};

const ROLE_PRIORITY: Record<UserRole, number> = {
  student: 1,
  instructor: 2,
  admin: 3,
};

export function isValidRole(role: unknown): role is UserRole {
  return Object.values(USER_ROLES).includes(role as UserRole);
}

export function canAccessRole(userRole: UserRole, requiredRole: UserRole): boolean {
  return ROLE_PRIORITY[userRole] >= ROLE_PRIORITY[requiredRole];
}
