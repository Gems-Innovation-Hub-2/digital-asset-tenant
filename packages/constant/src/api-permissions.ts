export const API_PERMISSIONS = {
  DASHBOARD_LIST: "dashboard-list",

  TENANT_CREATE: "tenant-create",
  TENANT_LIST: "tenant-list",
  TENANT_DETAILS: "tenant-details",
  TENANT_UPDATE: "tenant-update",
  TENANT_DELETE: "tenant-delete",

  FEATURE_CREATE: "feature-create",
  FEATURE_LIST: "feature-list",
  FEATURE_DETAILS: "feature-details",
  FEATURE_UPDATE: "feature-update",
  FEATURE_DELETE: "feature-delete",

  SUBSCRIPTION_CREATE: "subscription-create",
  SUBSCRIPTION_LIST: "subscription-list",
  SUBSCRIPTION_DETAILS: "subscription-details",
  SUBSCRIPTION_UPDATE: "subscription-update",
  SUBSCRIPTION_DELETE: "subscription-delete",

  PERMISSION_CREATE: "permission-create",
  PERMISSION_LIST: "permission-list",
  PERMISSION_DETAILS: "permission-details",
  PERMISSION_UPDATE: "permission-update",
  PERMISSION_DELETE: "permission-delete",

  ENTITY_CREATE: "entity-create",
  ENTITY_LIST: "entity-list",
  ENTITY_DETAILS: "entity-details",
  ENTITY_UPDATE: "entity-update",
  ENTITY_DELETE: "entity-delete",

  ROLE_CREATE: "role-create",
  ROLE_LIST: "role-list",
  ROLE_DETAILS: "role-details",
  ROLE_UPDATE: "role-update",
  ROLE_DELETE: "role-delete",

  REPORT_CREATE: "report-create",
  REPORT_LIST: "report-list",
  REPORT_DETAILS: "report-details",
  REPORT_UPDATE: "report-update",
  REPORT_DELETE: "report-delete",

  USER_CREATE: "user-create",
  USER_LIST: "user-list",
  USER_DETAILS: "user-details",
  USER_UPDATE: "user-update",
  USER_DELETE: "user-delete",
} as const;

export type PermissionKey =
  (typeof API_PERMISSIONS)[keyof typeof API_PERMISSIONS];

export const PERMISSION_LIST = Object.values(API_PERMISSIONS);
