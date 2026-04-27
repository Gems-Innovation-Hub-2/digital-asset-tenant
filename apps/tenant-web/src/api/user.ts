import {
  useSuspenseQuery,
  useMutation,
  useQueryClient,
  queryOptions,
  useQuery,
} from "@tanstack/react-query";
import { edenHandler, removeUndefinedFields } from "@digital-asset/utils";
import type { User } from "@digital-asset/database";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { toast } from "sonner";
import { client } from "./client";

type UserQueryParameters = Parameters<typeof client.user.get>[0]["query"];

export const usersQueryOptions = (query?: UserQueryParameters) => {
  const queryParameters = {
    limit: query?.limit ?? 10,
    ...(query?.cursor && { cursor: query.cursor }),
    ...(query?.direction && { direction: query.direction }),
    ...(query?.email && { email: query.email }),
    ...(query?.status && { status: query.status }),
    ...(query?.name && { name: query.name }),
  };

  return queryOptions({
    queryKey: ["users", queryParameters],
    queryFn: async () => {
      const response = await client.user.get({
        query: queryParameters,
      });
      if (!response.data) {
        throw new Error("Failed to fetch user list");
      }
      return response.data;
    },
  });
};

export const useUsers = (query?: UserQueryParameters) => {
  const defaultQuery = useSearch({ from: "/app/user" });
  return useSuspenseQuery(usersQueryOptions({ ...defaultQuery, ...query }));
};

export const userQueryOptions = (id: User["id"] | null) => {
  return {
    queryKey: ["user", id],
    queryFn: async () => {
      const response = await client.user({ id: id ?? "" }).get();
      if (!response.data) {
        throw new Error("Invalid user");
      }
      return response.data;
    },
  };
};

export const useUserById = (id?: User["id"] | null) =>
  useQuery({
    ...userQueryOptions(id ?? null),
    enabled: !!id,
  });

type UserInput = Parameters<typeof client.user.post>[0];

export const useCreateUser = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (data: UserInput) =>
      edenHandler(client.user.post(data), "Failed to create user"),
    onSuccess: async () => {
      toast.success("User has been created");
      await queryClient.invalidateQueries({
        queryKey: ["users"],
        exact: false,
      });
      await queryClient.prefetchQuery(usersQueryOptions({ limit: 10 }));
      await navigate({
        to: "/user",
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

type UserPatchInput = Parameters<ReturnType<typeof client.user>["patch"]>[0];

export const useUpdateUser = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: ({ id, data }: { id: User["id"]; data: UserPatchInput }) =>
      edenHandler(
        client.user({ id }).patch({
          ...removeUndefinedFields(data),
          permissionIds: data.permissionIds,
          entityIds: data.entityIds,
        }),
        "Failed to update user",
      ),
    onSuccess: async (_, { id }) => {
      toast.success("User has been updated");
      await queryClient.invalidateQueries({
        queryKey: ["users"],
        exact: false,
      });
      await queryClient.invalidateQueries({ queryKey: ["user", id] });
      await queryClient.invalidateQueries({ queryKey: ["session"] });
      await queryClient.prefetchQuery(usersQueryOptions({ limit: 10 }));
      await navigate({
        to: "/user",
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

export const useDeleteUser = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (items: User["id"] | User["id"][]) =>
      edenHandler(client.user.delete({ items }), "Failed to delete user"),
    onSuccess: async () => {
      toast.success("User has been deleted");
      await queryClient.invalidateQueries({
        queryKey: ["users"],
        exact: false,
      });
      await queryClient.prefetchQuery(usersQueryOptions({ limit: 10 }));
      await navigate({
        to: "/user",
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
