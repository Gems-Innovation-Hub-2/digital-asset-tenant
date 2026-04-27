import type {
  EntityStatus,
  Prisma,
  WithoutFields,
} from "@digital-asset/database";
import type { CursorPaginationParams } from "@digital-asset/pagination";
import type { PrettifyTypes, UnwrapPrismaScalars } from "@digital-asset/utils";
import type { Attachment } from "../constant";

type OmittedFields =
  | "id"
  | "logo"
  | "tenant"
  | "entityUsers"
  | "entityRoles"
  | "entityFeatures";

export type EntityCreateInput = PrettifyTypes<
  WithoutFields<Prisma.EntityCreateInput, OmittedFields> & {
    logo: Attachment | null;
  }
>;

type BaseUpdate = WithoutFields<Prisma.EntityUpdateInput, OmittedFields>;
export type EntityUpdateInput = PrettifyTypes<
  UnwrapPrismaScalars<BaseUpdate> & {
    logo?: Attachment | null;
  }
>;

export interface EntityQueryParameters extends CursorPaginationParams {
  name?: string | undefined;
  status?: EntityStatus | undefined;
}
