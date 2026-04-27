// Mock Data for Database Seeding - Malaysian Themed

// ==================== TYPES ====================

export interface MockSubscriptionPlan {
  name: string;
  planKey: string;
  description: string;
  price: number;
}

export interface MockFeature {
  name: string;
  featureKey: string;
  description: string;
}

export interface MockOperationRole {
  name: string;
  roleKey: string;
  description: string;
}

export interface MockTenantRole {
  name: string;
  roleKey: string;
  description: string;
}

export interface MockEntityRole {
  name: string;
  roleKey: string;
  description: string;
}

export interface MockOperationUser {
  name: string;
  email: string;
}

export interface MockEntityMember {
  name: string;
  email: string;
  roleKey: string;
}

export interface MockEntity {
  name: string;
  entityKey: string;
  description: string;
  tenantKey: string;
  members: MockEntityMember[];
  assetCount: number;
}

export interface MockAsset {
  name: string;
  description: string;
  entityKey: string;
}

export interface MockTenant {
  name: string;
  tenantKey: string;
  description: string;
}

export interface MockUser {
  name: string;
  email: string;
}

// ==================== SUBSCRIPTION PLANS ====================

export const MOCK_SUBSCRIPTION_PLANS: MockSubscriptionPlan[] = [
  {
    name: "Starter",
    planKey: "starter",
    description: "Basic plan for small teams",
    price: 99.0,
  },
  {
    name: "Professional",
    planKey: "professional",
    description: "Advanced plan for growing businesses",
    price: 299.0,
  },
  {
    name: "Enterprise",
    planKey: "enterprise",
    description: "Premium plan with all features",
    price: 799.0,
  },
];

// ==================== FEATURES ====================

export const MOCK_FEATURES: MockFeature[] = [
  {
    name: "Dashboard",
    featureKey: "dashboard",
    description: "Dashboard access and analytics",
  },
  {
    name: "User Management",
    featureKey: "user-management",
    description: "Manage users and permissions",
  },
  {
    name: "Tenant Management",
    featureKey: "tenant-management",
    description: "Manage tenants and organizations",
  },
  {
    name: "Entity Management",
    featureKey: "entity-management",
    description: "Create and manage entities",
  },
  {
    name: "Feature Management",
    featureKey: "feature-management",
    description: "Manage system features and capabilities",
  },
  {
    name: "Subscription Management",
    featureKey: "subscription-management",
    description: "Manage subscriptions and billing",
  },
  {
    name: "Role Management",
    featureKey: "role-management",
    description: "Manage roles and access control",
  },
  {
    name: "Permission Management",
    featureKey: "permission-management",
    description: "Manage permissions and authorization",
  },
  {
    name: "Reporting",
    featureKey: "reporting",
    description: "Generate and view reports",
  },
];

// ==================== OPERATION ROLES ====================

export const MOCK_OPERATION_ROLES: MockOperationRole[] = [
  {
    name: "Super Admin",
    roleKey: "super-admin",
    description: "Full system access",
  },
  {
    name: "Admin",
    roleKey: "admin",
    description: "Administrative access",
  },
  {
    name: "Manager",
    roleKey: "manager",
    description: "Management level access",
  },
];

// ==================== TENANT ROLES ====================

export const MOCK_TENANT_ROLES: MockTenantRole[] = [
  {
    name: "Tenant Admin",
    roleKey: "tenant-admin",
    description: "Full tenant access",
  },
  {
    name: "Tenant User",
    roleKey: "tenant-user",
    description: "Standard tenant user",
  },
  {
    name: "Tenant Viewer",
    roleKey: "tenant-viewer",
    description: "Read-only tenant access",
  },
];

// ==================== ENTITY ROLES ====================

export const MOCK_ENTITY_ROLES: MockEntityRole[] = [
  {
    name: "Entity Manager",
    roleKey: "entity-manager",
    description: "Entity management access",
  },
  {
    name: "Entity User",
    roleKey: "entity-user",
    description: "Standard entity user",
  },
  {
    name: "Entity Viewer",
    roleKey: "entity-viewer",
    description: "Read-only entity access",
  },
];

// ==================== OPERATION USERS ====================

export const MOCK_OPERATION_USERS: MockOperationUser[] = [
  { name: "Naqib Hishamuddin", email: "naqibhishamuddin@gmail.com" },
  { name: "Shafin Athirah", email: "shafin@gmail.com" },
];

// ==================== TENANT USERS ====================

export const MOCK_TENANT_USERS: MockUser[] = [
  // Petronas users
  { name: "Datuk Ahmad Ibrahim", email: "ahmad.ibrahim@petronas.com.my" },
  { name: "Siti Nurhaliza", email: "siti.nurhaliza@petronas.com.my" },
  { name: "Muhyiddin Yassin", email: "muhyiddin@petronas.com.my" },
  { name: "Khairul Azman", email: "khairul.azman@petronas.com.my" },

  // Shell Malaysia users
  { name: "Tan Sri Lim", email: "lim.wei.ming@shell.com.my" },
  { name: "Nurul Izzah", email: "nurul.izzah@shell.com.my" },
  { name: "Farah Aminah", email: "farah.aminah@shell.com.my" },

  // Zus Coffee users
  { name: "Danish Zul", email: "danish@zuscoffee.com" },
  { name: "Amirah Sofea", email: "amirah@zuscoffee.com" },
  { name: "Hafiz Hamdan", email: "hafiz@zuscoffee.com" },
  { name: "Irfan Zahari", email: "irfan@zuscoffee.com" },
  { name: "Aisyah Kamila", email: "aisyah@zuscoffee.com" },

  // Kenangan Coffee users
  { name: "Muhammad Iqbal", email: "iqbal@kenangancoffee.com" },
  { name: "Nadia Husna", email: "nadia@kenangancoffee.com" },
  { name: "Rizal Razman", email: "rizal@kenangancoffee.com" },
  { name: "Zara Adriana", email: "zara@kenangancoffee.com" },

  // 8 Ounce Coffee users
  { name: "Darren Teoh", email: "darren@8-ounce.co" },
  { name: "Sarah Lee", email: "sarah@8-ounce.co" },
  { name: "Alif Iskandar", email: "alif@8-ounce.co" },
  { name: "Erina Wong", email: "erina@8-ounce.co" },
];

// ==================== ENTITY USERS ====================
// Note: Entity users are the same as tenant users since they are members of entities
// This array is provided for clarity and can be used separately if needed
export const MOCK_ENTITY_USERS: MockUser[] = MOCK_TENANT_USERS;

// ==================== TENANTS ====================

export const MOCK_TENANTS: MockTenant[] = [
  {
    name: "Petronas",
    tenantKey: "petronas",
    description: "Malaysia's national oil and gas company",
  },
  {
    name: "Shell Malaysia",
    tenantKey: "shell-malaysia",
    description: "International energy company in Malaysia",
  },
  {
    name: "Zus Coffee",
    tenantKey: "zus-coffee",
    description: "Local Malaysian coffee chain network",
  },
  {
    name: "Kenangan Coffee",
    tenantKey: "kenangan-coffee",
    description:
      "Premium coffee brand from Indonesia with branches in Malaysia",
  },
  {
    name: "8 Ounce Coffee Co.",
    tenantKey: "8-ounce",
    description: "Artisan coffee shop in Kuala Lumpur",
  },
];

// ==================== ENTITIES ====================

export const MOCK_ENTITIES: MockEntity[] = [
  // Petronas entities
  {
    name: "Petronas Twin Towers",
    entityKey: "petronas-twin-towers",
    description: "Petronas headquarters at KLCC",
    tenantKey: "petronas",
    members: [
      {
        name: "Naqib Hishamuddin",
        email: "naqibhishamuddin@gmail.com",
        roleKey: "entity-manager",
      },
      {
        name: "Shafin Athirah",
        email: "shafin@gmail.com",
        roleKey: "entity-manager",
      },
      {
        name: "Datuk Ahmad Ibrahim",
        email: "ahmad.ibrahim@petronas.com.my",
        roleKey: "entity-manager",
      },
      {
        name: "Siti Nurhaliza",
        email: "siti.nurhaliza@petronas.com.my",
        roleKey: "entity-user",
      },
      {
        name: "Muhyiddin Yassin",
        email: "muhyiddin@petronas.com.my",
        roleKey: "entity-viewer",
      },
    ],
    assetCount: 5,
  },
  {
    name: "Petronas Refinery Melaka",
    entityKey: "petronas-refinery-melaka",
    description: "Oil refinery plant in Melaka",
    tenantKey: "petronas",
    members: [
      {
        name: "Naqib Hishamuddin",
        email: "naqibhishamuddin@gmail.com",
        roleKey: "entity-manager",
      },
      {
        name: "Shafin Athirah",
        email: "shafin@gmail.com",
        roleKey: "entity-manager",
      },
      {
        name: "Datuk Ahmad Ibrahim",
        email: "ahmad.ibrahim@petronas.com.my",
        roleKey: "entity-manager",
      },
      {
        name: "Khairul Azman",
        email: "khairul.azman@petronas.com.my",
        roleKey: "entity-user",
      },
    ],
    assetCount: 4,
  },
  {
    name: "Petronas Gas Berhad",
    entityKey: "petronas-gas",
    description: "Gas and petroleum division",
    tenantKey: "petronas",
    members: [
      {
        name: "Naqib Hishamuddin",
        email: "naqibhishamuddin@gmail.com",
        roleKey: "entity-manager",
      },
      {
        name: "Shafin Athirah",
        email: "shafin@gmail.com",
        roleKey: "entity-manager",
      },
      {
        name: "Siti Nurhaliza",
        email: "siti.nurhaliza@petronas.com.my",
        roleKey: "entity-manager",
      },
      {
        name: "Muhyiddin Yassin",
        email: "muhyiddin@petronas.com.my",
        roleKey: "entity-user",
      },
    ],
    assetCount: 3,
  },

  // Shell Malaysia entities
  {
    name: "Shell Malaysia HQ",
    entityKey: "shell-malaysia-hq",
    description: "Shell Malaysia headquarters in Kuala Lumpur",
    tenantKey: "shell-malaysia",
    members: [
      {
        name: "Naqib Hishamuddin",
        email: "naqibhishamuddin@gmail.com",
        roleKey: "entity-manager",
      },
      {
        name: "Shafin Athirah",
        email: "shafin@gmail.com",
        roleKey: "entity-manager",
      },
      {
        name: "Tan Sri Lim",
        email: "lim.wei.ming@shell.com.my",
        roleKey: "entity-manager",
      },
      {
        name: "Nurul Izzah",
        email: "nurul.izzah@shell.com.my",
        roleKey: "entity-user",
      },
    ],
    assetCount: 4,
  },
  {
    name: "Shell Retail Network",
    entityKey: "shell-retail-network",
    description: "Shell petrol station network across Malaysia",
    tenantKey: "shell-malaysia",
    members: [
      {
        name: "Naqib Hishamuddin",
        email: "naqibhishamuddin@gmail.com",
        roleKey: "entity-manager",
      },
      {
        name: "Shafin Athirah",
        email: "shafin@gmail.com",
        roleKey: "entity-manager",
      },
      {
        name: "Tan Sri Lim",
        email: "lim.wei.ming@shell.com.my",
        roleKey: "entity-manager",
      },
      {
        name: "Farah Aminah",
        email: "farah.aminah@shell.com.my",
        roleKey: "entity-viewer",
      },
    ],
    assetCount: 6,
  },

  // Zus Coffee entities
  {
    name: "Zus Coffee HQ",
    entityKey: "zus-coffee-hq",
    description: "Zus Coffee headquarters in Petaling Jaya",
    tenantKey: "zus-coffee",
    members: [
      {
        name: "Naqib Hishamuddin",
        email: "naqibhishamuddin@gmail.com",
        roleKey: "entity-manager",
      },
      {
        name: "Shafin Athirah",
        email: "shafin@gmail.com",
        roleKey: "entity-manager",
      },
      {
        name: "Danish Zul",
        email: "danish@zuscoffee.com",
        roleKey: "entity-manager",
      },
      {
        name: "Amirah Sofea",
        email: "amirah@zuscoffee.com",
        roleKey: "entity-user",
      },
      {
        name: "Hafiz Hamdan",
        email: "hafiz@zuscoffee.com",
        roleKey: "entity-user",
      },
    ],
    assetCount: 3,
  },
  {
    name: "Zus Coffee KLCC",
    entityKey: "zus-coffee-klcc",
    description: "Zus Coffee branch at KLCC",
    tenantKey: "zus-coffee",
    members: [
      {
        name: "Naqib Hishamuddin",
        email: "naqibhishamuddin@gmail.com",
        roleKey: "entity-manager",
      },
      {
        name: "Shafin Athirah",
        email: "shafin@gmail.com",
        roleKey: "entity-manager",
      },
      {
        name: "Amirah Sofea",
        email: "amirah@zuscoffee.com",
        roleKey: "entity-manager",
      },
      {
        name: "Irfan Zahari",
        email: "irfan@zuscoffee.com",
        roleKey: "entity-user",
      },
    ],
    assetCount: 2,
  },
  {
    name: "Zus Coffee Cyberjaya",
    entityKey: "zus-coffee-cyberjaya",
    description: "Zus Coffee branch in Cyberjaya",
    tenantKey: "zus-coffee",
    members: [
      {
        name: "Naqib Hishamuddin",
        email: "naqibhishamuddin@gmail.com",
        roleKey: "entity-manager",
      },
      {
        name: "Shafin Athirah",
        email: "shafin@gmail.com",
        roleKey: "entity-manager",
      },
      {
        name: "Hafiz Hamdan",
        email: "hafiz@zuscoffee.com",
        roleKey: "entity-manager",
      },
      {
        name: "Aisyah Kamila",
        email: "aisyah@zuscoffee.com",
        roleKey: "entity-viewer",
      },
    ],
    assetCount: 2,
  },

  // Kenangan Coffee entities
  {
    name: "Kenangan Coffee Malaysia HQ",
    entityKey: "kenangan-coffee-hq",
    description: "Kenangan Coffee Malaysia headquarters",
    tenantKey: "kenangan-coffee",
    members: [
      {
        name: "Naqib Hishamuddin",
        email: "naqibhishamuddin@gmail.com",
        roleKey: "entity-manager",
      },
      {
        name: "Shafin Athirah",
        email: "shafin@gmail.com",
        roleKey: "entity-manager",
      },
      {
        name: "Muhammad Iqbal",
        email: "iqbal@kenangancoffee.com",
        roleKey: "entity-manager",
      },
      {
        name: "Nadia Husna",
        email: "nadia@kenangancoffee.com",
        roleKey: "entity-user",
      },
    ],
    assetCount: 3,
  },
  {
    name: "Kenangan Coffee Pavilion KL",
    entityKey: "kenangan-pavilion-kl",
    description: "Kenangan Coffee branch at Pavilion KL",
    tenantKey: "kenangan-coffee",
    members: [
      {
        name: "Naqib Hishamuddin",
        email: "naqibhishamuddin@gmail.com",
        roleKey: "entity-manager",
      },
      {
        name: "Shafin Athirah",
        email: "shafin@gmail.com",
        roleKey: "entity-manager",
      },
      {
        name: "Nadia Husna",
        email: "nadia@kenangancoffee.com",
        roleKey: "entity-manager",
      },
      {
        name: "Rizal Razman",
        email: "rizal@kenangancoffee.com",
        roleKey: "entity-user",
      },
    ],
    assetCount: 2,
  },
  {
    name: "Kenangan Coffee Mid Valley",
    entityKey: "kenangan-mid-valley",
    description: "Kenangan Coffee branch at Mid Valley",
    tenantKey: "kenangan-coffee",
    members: [
      {
        name: "Naqib Hishamuddin",
        email: "naqibhishamuddin@gmail.com",
        roleKey: "entity-manager",
      },
      {
        name: "Shafin Athirah",
        email: "shafin@gmail.com",
        roleKey: "entity-manager",
      },
      {
        name: "Muhammad Iqbal",
        email: "iqbal@kenangancoffee.com",
        roleKey: "entity-manager",
      },
      {
        name: "Zara Adriana",
        email: "zara@kenangancoffee.com",
        roleKey: "entity-viewer",
      },
    ],
    assetCount: 2,
  },

  // 8 Ounce Coffee entities
  {
    name: "8 Ounce Bangsar",
    entityKey: "8-ounce-bangsar",
    description: "Artisan coffee shop in Bangsar",
    tenantKey: "8-ounce",
    members: [
      {
        name: "Naqib Hishamuddin",
        email: "naqibhishamuddin@gmail.com",
        roleKey: "entity-manager",
      },
      {
        name: "Shafin Athirah",
        email: "shafin@gmail.com",
        roleKey: "entity-manager",
      },
      {
        name: "Darren Teoh",
        email: "darren@8-ounce.co",
        roleKey: "entity-manager",
      },
      {
        name: "Sarah Lee",
        email: "sarah@8-ounce.co",
        roleKey: "entity-user",
      },
      {
        name: "Alif Iskandar",
        email: "alif@8-ounce.co",
        roleKey: "entity-user",
      },
    ],
    assetCount: 3,
  },
  {
    name: "8 Ounce Damansara Heights",
    entityKey: "8-ounce-damansara",
    description: "Artisan coffee shop in Damansara Heights",
    tenantKey: "8-ounce",
    members: [
      {
        name: "Naqib Hishamuddin",
        email: "naqibhishamuddin@gmail.com",
        roleKey: "entity-manager",
      },
      {
        name: "Shafin Athirah",
        email: "shafin@gmail.com",
        roleKey: "entity-manager",
      },
      {
        name: "Sarah Lee",
        email: "sarah@8-ounce.co",
        roleKey: "entity-manager",
      },
      {
        name: "Erina Wong",
        email: "erina@8-ounce.co",
        roleKey: "entity-viewer",
      },
    ],
    assetCount: 2,
  },
];

// ==================== TENANT USER ASSIGNMENTS ====================

export interface MockTenantUserAssignment {
  email: string;
  tenantKey: string;
  roleKey: string;
}

export const MOCK_TENANT_USER_ASSIGNMENTS: MockTenantUserAssignment[] = [
  // Operation admin users
  {
    email: "naqibhishamuddin@gmail.com",
    tenantKey: "petronas",
    roleKey: "tenant-admin",
  },
  {
    email: "naqibhishamuddin@gmail.com",
    tenantKey: "shell-malaysia",
    roleKey: "tenant-admin",
  },
  {
    email: "naqibhishamuddin@gmail.com",
    tenantKey: "zus-coffee",
    roleKey: "tenant-admin",
  },
  {
    email: "naqibhishamuddin@gmail.com",
    tenantKey: "kenangan-coffee",
    roleKey: "tenant-admin",
  },
  {
    email: "naqibhishamuddin@gmail.com",
    tenantKey: "8-ounce",
    roleKey: "tenant-admin",
  },
  {
    email: "shafin@gmail.com",
    tenantKey: "petronas",
    roleKey: "tenant-admin",
  },
  {
    email: "shafin@gmail.com",
    tenantKey: "shell-malaysia",
    roleKey: "tenant-admin",
  },
  {
    email: "shafin@gmail.com",
    tenantKey: "zus-coffee",
    roleKey: "tenant-admin",
  },
  {
    email: "shafin@gmail.com",
    tenantKey: "kenangan-coffee",
    roleKey: "tenant-admin",
  },
  {
    email: "shafin@gmail.com",
    tenantKey: "8-ounce",
    roleKey: "tenant-admin",
  },
  // Petronas users
  {
    email: "ahmad.ibrahim@petronas.com.my",
    tenantKey: "petronas",
    roleKey: "tenant-admin",
  },
  {
    email: "siti.nurhaliza@petronas.com.my",
    tenantKey: "petronas",
    roleKey: "tenant-user",
  },
  {
    email: "muhyiddin@petronas.com.my",
    tenantKey: "petronas",
    roleKey: "tenant-user",
  },
  {
    email: "khairul.azman@petronas.com.my",
    tenantKey: "petronas",
    roleKey: "tenant-user",
  },
  // Shell Malaysia users
  {
    email: "lim.wei.ming@shell.com.my",
    tenantKey: "shell-malaysia",
    roleKey: "tenant-admin",
  },
  {
    email: "nurul.izzah@shell.com.my",
    tenantKey: "shell-malaysia",
    roleKey: "tenant-user",
  },
  {
    email: "farah.aminah@shell.com.my",
    tenantKey: "shell-malaysia",
    roleKey: "tenant-viewer",
  },
  // Zus Coffee users
  {
    email: "danish@zuscoffee.com",
    tenantKey: "zus-coffee",
    roleKey: "tenant-admin",
  },
  {
    email: "amirah@zuscoffee.com",
    tenantKey: "zus-coffee",
    roleKey: "tenant-user",
  },
  {
    email: "hafiz@zuscoffee.com",
    tenantKey: "zus-coffee",
    roleKey: "tenant-user",
  },
  {
    email: "irfan@zuscoffee.com",
    tenantKey: "zus-coffee",
    roleKey: "tenant-user",
  },
  {
    email: "aisyah@zuscoffee.com",
    tenantKey: "zus-coffee",
    roleKey: "tenant-viewer",
  },
  // Kenangan Coffee users
  {
    email: "iqbal@kenangancoffee.com",
    tenantKey: "kenangan-coffee",
    roleKey: "tenant-admin",
  },
  {
    email: "nadia@kenangancoffee.com",
    tenantKey: "kenangan-coffee",
    roleKey: "tenant-user",
  },
  {
    email: "rizal@kenangancoffee.com",
    tenantKey: "kenangan-coffee",
    roleKey: "tenant-user",
  },
  {
    email: "zara@kenangancoffee.com",
    tenantKey: "kenangan-coffee",
    roleKey: "tenant-viewer",
  },
  // 8 Ounce Coffee users
  {
    email: "darren@8-ounce.co",
    tenantKey: "8-ounce",
    roleKey: "tenant-admin",
  },
  {
    email: "sarah@8-ounce.co",
    tenantKey: "8-ounce",
    roleKey: "tenant-user",
  },
  {
    email: "alif@8-ounce.co",
    tenantKey: "8-ounce",
    roleKey: "tenant-user",
  },
  {
    email: "erina@8-ounce.co",
    tenantKey: "8-ounce",
    roleKey: "tenant-viewer",
  },
];

// ==================== ASSETS ====================

export const MOCK_ASSETS: MockAsset[] = [
  // Petronas Twin Towers assets
  {
    name: "KLCC Tower 1 Blueprint",
    description: "Architectural blueprint for Tower 1",
    entityKey: "petronas-twin-towers",
  },
  {
    name: "KLCC Tower 2 Blueprint",
    description: "Architectural blueprint for Tower 2",
    entityKey: "petronas-twin-towers",
  },
  {
    name: "Safety Protocol Document",
    description: "Emergency safety procedures and protocols",
    entityKey: "petronas-twin-towers",
  },
  {
    name: "Maintenance Schedule 2026",
    description: "Annual maintenance schedule for both towers",
    entityKey: "petronas-twin-towers",
  },
  {
    name: "Building Management System Manual",
    description: "BMS operation and maintenance manual",
    entityKey: "petronas-twin-towers",
  },

  // Petronas Refinery Melaka assets
  {
    name: "Refinery Process Flow Diagram",
    description: "Complete process flow diagram for oil refining",
    entityKey: "petronas-refinery-melaka",
  },
  {
    name: "Safety Data Sheets Collection",
    description: "Chemical safety data sheets for all materials",
    entityKey: "petronas-refinery-melaka",
  },
  {
    name: "Equipment Maintenance Log",
    description: "Equipment maintenance and inspection records",
    entityKey: "petronas-refinery-melaka",
  },
  {
    name: "Environmental Compliance Report",
    description: "Environmental compliance and monitoring report",
    entityKey: "petronas-refinery-melaka",
  },
  {
    name: "Production Quality Standards",
    description: "Quality control standards and procedures",
    entityKey: "petronas-refinery-melaka",
  },

  // Petronas Gas Berhad assets
  {
    name: "Gas Pipeline Network Map",
    description: "Complete network map of gas pipeline infrastructure",
    entityKey: "petronas-gas",
  },
  {
    name: "LNG Terminal Operations Manual",
    description: "Operational procedures for LNG terminals",
    entityKey: "petronas-gas",
  },
  {
    name: "Gas Quality Specifications",
    description: "Gas quality standards and testing procedures",
    entityKey: "petronas-gas",
  },
  {
    name: "Emergency Response Plan",
    description: "Emergency response procedures and contact list",
    entityKey: "petronas-gas",
  },
  {
    name: "Annual Production Report 2025",
    description: "Comprehensive annual production report",
    entityKey: "petronas-gas",
  },

  // Shell Malaysia HQ assets
  {
    name: "Corporate Identity Guidelines",
    description: "Brand identity and usage guidelines",
    entityKey: "shell-malaysia-hq",
  },
  {
    name: "HR Policy Handbook",
    description: "Human resources policies and procedures",
    entityKey: "shell-malaysia-hq",
  },
  {
    name: "IT Infrastructure Documentation",
    description: "IT systems and network infrastructure documentation",
    entityKey: "shell-malaysia-hq",
  },
  {
    name: "Financial Reporting Template",
    description: "Standard templates for financial reporting",
    entityKey: "shell-malaysia-hq",
  },
  {
    name: "Office Building Floor Plans",
    description: "Floor plans and facility layout",
    entityKey: "shell-malaysia-hq",
  },

  // Shell Retail Network assets
  {
    name: "Station Operations Manual",
    description: "Standard operating procedures for petrol stations",
    entityKey: "shell-retail-network",
  },
  {
    name: "Fuel Pump Maintenance Guide",
    description: "Maintenance procedures for fuel dispensers",
    entityKey: "shell-retail-network",
  },
  {
    name: "Customer Service Standards",
    description: "Customer service guidelines and standards",
    entityKey: "shell-retail-network",
  },
  {
    name: "Safety and Fire Prevention Manual",
    description: "Safety procedures and fire prevention guidelines",
    entityKey: "shell-retail-network",
  },
  {
    name: "Station Locations Database",
    description: "Database of all station locations and details",
    entityKey: "shell-retail-network",
  },

  // Zus Coffee HQ assets
  {
    name: "Corporate Brand Guidelines",
    description: "Brand identity and marketing guidelines",
    entityKey: "zus-coffee-hq",
  },
  {
    name: "Standard Operating Procedures",
    description: "Company-wide standard operating procedures",
    entityKey: "zus-coffee-hq",
  },
  {
    name: "Supplier Contracts Collection",
    description: "Contracts and agreements with suppliers",
    entityKey: "zus-coffee-hq",
  },
  {
    name: "Recipe Database",
    description: "Standardized coffee recipes and preparation methods",
    entityKey: "zus-coffee-hq",
  },
  {
    name: "Training Materials Package",
    description: "Employee training materials and resources",
    entityKey: "zus-coffee-hq",
  },

  // Zus Coffee KLCC assets
  {
    name: "Store Layout Plan",
    description: "Floor plan and seating arrangement",
    entityKey: "zus-coffee-klcc",
  },
  {
    name: "Equipment Inventory List",
    description: "Complete inventory of all equipment",
    entityKey: "zus-coffee-klcc",
  },
  {
    name: "Staff Schedule Template",
    description: "Weekly staff scheduling template",
    entityKey: "zus-coffee-klcc",
  },
  {
    name: "Opening and Closing Checklist",
    description: "Daily opening and closing procedures",
    entityKey: "zus-coffee-klcc",
  },
  {
    name: "Customer Feedback Reports",
    description: "Monthly customer feedback compilation",
    entityKey: "zus-coffee-klcc",
  },

  // Zus Coffee Cyberjaya assets
  {
    name: "Store Operations Manual",
    description: "Day-to-day operations manual for staff",
    entityKey: "zus-coffee-cyberjaya",
  },
  {
    name: "Equipment Maintenance Log",
    description: "Equipment maintenance and repair log",
    entityKey: "zus-coffee-cyberjaya",
  },
  {
    name: "Inventory Management System",
    description: "Inventory tracking and ordering procedures",
    entityKey: "zus-coffee-cyberjaya",
  },
  {
    name: "Cash Handling Procedures",
    description: "Cash management and security procedures",
    entityKey: "zus-coffee-cyberjaya",
  },
  {
    name: "Health and Safety Guidelines",
    description: "Food safety and workplace safety guidelines",
    entityKey: "zus-coffee-cyberjaya",
  },

  // Kenangan Coffee Malaysia HQ assets
  {
    name: "Franchise Agreement Template",
    description: "Standard franchise agreement documents",
    entityKey: "kenangan-coffee-hq",
  },
  {
    name: "Coffee Sourcing Manual",
    description: "Coffee bean sourcing and quality standards",
    entityKey: "kenangan-coffee-hq",
  },
  {
    name: "Marketing Campaign Materials",
    description: "Marketing and promotional materials library",
    entityKey: "kenangan-coffee-hq",
  },
  {
    name: "Store Design Guidelines",
    description: "Store interior and exterior design standards",
    entityKey: "kenangan-coffee-hq",
  },
  {
    name: "Financial Performance Dashboard",
    description: "KPI tracking and financial metrics",
    entityKey: "kenangan-coffee-hq",
  },

  // Kenangan Coffee Pavilion KL assets
  {
    name: "Menu Price List",
    description: "Current menu items and pricing",
    entityKey: "kenangan-pavilion-kl",
  },
  {
    name: "Pavilion Mall Lease Agreement",
    description: "Lease agreement with Pavilion KL management",
    entityKey: "kenangan-pavilion-kl",
  },
  {
    name: "Staff Training Records",
    description: "Employee training completion records",
    entityKey: "kenangan-pavilion-kl",
  },
  {
    name: "Point of Sale System Manual",
    description: "POS system operation guide",
    entityKey: "kenangan-pavilion-kl",
  },
  {
    name: "Daily Sales Reports Archive",
    description: "Historical daily sales data",
    entityKey: "kenangan-pavilion-kl",
  },

  // Kenangan Coffee Mid Valley assets
  {
    name: "Store Opening Checklist",
    description: "Comprehensive store opening procedures",
    entityKey: "kenangan-mid-valley",
  },
  {
    name: "Product Quality Standards",
    description: "Quality control standards for all products",
    entityKey: "kenangan-mid-valley",
  },
  {
    name: "Supplier Contact Directory",
    description: "Contact information for all suppliers",
    entityKey: "kenangan-mid-valley",
  },
  {
    name: "Waste Management Procedures",
    description: "Waste disposal and recycling guidelines",
    entityKey: "kenangan-mid-valley",
  },
  {
    name: "Customer Loyalty Program Data",
    description: "Customer loyalty program information",
    entityKey: "kenangan-mid-valley",
  },

  // 8 Ounce Bangsar assets
  {
    name: "Artisan Coffee Brewing Guide",
    description: "Specialty coffee brewing techniques and methods",
    entityKey: "8-ounce-bangsar",
  },
  {
    name: "Espresso Machine Manual",
    description: "Operation and maintenance manual for espresso machines",
    entityKey: "8-ounce-bangsar",
  },
  {
    name: "Coffee Bean Inventory",
    description: "Current inventory of specialty coffee beans",
    entityKey: "8-ounce-bangsar",
  },
  {
    name: "Latte Art Tutorial Videos",
    description: "Training videos for latte art techniques",
    entityKey: "8-ounce-bangsar",
  },
  {
    name: "Store Playlist Collection",
    description: "Curated music playlists for ambiance",
    entityKey: "8-ounce-bangsar",
  },

  // 8 Ounce Damansara Heights assets
  {
    name: "Coffee Tasting Notes",
    description: "Tasting notes and profiles for all coffee varieties",
    entityKey: "8-ounce-damansara",
  },
  {
    name: "Store Renovation Plans",
    description: "Plans for upcoming store renovation",
    entityKey: "8-ounce-damansara",
  },
  {
    name: "Barista Training Certification",
    description: "Barista training and certification program",
    entityKey: "8-ounce-damansara",
  },
  {
    name: "Customer Preferences Database",
    description: "Regular customer preferences and orders",
    entityKey: "8-ounce-damansara",
  },
  {
    name: "Equipment Calibration Records",
    description: "Equipment calibration and testing records",
    entityKey: "8-ounce-damansara",
  },
];
