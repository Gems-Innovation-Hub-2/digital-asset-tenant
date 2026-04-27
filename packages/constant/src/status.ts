export const STATUS = {
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
} as const;

export const STATUS_LIST = [
  { label: "Active", value: "ACTIVE" },
  { label: "Inactive", value: "INACTIVE" },
] as const;

export const FILTER_STATUS_LIST = [
  { label: "Active", value: "ACTIVE", color: "#389e0d" },
  { label: "Inactive", value: "INACTIVE", color: "#cf1322" },
];

export const USER_STATUS = {
  DRAFT: "DRAFT",
  PENDING: "PENDING",
  ACTIVE: "ACTIVE",
  SUSPENDED: "SUSPENDED",
  DELETED: "DELETED",
} as const;

export const USER_STATUS_LIST = [
  { label: "Draft", value: USER_STATUS.DRAFT, color: "#d9d9d9" },
  { label: "Pending", value: USER_STATUS.PENDING, color: "#faad14" },
  { label: "Active", value: USER_STATUS.ACTIVE, color: "#389e0d" },
  { label: "Suspended", value: USER_STATUS.SUSPENDED, color: "#cf1322" },
  { label: "Deleted", value: USER_STATUS.DELETED, color: "#8c8c8c" },
];

export const USER_STATUS_ENUM = Object.values(USER_STATUS);

export const TENANT_STATUS = {
  DRAFT: "DRAFT",
  ACTIVE: "ACTIVE",
  SUSPENDED: "SUSPENDED",
  DELETED: "DELETED",
} as const;

export const TENANT_STATUS_LIST = [
  { label: "Draft", value: TENANT_STATUS.DRAFT, color: "#d9d9d9" },
  { label: "Active", value: TENANT_STATUS.ACTIVE, color: "#389e0d" },
  { label: "Suspended", value: TENANT_STATUS.SUSPENDED, color: "#faad14" },
  { label: "Deleted", value: TENANT_STATUS.DELETED, color: "#cf1322" },
];

export const TENANT_STATUS_ENUM = Object.values(TENANT_STATUS);

export const ENTITY_STATUS = {
  DRAFT: "DRAFT",
  ACTIVE: "ACTIVE",
  SUSPENDED: "SUSPENDED",
  DELETED: "DELETED",
} as const;
export const ENTITY_STATUS_ENUM = Object.values(ENTITY_STATUS);

export const FEATURE_STATUS = {
  DRAFT: "DRAFT",
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
  DEPRECATED: "DEPRECATED",
  DELETED: "DELETED",
} as const;

export const FEATURE_STATUS_LIST = [
  { label: "Draft", value: FEATURE_STATUS.DRAFT, color: "#d9d9d9" },
  { label: "Active", value: FEATURE_STATUS.ACTIVE, color: "#389e0d" },
  { label: "Inactive", value: FEATURE_STATUS.INACTIVE, color: "#faad14" },
  {
    label: "Deprecated",
    value: FEATURE_STATUS.DEPRECATED,
    color: "#fa8c16",
  },
  { label: "Deleted", value: FEATURE_STATUS.DELETED, color: "#8c8c8c" },
];

export const FEATURE_STATUS_ENUM = Object.values(FEATURE_STATUS);

export const PERMISSION_STATUS = {
  DRAFT: "DRAFT",
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
  DEPRECATED: "DEPRECATED",
  DELETED: "DELETED",
} as const;

export const PERMISSION_STATUS_LIST = [
  { label: "Draft", value: PERMISSION_STATUS.DRAFT, color: "#d9d9d9" },
  { label: "Active", value: PERMISSION_STATUS.ACTIVE, color: "#389e0d" },
  { label: "Inactive", value: PERMISSION_STATUS.INACTIVE, color: "#faad14" },
  {
    label: "Deprecated",
    value: PERMISSION_STATUS.DEPRECATED,
    color: "#fa8c16",
  },
  { label: "Deleted", value: PERMISSION_STATUS.DELETED, color: "#8c8c8c" },
];
export const PERMISSION_STATUS_ENUM = Object.values(PERMISSION_STATUS);

export const PERMISSION_SCOPE = {
  OPERATION: "OPERATION",
  TENANT: "TENANT",
  ENTITY: "ENTITY",
};
export const PERMISSION_SCOPE_ENUM = Object.values(PERMISSION_SCOPE);

export const OPERATION_USER_STATUS = {
  DRAFT: "DRAFT",
  ACTIVE: "ACTIVE",
  SUSPENDED: "SUSPENDED",
  DELETED: "DELETED",
} as const;
export const OPERATION_USER_STATUS_ENUM = Object.values(OPERATION_USER_STATUS);

export const OPERATION_ROLE_STATUS = {
  DRAFT: "DRAFT",
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
  DELETED: "DELETED",
} as const;

export const OPERATION_ROLE_LIST = [
  { label: "Draft", value: OPERATION_ROLE_STATUS.DRAFT, color: "#d9d9d9" },
  { label: "Active", value: OPERATION_ROLE_STATUS.ACTIVE, color: "#389e0d" },
  {
    label: "Inactive",
    value: OPERATION_ROLE_STATUS.INACTIVE,
    color: "#faad14",
  },
  { label: "Deleted", value: OPERATION_ROLE_STATUS.DELETED, color: "#cf1322" },
];

export const OPERATION_ROLE_STATUS_ENUM = Object.values(OPERATION_ROLE_STATUS);

export const TENANT_USER_STATUS = {
  DRAFT: "DRAFT",
  ACTIVE: "ACTIVE",
  SUSPENDED: "SUSPENDED",
  DELETED: "DELETED",
} as const;
export const TENANT_USER_STATUS_ENUM = Object.values(TENANT_USER_STATUS);

export const TENANT_ROLE_STATUS = {
  DRAFT: "DRAFT",
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
  DELETED: "DELETED",
} as const;
export const TENANT_ROLE_STATUS_ENUM = Object.values(TENANT_ROLE_STATUS);

export const TENANT_FEATURE_STATUS = {
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
  SUSPENDED: "SUSPENDED",
  DELETED: "DELETED",
} as const;
export const TENANT_FEATURE_STATUS_ENUM = Object.values(TENANT_FEATURE_STATUS);

export const ENTITY_USER_STATUS = {
  DRAFT: "DRAFT",
  ACTIVE: "ACTIVE",
  SUSPENDED: "SUSPENDED",
  DELETED: "DELETED",
} as const;
export const ENTITY_USER_STATUS_ENUM = Object.values(ENTITY_USER_STATUS);

export const ENTITY_ROLE_STATUS = {
  DRAFT: "DRAFT",
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
  DELETED: "DELETED",
} as const;
export const ENTITY_ROLE_STATUS_ENUM = Object.values(ENTITY_ROLE_STATUS);

export const ENTITY_FEATURE_STATUS = {
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
  SUSPENDED: "SUSPENDED",
  DELETED: "DELETED",
} as const;
export const ENTITY_FEATURE_STATUS_ENUM = Object.values(ENTITY_FEATURE_STATUS);

export const SUBSCRIPTION_PLAN_STATUS = {
  DRAFT: "DRAFT",
  ACTIVE: "ACTIVE",
  DEPRECATED: "DEPRECATED",
  DELETED: "DELETED",
} as const;

export const SUBSCRIPTION_PLAN_LIST = [
  { label: "Draft", value: SUBSCRIPTION_PLAN_STATUS.DRAFT, color: "#d9d9d9" },
  { label: "Active", value: SUBSCRIPTION_PLAN_STATUS.ACTIVE, color: "#389e0d" },
  {
    label: "Deprecated",
    value: SUBSCRIPTION_PLAN_STATUS.DEPRECATED,
    color: "#faad14",
  },
  {
    label: "Deleted",
    value: SUBSCRIPTION_PLAN_STATUS.DELETED,
    color: "#cf1322",
  },
];

export const SUBSCRIPTION_PLAN_STATUS_ENUM = Object.values(
  SUBSCRIPTION_PLAN_STATUS,
);

export const TENANT_SUBSCRIPTION_STATUS = {
  TRIAL: "TRIAL",
  ACTIVE: "ACTIVE",
  SUSPENDED: "SUSPENDED",
  EXPIRED: "EXPIRED",
  CANCELLED: "CANCELLED",
} as const;
export const TENANT_SUBSCRIPTION_STATUS_ENUM = Object.values(
  TENANT_SUBSCRIPTION_STATUS,
);

export const SESSION_TYPE = {
  OPERATION: "OPERATION",
  TENANT: "TENANT",
  ENTITY: "ENTITY",
} as const;
export const SESSION_TYPE_ENUM = Object.values(SESSION_TYPE);

export const REPORT_STATUS = {
  PROCESSING: "PROCESSING",
  COMPLETED: "COMPLETED",
  FAILED: "FAILED",
  CANCELLED: "CANCELLED",
  ARCHIVED: "ARCHIVED",
} as const;

export const REPORT_STATUS_ENUM = Object.values(REPORT_STATUS);

export const REPORT_STATUS_LIST = [
  { label: "Processing", value: REPORT_STATUS.PROCESSING, color: "#faad14" },
  { label: "Completed", value: REPORT_STATUS.COMPLETED, color: "#389e0d" },
  {
    label: "Failed",
    value: REPORT_STATUS.FAILED,
    color: "#cf1322",
  },
  {
    label: "Cancelled",
    value: REPORT_STATUS.CANCELLED,
    color: "#d9d9d9",
  },
  {
    label: "Archived",
    value: REPORT_STATUS.ARCHIVED,
    color: "#d9d9d9",
  },
];

export const TRANSACTION_TYPE = {
  SUBSCRIPTION_PURCHASE: "SUBSCRIPTION_PURCHASE",
  SUBSCRIPTION_RENEWAL: "SUBSCRIPTION_RENEWAL",
  SUBSCRIPTION_UPGRADE: "SUBSCRIPTION_UPGRADE",
  SUBSCRIPTION_DOWNGRADE: "SUBSCRIPTION_DOWNGRADE",
  REFUND: "REFUND",
  CREDIT: "CREDIT",
} as const;

export const TRANSACTION_TYPE_ENUM = Object.values(TRANSACTION_TYPE);

export const TRANSACTION_STATUS = {
  PENDING: "PENDING",
  PROCESSING: "PROCESSING",
  COMPLETED: "COMPLETED",
  FAILED: "FAILED",
  CANCELLED: "CANCELLED",
  REFUNDED: "REFUNDED",
} as const;

export const TRANSACTION_STATUS_ENUM = Object.values(TRANSACTION_STATUS);

export const TRANSACTION_STATUS_LIST = [
  {
    label: "Pending",
    value: TRANSACTION_STATUS.PENDING,
    color: "#faad14",
  },
  {
    label: "Processing",
    value: TRANSACTION_STATUS.PROCESSING,
    color: "#1890ff",
  },
  {
    label: "Completed",
    value: TRANSACTION_STATUS.COMPLETED,
    color: "#389e0d",
  },
  {
    label: "Failed",
    value: TRANSACTION_STATUS.FAILED,
    color: "#cf1322",
  },
  {
    label: "Cancelled",
    value: TRANSACTION_STATUS.CANCELLED,
    color: "#8c8c8c",
  },
  {
    label: "Refunded",
    value: TRANSACTION_STATUS.REFUNDED,
    color: "#fa8c16",
  },
];
