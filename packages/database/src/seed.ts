import { PrismaPg } from "@prisma/adapter-pg";
import {
  API_PERMISSIONS,
  USER_STATUS,
  ENTITY_USER_STATUS,
  SUBSCRIPTION_PLAN_STATUS,
  FEATURE_STATUS,
  PERMISSION_STATUS,
  OPERATION_ROLE_STATUS,
  OPERATION_USER_STATUS,
  TENANT_STATUS,
  ENTITY_STATUS,
  TENANT_SUBSCRIPTION_STATUS,
  TENANT_ROLE_STATUS,
  ENTITY_ROLE_STATUS,
  TENANT_USER_STATUS,
  TENANT_FEATURE_STATUS,
  ENTITY_FEATURE_STATUS,
} from "@digital-asset/constant";
import fs from "fs";
import path from "path";
import {
  PrismaClient,
  type Permission,
  type Feature,
  type SubscriptionPlan,
  type Tenant,
  type Entity,
  type User,
  type OperationRole,
  type TenantRole,
  type EntityRole,
  type EntityUser,
} from "../prisma/generated/prisma/client";
import dayjs from "dayjs";
import {
  MOCK_SUBSCRIPTION_PLANS,
  MOCK_FEATURES,
  MOCK_OPERATION_ROLES,
  MOCK_TENANT_ROLES,
  MOCK_ENTITY_ROLES,
  MOCK_OPERATION_USERS,
  MOCK_TENANTS,
  MOCK_ENTITIES,
  MOCK_TENANT_USER_ASSIGNMENTS,
  MOCK_ASSETS,
} from "./mock-data";

const DATABASE_URL = Bun.env["DATABASE_URL"] ?? "";
const S3_ENDPOINT = Bun.env["S3_ENDPOINT"] ?? "";
const S3_PUBLIC_BUCKET = Bun.env["S3_PUBLIC_BUCKET"] ?? "";
const S3_ACCESS_KEY_ID = Bun.env["S3_ACCESS_KEY_ID"] ?? "";
const S3_SECRET_ACCESS_KEY = Bun.env["S3_SECRET_ACCESS_KEY"] ?? "";

const s3 = new Bun.S3Client({
  accessKeyId: S3_ACCESS_KEY_ID,
  secretAccessKey: S3_SECRET_ACCESS_KEY,
  endpoint: S3_ENDPOINT,
  bucket: S3_PUBLIC_BUCKET,
});

const adapter = new PrismaPg({ connectionString: DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const uploadImageToS3 = async (filePath: string, folder: string) => {
  const fileName = path.basename(filePath);
  const fileKey = `${folder}/${Bun.randomUUIDv7()}.webp`;
  const fileData = fs.readFileSync(filePath);
  const stats = fs.statSync(filePath);

  const presignedUrl = s3.presign(fileKey, {
    method: "PUT",
    acl: "public-read",
  });

  const res = await fetch(presignedUrl, {
    method: "PUT",
    body: fileData,
  });

  if (!res.ok) {
    throw new Error(`Failed to upload file to S3: ${res.statusText}`);
  }

  return { fileKey, fileName, fileSize: stats.size };
};

const uploadAttachment = async (
  localFilePath: string,
  folder: string,
  mimeType: string,
) => {
  const { fileKey, fileName, fileSize } = await uploadImageToS3(
    localFilePath,
    folder,
  );

  const attachment = await prisma.attachment.create({
    data: {
      id: Bun.randomUUIDv7(),
      fileKey,
      fileName,
      fileSize,
      mimeType,
      isPublic: true,
      createdBy: "seed-script",
    },
  });

  console.log("✅ Attachment uploaded:", attachment.fileName);
  return attachment;
};

// Upload tenant logo based on tenant key
const uploadTenantLogo = async (tenantKey: string) => {
  const tenantLogoMap: Record<string, { file: string; mimeType: string }> = {
    petronas: { file: "petronas.webp", mimeType: "image/webp" },
    "shell-malaysia": { file: "shell.png", mimeType: "image/png" },
    "zus-coffee": { file: "zus.jpg", mimeType: "image/jpeg" },
    "kenangan-coffee": { file: "kenangan.png", mimeType: "image/png" },
    "8-ounce": { file: "8ounce.png", mimeType: "image/png" },
  };

  const logoInfo = tenantLogoMap[tenantKey];
  if (!logoInfo) {
    throw new Error(`No logo found for tenant: ${tenantKey}`);
  }

  const localFilePath = path.join(
    import.meta.dir,
    "assets",
    "tenants",
    logoInfo.file,
  );
  return uploadAttachment(localFilePath, "tenants", logoInfo.mimeType);
};

// Upload entity logo based on tenant key (entities use company branding)
const uploadEntityLogo = async (tenantKey: string) => {
  const entityLogoMap: Record<string, { file: string; mimeType: string }> = {
    petronas: { file: "petronas.png", mimeType: "image/png" },
    "shell-malaysia": { file: "shell.jpg", mimeType: "image/jpeg" },
    "zus-coffee": { file: "zus.jpg", mimeType: "image/jpeg" },
    "kenangan-coffee": { file: "kenangan.jpg", mimeType: "image/jpeg" },
    "8-ounce": { file: "8ounce.jpg", mimeType: "image/jpeg" },
  };

  const logoInfo = entityLogoMap[tenantKey];
  if (!logoInfo) {
    throw new Error(`No logo found for entity tenant: ${tenantKey}`);
  }

  const localFilePath = path.join(
    import.meta.dir,
    "assets",
    "entities",
    logoInfo.file,
  );
  return uploadAttachment(localFilePath, "entities", logoInfo.mimeType);
};

// Upload user avatar (same for all users)
const uploadUserAvatar = async () => {
  const localFilePath = path.join(import.meta.dir, "assets", "avatar.jpg");
  return uploadAttachment(localFilePath, "avatars", "image/jpeg");
};

// Upload generic feature icon
const uploadFeatureIcon = async () => {
  const localFilePath = path.join(import.meta.dir, "logo.webp");
  return uploadAttachment(localFilePath, "features", "image/webp");
};

// Create subscription plans
const createSubscriptionPlans = async (
  features: Feature[],
  permissions: Permission[],
): Promise<SubscriptionPlan[]> => {
  const subscriptionPlans = await Promise.all(
    MOCK_SUBSCRIPTION_PLANS.map((plan) =>
      prisma.subscriptionPlan.upsert({
        where: { planKey: plan.planKey },
        update: {},
        create: {
          id: Bun.randomUUIDv7(),
          name: plan.name,
          planKey: plan.planKey,
          description: plan.description,
          price: plan.price,
          status: SUBSCRIPTION_PLAN_STATUS.ACTIVE,
          createdBy: "seed-script",
        },
      }),
    ),
  );

  // Link features to subscription plans
  // Starter: 3 features, Professional: 6 features, Enterprise: all features
  const planFeatureMap: Record<string, number> = {
    starter: 3,
    professional: 6,
    enterprise: features.length,
  };

  for (const plan of subscriptionPlans) {
    const featureCount = planFeatureMap[plan.planKey] || features.length;
    const planFeatures = features.slice(0, featureCount);

    for (const feature of planFeatures) {
      const subscriptionPlanFeature =
        await prisma.subscriptionPlanFeature.upsert({
          where: {
            subscriptionPlanId_featureId: {
              subscriptionPlanId: plan.id,
              featureId: feature.id,
            },
          },
          update: {},
          create: {
            id: Bun.randomUUIDv7(),
            subscriptionPlanId: plan.id,
            featureId: feature.id,
            createdBy: "seed-script",
          },
        });

      // Link permissions to subscription plan features based on scope
      const featurePermissions = permissions.filter(
        (p) =>
          p.featureId === feature.id &&
          (p.scope === "TENANT" || p.scope === "ENTITY"),
      );

      await Promise.all(
        featurePermissions.map((permission) =>
          prisma.subscriptionPlanFeaturePermission.upsert({
            where: {
              subscriptionPlanFeatureId_permissionId: {
                subscriptionPlanFeatureId: subscriptionPlanFeature.id,
                permissionId: permission.id,
              },
            },
            update: {},
            create: {
              id: Bun.randomUUIDv7(),
              subscriptionPlanFeatureId: subscriptionPlanFeature.id,
              permissionId: permission.id,
              createdBy: "seed-script",
            },
          }),
        ),
      );
    }
  }

  console.log(
    `✅ ${subscriptionPlans.length.toString()} subscription plans created with features and permissions`,
  );
  return subscriptionPlans;
};

// Create features
const createFeatures = async (): Promise<Feature[]> => {
  const features = await Promise.all(
    MOCK_FEATURES.map(async (feature) => {
      const attachment = await uploadFeatureIcon();
      return prisma.feature.upsert({
        where: { featureKey: feature.featureKey },
        update: {},
        create: {
          id: Bun.randomUUIDv7(),
          name: feature.name,
          featureKey: feature.featureKey,
          description: feature.description,
          status: FEATURE_STATUS.ACTIVE,
          attachmentId: attachment.id,
          createdBy: "seed-script",
        },
      });
    }),
  );

  console.log(
    `✅ ${features.length.toString()} features created with individual icons`,
  );
  return features;
};

// Create permissions for all scopes
const createPermissions = async (features: Feature[]) => {
  const permissionKeys = Object.values(API_PERMISSIONS);
  const scopes = ["OPERATION", "TENANT", "ENTITY"] as const;

  const allPermissions: Permission[] = [];

  // Helper function to generate description based on action and resource
  const generateDescription = (
    action: string,
    resource: string,
    scope: (typeof scopes)[number],
  ): string => {
    const scopeContext = {
      OPERATION: "system-wide",
      TENANT: "tenant-level",
      ENTITY: "entity-level",
    }[scope];

    const actionDescriptions: Record<string, string> = {
      create: `Create new ${resource} at ${scopeContext}`,
      update: `Update existing ${resource} at ${scopeContext}`,
      delete: `Delete ${resource} at ${scopeContext}`,
      list: `View list of ${resource} at ${scopeContext}`,
      details: `View detailed information of ${resource} at ${scopeContext}`,
      options: `Get available options for ${resource} at ${scopeContext}`,
      dashboard: `Access ${resource} at ${scopeContext}`,
    };

    return (
      actionDescriptions[action] || `Manage ${resource} at ${scopeContext}`
    );
  };

  for (const scope of scopes) {
    const permissions = await Promise.all(
      permissionKeys.map((key) => {
        const parts = key.split("-");
        const actions = [
          "create",
          "update",
          "delete",
          "list",
          "details",
          "options",
        ];

        const actionIndex = parts.findIndex((part) => actions.includes(part));
        const formattedParts = [...parts];

        let action = "";
        if (actionIndex > 0) {
          const foundAction = formattedParts.splice(actionIndex, 1)[0];
          if (foundAction) {
            action = foundAction;
            formattedParts.unshift(foundAction);
          }
        }

        const name = formattedParts
          .join(" ")
          .replaceAll(/\b\w/g, (c) => c.toUpperCase());

        // Extract resource name for description
        const resourceParts = parts.filter((p) => !actions.includes(p));
        const resource = resourceParts.join(" ");

        // Generate description
        const description = generateDescription(
          action || parts[0] || "",
          resource,
          scope,
        );

        let featureId: string | undefined;

        if (scope !== "OPERATION") {
          if (key.includes("dashboard")) {
            featureId = features.find((f) => f.featureKey === "dashboard")?.id;
          } else if (key.includes("user")) {
            featureId = features.find(
              (f) => f.featureKey === "user-management",
            )?.id;
          } else if (key.includes("tenant")) {
            featureId = features.find(
              (f) => f.featureKey === "tenant-management",
            )?.id;
          } else if (key.includes("entity")) {
            featureId = features.find(
              (f) => f.featureKey === "entity-management",
            )?.id;
          } else if (key.includes("feature")) {
            featureId = features.find(
              (f) => f.featureKey === "feature-management",
            )?.id;
          } else if (key.includes("subscription")) {
            featureId = features.find(
              (f) => f.featureKey === "subscription-management",
            )?.id;
          } else if (key.includes("role")) {
            featureId = features.find(
              (f) => f.featureKey === "role-management",
            )?.id;
          } else if (key.includes("permission")) {
            featureId = features.find(
              (f) => f.featureKey === "permission-management",
            )?.id;
          } else if (key.includes("report")) {
            featureId = features.find((f) => f.featureKey === "reporting")?.id;
          }
        }

        return prisma.permission.upsert({
          where: { permissionKey: `${scope.toLowerCase()}-${key}` },
          update: {},
          create: {
            id: Bun.randomUUIDv7(),
            name: name,
            permissionKey: `${scope.toLowerCase()}-${key}`,
            description: description,
            ...(featureId && { featureId }),
            scope: scope,
            status: PERMISSION_STATUS.ACTIVE,
            createdBy: "seed-script",
          },
        });
      }),
    );

    allPermissions.push(...permissions);
  }

  console.log(
    `✅ ${allPermissions.length.toString()} permissions created across all scopes`,
  );
  return allPermissions;
};

// Create operation roles
const createOperationRoles = async (permissions: Permission[]) => {
  const operationPermissions = permissions.filter(
    (p) => p.scope === "OPERATION",
  );

  const roles = await Promise.all(
    MOCK_OPERATION_ROLES.map((role) =>
      prisma.operationRole.upsert({
        where: { roleKey: role.roleKey },
        update: {},
        create: {
          id: Bun.randomUUIDv7(),
          name: role.name,
          roleKey: role.roleKey,
          description: role.description,
          status: OPERATION_ROLE_STATUS.ACTIVE,
          createdBy: "seed-script",
        },
      }),
    ),
  );

  // Assign all permissions to super admin, subset to others
  for (const role of roles) {
    let rolePermissions = operationPermissions;

    if (role.roleKey === "admin") {
      // Admin gets most permissions except some sensitive ones
      rolePermissions = operationPermissions.filter(
        (p) =>
          !p.permissionKey.includes("delete") ||
          p.permissionKey.includes("user"),
      );
    } else if (role.roleKey === "manager") {
      // Manager gets read and update permissions
      rolePermissions = operationPermissions.filter(
        (p) =>
          p.permissionKey.includes("list") ||
          p.permissionKey.includes("details") ||
          p.permissionKey.includes("options") ||
          p.permissionKey.includes("dashboard"),
      );
    }

    await Promise.all(
      rolePermissions.map((permission) =>
        prisma.operationRolePermission.upsert({
          where: {
            roleId_permissionId: {
              roleId: role.id,
              permissionId: permission.id,
            },
          },
          update: {},
          create: {
            id: Bun.randomUUIDv7(),
            roleId: role.id,
            permissionId: permission.id,
            createdBy: "seed-script",
          },
        }),
      ),
    );
  }

  console.log(
    `✅ ${roles.length.toString()} operation roles created with permissions`,
  );
  return roles;
};

// Create tenants
const createTenants = async (): Promise<Tenant[]> => {
  const tenants = await Promise.all(
    MOCK_TENANTS.map(async (tenant) => {
      const attachment = await uploadTenantLogo(tenant.tenantKey);
      return prisma.tenant.upsert({
        where: { tenantKey: tenant.tenantKey },
        update: {},
        create: {
          id: Bun.randomUUIDv7(),
          name: tenant.name,
          tenantKey: tenant.tenantKey,
          description: tenant.description,
          status: TENANT_STATUS.ACTIVE,
          attachmentId: attachment.id,
          createdBy: "seed-script",
        },
      });
    }),
  );

  console.log(
    `✅ ${tenants.length.toString()} tenants created with individual logos`,
  );
  return tenants;
};

// Create entities for each tenant with members, roles, permissions, and assets
const createEntitiesWithMembers = async (
  tenants: Tenant[],
  permissions: Permission[],
): Promise<{
  entities: Entity[];
  entityRoles: EntityRole[];
  entityUsers: EntityUser[];
  entityAssets: number;
}> => {
  const entityPermissions = permissions.filter((p) => p.scope === "ENTITY");
  const roleData = MOCK_ENTITY_ROLES.map((mockRole) => ({
    name: mockRole.name,
    roleKey: mockRole.roleKey,
    description: mockRole.description,
    permissions:
      mockRole.roleKey === "entity-manager"
        ? entityPermissions // All permissions
        : mockRole.roleKey === "entity-user"
          ? entityPermissions.filter(
              (p) =>
                !p.permissionKey.includes("delete") &&
                !p.permissionKey.includes("permission"),
            )
          : entityPermissions.filter(
              (p) =>
                p.permissionKey.includes("list") ||
                p.permissionKey.includes("details") ||
                p.permissionKey.includes("dashboard"),
            ),
  }));

  const allEntities: Entity[] = [];
  const allEntityRoles: EntityRole[] = [];
  const allEntityUsers: EntityUser[] = [];
  let totalAssets = 0;

  // Create users map for entity members
  const usersMap = new Map<string, User>();

  for (const entityInfo of MOCK_ENTITIES) {
    const tenant = tenants.find((t) => t.tenantKey === entityInfo.tenantKey);
    if (!tenant) throw new Error(`Tenant not found: ${entityInfo.tenantKey}`);

    // 1. Create entity logo
    const logo = await uploadEntityLogo(entityInfo.tenantKey);
    const entity = await prisma.entity.upsert({
      where: { entityKey: entityInfo.entityKey },
      update: {},
      create: {
        id: Bun.randomUUIDv7(),
        name: entityInfo.name,
        entityKey: entityInfo.entityKey,
        description: entityInfo.description,
        tenantId: tenant.id,
        status: ENTITY_STATUS.ACTIVE,
        attachmentId: logo.id,
        createdBy: "seed-script",
      },
    });
    allEntities.push(entity);

    // 2. Create assets for this entity
    const entityMockAssets = MOCK_ASSETS.filter(
      (asset) => asset.entityKey === entityInfo.entityKey,
    );
    for (const mockAsset of entityMockAssets) {
      await prisma.asset.create({
        data: {
          id: Bun.randomUUIDv7(),
          name: mockAsset.name,
          description: mockAsset.description,
          entityId: entity.id,
          status: "ACTIVE",
          metadata: {},
          createdBy: "seed-script",
        },
      });
      totalAssets++;
    }

    // 3. Create entity roles with permissions
    const entityRoles: EntityRole[] = [];
    for (const role of roleData) {
      const createdRole = await prisma.entityRole.upsert({
        where: {
          entityId_roleKey: {
            entityId: entity.id,
            roleKey: role.roleKey,
          },
        },
        update: {},
        create: {
          id: Bun.randomUUIDv7(),
          entityId: entity.id,
          name: role.name,
          roleKey: role.roleKey,
          description: role.description,
          status: ENTITY_ROLE_STATUS.ACTIVE,
          createdBy: "seed-script",
        },
      });
      entityRoles.push(createdRole);

      // Assign permissions to role
      await Promise.all(
        role.permissions.map((permission) =>
          prisma.entityRolePermission.upsert({
            where: {
              roleId_permissionId: {
                roleId: createdRole.id,
                permissionId: permission.id,
              },
            },
            update: {},
            create: {
              id: Bun.randomUUIDv7(),
              roleId: createdRole.id,
              permissionId: permission.id,
              createdBy: "seed-script",
            },
          }),
        ),
      );
    }
    allEntityRoles.push(...entityRoles);

    // 4. Create entity members (users) and assign roles
    for (const memberInfo of entityInfo.members) {
      // Get or create user
      let user = usersMap.get(memberInfo.email);
      if (!user) {
        user = await createUser(
          { name: memberInfo.name, email: memberInfo.email },
          true,
        );
        usersMap.set(memberInfo.email, user);
      }

      // Find the appropriate role
      const role = entityRoles.find((r) => r.roleKey === memberInfo.roleKey);
      if (!role) {
        throw new Error(
          `Role not found: ${memberInfo.roleKey} for entity ${entity.entityKey}`,
        );
      }

      // Assign user to entity with role
      const entityUser = await prisma.entityUser.upsert({
        where: {
          userId_entityId: {
            userId: user.id,
            entityId: entity.id,
          },
        },
        update: {},
        create: {
          id: Bun.randomUUIDv7(),
          userId: user.id,
          entityId: entity.id,
          roleId: role.id,
          status: ENTITY_USER_STATUS.ACTIVE,
          createdBy: "seed-script",
        },
      });
      allEntityUsers.push(entityUser);
    }

    // 5. Selectively assign features to entity (only from tenant's available features)
    // Get tenant's available features
    const tenantFeatures = await prisma.tenantFeature.findMany({
      where: {
        tenantId: tenant.id,
        deletedAt: null,
        status: TENANT_FEATURE_STATUS.ACTIVE,
      },
      include: {
        feature: true,
      },
    });

    // For demo: Enable only subset of features on each entity
    // First entity gets all features, second gets 60%, third gets 40%, etc.
    const entityIndex = allEntities.length;
    const enabledFeaturesCount = Math.max(
      2,
      Math.ceil(tenantFeatures.length * (1 - entityIndex * 0.2)),
    );
    const enabledTenantFeatures = tenantFeatures.slice(0, enabledFeaturesCount);

    const entityFeatures = await Promise.all(
      enabledTenantFeatures.map((tenantFeature) =>
        prisma.entityFeature.upsert({
          where: {
            entityId_featureId: {
              entityId: entity.id,
              featureId: tenantFeature.featureId,
            },
          },
          update: {},
          create: {
            id: Bun.randomUUIDv7(),
            entityId: entity.id,
            featureId: tenantFeature.featureId,
            status: ENTITY_FEATURE_STATUS.ACTIVE,
            createdBy: "seed-script",
          },
        }),
      ),
    );

    // 6. Create entity feature permissions
    for (const entityFeature of entityFeatures) {
      const featurePermissions = entityPermissions.filter(
        (p) => p.featureId === entityFeature.featureId,
      );

      await Promise.all(
        featurePermissions.map((permission) =>
          prisma.entityFeaturePermission.upsert({
            where: {
              entityFeatureId_permissionId: {
                entityFeatureId: entityFeature.id,
                permissionId: permission.id,
              },
            },
            update: {},
            create: {
              id: Bun.randomUUIDv7(),
              entityFeatureId: entityFeature.id,
              permissionId: permission.id,
              createdBy: "seed-script",
            },
          }),
        ),
      );
    }

    console.log(
      `✅ Entity created: ${entity.name} (${entityMockAssets.length.toString()} assets, ${entityInfo.members.length.toString()} members, ${entityRoles.length.toString()} roles)`,
    );
  }

  console.log(
    `✅ ${allEntities.length.toString()} entities created with ${totalAssets.toString()} total assets`,
  );
  console.log(
    `✅ ${allEntityRoles.length.toString()} entity roles created with permissions`,
  );
  console.log(
    `✅ ${allEntityUsers.length.toString()} entity user assignments created`,
  );

  return {
    entities: allEntities,
    entityRoles: allEntityRoles,
    entityUsers: allEntityUsers,
    entityAssets: totalAssets,
  };
};

// Create tenant subscriptions
const createTenantSubscriptions = async (
  tenants: Tenant[],
  subscriptionPlans: SubscriptionPlan[],
) => {
  const subscriptions = await Promise.all(
    tenants.map((tenant, index) => {
      // Assign different plans to different tenants
      const planIndex = index % subscriptionPlans.length;
      const plan = subscriptionPlans[planIndex];

      if (!plan) {
        throw new Error(
          `Subscription plan not found at index ${planIndex.toString()}`,
        );
      }

      return prisma.tenantSubscription.upsert({
        where: { tenantId: tenant.id },
        update: {},
        create: {
          id: Bun.randomUUIDv7(),
          tenantId: tenant.id,
          subscriptionPlanId: plan.id,
          status: TENANT_SUBSCRIPTION_STATUS.ACTIVE,
          startDate: new Date(),
          endDate: dayjs().add(1, "year").toDate(),
          createdBy: "seed-script",
        },
      });
    }),
  );

  console.log(
    `✅ ${subscriptions.length.toString()} tenant subscriptions created`,
  );
  return subscriptions;
};

// Create tenant roles
const createTenantRoles = async (
  tenants: Tenant[],
  permissions: Permission[],
) => {
  const tenantPermissions = permissions.filter((p) => p.scope === "TENANT");
  const allTenantRoles: TenantRole[] = [];

  for (const tenant of tenants) {
    const roles = await Promise.all(
      MOCK_TENANT_ROLES.map((role) =>
        prisma.tenantRole.upsert({
          where: {
            tenantId_roleKey: {
              tenantId: tenant.id,
              roleKey: role.roleKey,
            },
          },
          update: {},
          create: {
            id: Bun.randomUUIDv7(),
            tenantId: tenant.id,
            name: role.name,
            roleKey: role.roleKey,
            description: role.description,
            status: TENANT_ROLE_STATUS.ACTIVE,
            createdBy: "seed-script",
          },
        }),
      ),
    );

    // Assign permissions to roles
    for (const role of roles) {
      let rolePermissions = tenantPermissions;

      if (role.roleKey === "tenant-user") {
        rolePermissions = tenantPermissions.filter(
          (p) =>
            !p.permissionKey.includes("delete") &&
            !p.permissionKey.includes("permission"),
        );
      } else if (role.roleKey === "tenant-viewer") {
        rolePermissions = tenantPermissions.filter(
          (p) =>
            p.permissionKey.includes("list") ||
            p.permissionKey.includes("details") ||
            p.permissionKey.includes("dashboard"),
        );
      }

      await Promise.all(
        rolePermissions.map((permission) =>
          prisma.tenantRolePermission.upsert({
            where: {
              roleId_permissionId: {
                roleId: role.id,
                permissionId: permission.id,
              },
            },
            update: {},
            create: {
              id: Bun.randomUUIDv7(),
              roleId: role.id,
              permissionId: permission.id,
              createdBy: "seed-script",
            },
          }),
        ),
      );
    }

    allTenantRoles.push(...roles);
  }

  console.log(
    `✅ ${allTenantRoles.length.toString()} tenant roles created with permissions`,
  );
  return allTenantRoles;
};

// This function is no longer needed as entity roles are created within createEntitiesWithMembers
// Keeping it commented for reference
// const createEntityRoles = async (entities: Entity[], permissions: Permission[]) => { ... };

const createUser = async (
  { name, email }: { name: string; email: string },
  withAvatar: boolean = false,
): Promise<User> => {
  const hashPassword = await Bun.password.hash("123456");

  let attachmentId: string | undefined;
  if (withAvatar) {
    const attachment = await uploadUserAvatar();
    attachmentId = attachment.id;
  }

  const user = await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      id: Bun.randomUUIDv7(),
      email,
      name,
      password: hashPassword,
      status: USER_STATUS.ACTIVE,
      ...(attachmentId && { attachmentId }),
    },
  });

  console.log("✅ User created:", user.email);
  return user;
};

// Create operation users (admins)
const createOperationUsers = async (
  users: User[],
  operationRoles: OperationRole[],
): Promise<typeof operationUsers> => {
  const superAdminRole = operationRoles.find(
    (r) => r.roleKey === "super-admin",
  );
  const adminRole = operationRoles.find((r) => r.roleKey === "admin");

  if (!superAdminRole || !adminRole) {
    throw new Error("Operation roles not found");
  }

  const operationUsers = await Promise.all(
    users.map((user, index) => {
      // First user gets super admin, others get admin
      const role = index === 0 ? superAdminRole : adminRole;

      return prisma.operationUser.upsert({
        where: { userId: user.id },
        update: {},
        create: {
          id: Bun.randomUUIDv7(),
          userId: user.id,
          roleId: role.id,
          status: OPERATION_USER_STATUS.ACTIVE,
          createdBy: "seed-script",
        },
      });
    }),
  );

  console.log(
    `✅ ${operationUsers.length.toString()} operation users created with roles`,
  );
  return operationUsers;
};

// Additional users are now created within entity member creation
// This function is no longer needed
// const createAdditionalUsers = async (): Promise<User[]> => { ... };

// Assign users to tenants
const assignUsersToTenants = async (
  users: User[],
  tenants: Tenant[],
  tenantRoles: TenantRole[],
) => {
  const tenantUsers = await Promise.all(
    MOCK_TENANT_USER_ASSIGNMENTS.map((assignment) => {
      const user = users.find((u) => u.email === assignment.email);
      const tenant = tenants.find((t) => t.tenantKey === assignment.tenantKey);
      const role = tenantRoles.find(
        (r) => r.roleKey === assignment.roleKey && r.tenantId === tenant?.id,
      );

      if (!user || !tenant || !role) {
        throw new Error(`Assignment data not found for ${assignment.email}`);
      }

      return prisma.tenantUser.upsert({
        where: {
          userId_tenantId: {
            userId: user.id,
            tenantId: tenant.id,
          },
        },
        update: {},
        create: {
          id: Bun.randomUUIDv7(),
          userId: user.id,
          tenantId: tenant.id,
          roleId: role.id,
          status: TENANT_USER_STATUS.ACTIVE,
          createdBy: "seed-script",
        },
      });
    }),
  );

  console.log(
    `✅ ${tenantUsers.length.toString()} tenant user assignments created`,
  );
  return tenantUsers;
};

// Entity users are now created within createEntitiesWithMembers
// This function is no longer needed
// const assignUsersToEntities = async (users: User[], entities: Entity[], entityRoles: EntityRole[]) => { ... };

// Create tenant features based on their subscription plan
const createTenantFeatures = async (
  tenants: Tenant[],
  permissions: Permission[],
) => {
  const tenantPermissions = permissions.filter((p) => p.scope === "TENANT");

  let totalTenantFeatures = 0;
  let totalTenantFeaturePermissions = 0;

  for (const tenant of tenants) {
    // Get tenant's subscription plan
    const subscription = await prisma.tenantSubscription.findUnique({
      where: { tenantId: tenant.id },
      include: {
        subscriptionPlan: {
          include: {
            features: {
              include: {
                feature: true,
                permissions: {
                  include: {
                    permission: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!subscription) {
      console.warn(`No subscription found for tenant: ${tenant.name}`);
      continue;
    }

    // Create tenant features only from their subscription plan
    for (const planFeature of subscription.subscriptionPlan.features) {
      const tenantFeature = await prisma.tenantFeature.upsert({
        where: {
          tenantId_featureId: {
            tenantId: tenant.id,
            featureId: planFeature.featureId,
          },
        },
        update: {},
        create: {
          id: Bun.randomUUIDv7(),
          tenantId: tenant.id,
          featureId: planFeature.featureId,
          status: TENANT_FEATURE_STATUS.ACTIVE,
          createdBy: "seed-script",
        },
      });
      totalTenantFeatures++;

      // Create tenant feature permissions from subscription plan permissions
      const featurePermissions = tenantPermissions.filter(
        (p) => p.featureId === planFeature.featureId,
      );

      for (const permission of featurePermissions) {
        await prisma.tenantFeaturePermission.upsert({
          where: {
            tenantFeatureId_permissionId: {
              tenantFeatureId: tenantFeature.id,
              permissionId: permission.id,
            },
          },
          update: {},
          create: {
            id: Bun.randomUUIDv7(),
            tenantFeatureId: tenantFeature.id,
            permissionId: permission.id,
            createdBy: "seed-script",
          },
        });
        totalTenantFeaturePermissions++;
      }
    }
  }

  console.log(
    `✅ ${totalTenantFeatures.toString()} tenant features created (based on subscription plans)`,
  );
  console.log(
    `✅ ${totalTenantFeaturePermissions.toString()} tenant feature permissions created`,
  );
};

const OPERATION_USERS = MOCK_OPERATION_USERS;

async function main(): Promise<void> {
  console.log("🌱 Starting seed...");

  // Create features with individual icons
  const features = await createFeatures();

  // Create permissions for all scopes
  const permissions = await createPermissions(features);

  // Create subscription plans and link features to them
  const subscriptionPlans = await createSubscriptionPlans(
    features,
    permissions,
  );

  // Create operation roles and assign permissions
  const operationRoles = await createOperationRoles(permissions);

  // Create operation users (existing emails as admins) with individual avatars
  const operationUsers = await Promise.all(
    OPERATION_USERS.map((userData) => createUser(userData, true)),
  );
  await createOperationUsers(operationUsers, operationRoles);

  // Create tenants with individual logos
  const tenants = await createTenants();

  // Create tenant subscriptions
  await createTenantSubscriptions(tenants, subscriptionPlans);

  // Create tenant features based on subscription plan
  await createTenantFeatures(tenants, permissions);

  // Create tenant roles and assign permissions
  const tenantRoles = await createTenantRoles(tenants, permissions);

  // Create entities with members, roles, permissions, and assets
  // This creates: entities, entity roles, entity users, and entity assets
  // Entity features are created selectively based on tenant's available features
  const { entities, entityRoles, entityUsers, entityAssets } =
    await createEntitiesWithMembers(tenants, permissions);

  // Get all entity users to assign them to tenants as well
  const entityUserIds = entityUsers.map((eu) => eu.userId);
  const entityMemberUsers = await prisma.user.findMany({
    where: { id: { in: entityUserIds } },
  });

  // Assign entity members to their respective tenants with roles
  await assignUsersToTenants(entityMemberUsers, tenants, tenantRoles);

  const totalAttachments =
    operationUsers.length +
    entityMemberUsers.length +
    tenants.length +
    entities.length +
    features.length;

  console.log("✅ Seeding complete");
  console.log("📊 Summary:");
  console.log(
    `   - ${totalAttachments.toString()} attachments uploaded (avatars, logos, icons)`,
  );
  console.log(
    `   - ${operationUsers.length.toString()} operation users with avatars`,
  );
  console.log(
    `   - ${entityMemberUsers.length.toString()} entity members with avatars`,
  );
  console.log(`   - ${tenants.length.toString()} tenants with logos`);
  console.log(
    `   - ${entities.length.toString()} entities with logos and ${entityAssets.toString()} total assets`,
  );
  console.log(`   - ${subscriptionPlans.length.toString()} subscription plans`);
  console.log(
    `   - ${features.length.toString()} features with individual icons`,
  );
  console.log(
    `   - ${permissions.length.toString()} permissions across all scopes`,
  );
  console.log(`   - ${operationRoles.length.toString()} operation roles`);
  console.log(`   - ${tenantRoles.length.toString()} tenant roles`);
  console.log(`   - ${entityRoles.length.toString()} entity roles`);
  console.log(
    `   - ${entityUsers.length.toString()} entity member assignments`,
  );
}

main()
  .catch((e: unknown) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
