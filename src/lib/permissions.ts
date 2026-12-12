import { UserRole } from "@/types/content";

export type CmsPermission =
  | "content:create"
  | "content:edit"
  | "content:submit_review"
  | "content:publish"
  | "content:archive"
  | "content:delete"
  | "media:upload"
  | "media:manage"
  | "taxonomy:manage"
  | "users:manage"
  | "settings:manage"
  | "logs:view";

const ROLE_PERMISSIONS: Record<UserRole, readonly CmsPermission[]> = {
  ADMINISTRATOR: [
    "content:create",
    "content:edit",
    "content:submit_review",
    "content:publish",
    "content:archive",
    "content:delete",
    "media:upload",
    "media:manage",
    "taxonomy:manage",
    "users:manage",
    "settings:manage",
    "logs:view",
  ],
  EDITOR: [
    "content:create",
    "content:edit",
    "content:submit_review",
    "media:upload",
  ],
};

export function hasPermission(
  role: UserRole | undefined | null,
  permission: CmsPermission
): boolean {
  if (!role) return false;
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false;
}

export function isAdministrator(role: UserRole | undefined | null): boolean {
  return role === "ADMINISTRATOR";
}
