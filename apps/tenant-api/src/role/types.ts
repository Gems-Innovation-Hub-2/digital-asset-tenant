import type {
  Prisma,
  TenantRoleStatus,
  WithoutFields,
} from "@digital-asset/database";
import type { CursorPaginationParams } from "@digital-asset/pagination";
import type { PrettifyTypes, UnwrapPrismaScalars } from "@digital-asset/utils";

type OmittedFields = "tenant" | "id" | "permissions" | "users";

export type RoleCreateInput = PrettifyTypes<
  WithoutFields<Prisma.TenantRoleCreateInput, OmittedFields> & {
    permissionIds: string[];
  }
>;

type BaseUpdate = WithoutFields<Prisma.TenantRoleUpdateInput, OmittedFields>;

export type RoleUpdateInput = PrettifyTypes<
  UnwrapPrismaScalars<BaseUpdate> & {
    permissionIds?: string[];
  }
>;

export interface RoleQueryParameters extends CursorPaginationParams {
  name?: string | undefined;
  status?: TenantRoleStatus;
}
