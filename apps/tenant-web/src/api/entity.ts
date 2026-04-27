import {
  useSuspenseQuery,
  useMutation,
  useQueryClient,
  queryOptions,
  useQuery,
} from "@tanstack/react-query";
import { edenHandler, removeUndefinedFields } from "@digital-asset/utils";
import type { PaginationTypes } from "@digital-asset/pagination";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { toast } from "sonner";
import { client } from "./client";

export type EntityItem = NonNullable<
  Awaited<ReturnType<typeof client.entity.all.get>>["data"]
>["data"][number];

export const entityListQueryOptions = () => {
  return queryOptions({
    queryKey: ["entity", "list"],
    queryFn: async () => {
      const response = await client.entity.all.get();
      if (!response.data) {
        throw new Error("Failed to fetch entity list");
      }
      return response.data.data;
    },
  });
};

export const useEntityList = () => {
  return useSuspenseQuery(entityListQueryOptions());
};

type EntityQueryParameters = Parameters<typeof client.entity.get>[0]["query"];

export const entitiesQueryOptions = (query?: EntityQueryParameters) => {
  const queryParameters = {
    limit: query?.limit ?? 10,
    ...(query?.cursor ? { cursor: query.cursor } : {}),
    ...(query?.direction ? { direction: query.direction } : {}),
    ...(query?.status ? { status: query.status } : {}),
    ...(query?.name ? { name: query.name } : {}),
  };

  return queryOptions({
    queryKey: ["entities", JSON.stringify(queryParameters)],
    queryFn: async () => {
      const response = await client.entity.get({
        query: queryParameters,
      });
      if (!response.data) {
        throw new Error("Failed to fetch entity list");
      }
      return response.data;
    },
  });
};

export const useEntities = (query?: PaginationTypes) => {
  const defaultQuery = useSearch({ from: "/app/entity" });
  return useSuspenseQuery(entitiesQueryOptions({ ...defaultQuery, ...query }));
};

export const entityQueryOptions = (id: string | null) => {
  return {
    queryKey: ["entity", id],
    queryFn: async () => {
      const response = await client.entity({ id: id ?? "" }).get();

      if (!response.data) {
        throw new Error("Invalid entity");
      }

      return response.data;
    },
  };
};

export const useEntityById = (id?: string | null) =>
  useQuery({
    ...entityQueryOptions(id ?? null),
    enabled: !!id,
  });

type EntityInput = Parameters<typeof client.entity.post>[0];
export const useCreateEntity = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (data: EntityInput) =>
      edenHandler(
        client.entity.post({
          ...removeUndefinedFields(data),
          name: data.name,
          entityKey: data.entityKey,
          status: data.status,
          url: data.url,
          logo: data.logo,
        }),
        "Failed to create entity",
      ),
    onSuccess: async () => {
      toast.success("Entity has been created");
      await queryClient.invalidateQueries({
        queryKey: ["entities"],
        exact: false,
      });
      await queryClient.prefetchQuery(entitiesQueryOptions({ limit: 10 }));
      await navigate({
        to: "/entity",
        search: {
          limit: 10,
        },
      });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
};

type EntityPatchInput = Parameters<
  ReturnType<typeof client.entity>["patch"]
>[0];

export const useUpdateEntity = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: EntityPatchInput }) =>
      edenHandler(client.entity({ id }).patch(data), "Failed to update entity"),
    onSuccess: async (_, { id }) => {
      toast.success("Entity has been updated");
      await queryClient.invalidateQueries({
        queryKey: ["entities"],
        exact: false,
      });
      await queryClient.invalidateQueries({ queryKey: ["entity", id] });
      await queryClient.prefetchQuery(entitiesQueryOptions({ limit: 10 }));
      await navigate({
        to: "/entity",
        search: {
          limit: 10,
        },
      });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
};

export const useDeleteEntity = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (items: string | string[]) =>
      edenHandler(client.entity.delete({ items }), "Failed to delete entity"),
    onSuccess: async () => {
      toast.success("Entity has been deleted");
      await queryClient.invalidateQueries({
        queryKey: ["entities"],
        exact: false,
      });
      await queryClient.prefetchQuery(entitiesQueryOptions({ limit: 10 }));
      await navigate({
        to: "/entity",
        search: {
          limit: 10,
        },
      });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
};
