import z from "zod";

export type CursorPaginationParams = {
  cursor: string | undefined;
  limit?: string | number | undefined;
  direction?: "next" | "prev" | undefined;
};

export type CursorPagination = {
  limit: number;
  nextCursor: string | null;
  prevCursor: string | null;
};

export const getCursorPagination = ({
  cursor,
  limit,
}: CursorPaginationParams) => {
  const take = Math.max(Number(limit) || 10, 1);
  return { cursor, take };
};

const getPaginatedData = <T extends { id: string }>(
  data: T[],
  hasMore: boolean,
  direction: "next" | "prev",
  take: number,
) => {
  if (!hasMore) return data;
  return direction === "next" ? data.slice(0, take) : data.slice(1);
};

export const paginateCursor = <T extends { id: string }>(params: {
  data: T[];
  take: number;
  cursor: string | undefined;
  direction: "next" | "prev";
}) => {
  const { data, take, cursor, direction } = params;

  const hasMore = data.length > take;
  const paginatedData = getPaginatedData(data, hasMore, direction, take);

  const hasPrevious = direction === "next" ? !!cursor : hasMore;
  const hasNext = direction === "next" ? hasMore : !!cursor;

  const firstItem = paginatedData[0];
  const lastItem = paginatedData.at(-1);

  const pagination = {
    limit: take,
    nextCursor: hasNext ? lastItem?.id : null,
    prevCursor: hasPrevious ? firstItem?.id : null,
  };

  return {
    data: paginatedData,
    pagination,
  };
};

export const paginationSchema = z.object({
  cursor: z.string().optional(),
  direction: z.enum(["next", "prev"]).optional(),
  limit: z.union([z.string(), z.number()]).transform(Number).optional(),
});

export type PaginationTypes = z.infer<typeof paginationSchema>;
