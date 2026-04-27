import type {
  Prisma,
  TenantRole,
  TenantUserStatus,
  WithoutFields,
} from "@digital-asset/database";
import type { CursorPaginationParams } from "@digital-asset/pagination";
import type { PrettifyTypes, UnwrapPrismaScalars } from "@digital-asset/utils";
import type { Attachment } from "../constant";

type OmittedFields =
  | "id"
  | "tenantUsers"
  | "entityUsers"
  | "sessions"
  | "operationUser"
  | "avatar"
  | "password";

export type UserCreateInput = PrettifyTypes<
  WithoutFields<Prisma.UserCreateInput, OmittedFields> & {
    role: TenantRole["id"];
    avatar?: Attachment | null;
  }
>;

type BaseUpdate = WithoutFields<Prisma.UserUpdateInput, OmittedFields>;

export type UserUpdateInput = PrettifyTypes<
  UnwrapPrismaScalars<BaseUpdate> & {
    role?: TenantRole["id"];
    avatar?: Attachment | null;
  }
>;

export interface UserQueryParams extends CursorPaginationParams {
  name?: string | undefined;
  email?: string | undefined;
  status?: TenantUserStatus | undefined;
}
