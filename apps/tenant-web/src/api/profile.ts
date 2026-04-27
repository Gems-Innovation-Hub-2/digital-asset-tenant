import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { edenHandler } from "@digital-asset/utils";
import { coreClient } from "./client";
import { sessionQueryOptions } from "./auth";

type UpdateProfileInput = Parameters<typeof coreClient.profile.patch>[0];

export const useUpdateProfile = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateProfileInput) =>
      edenHandler(coreClient.profile.patch(data), "Failed to update profile"),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["countries"],
        exact: false,
      });
      await queryClient.prefetchQuery(sessionQueryOptions());
      toast.success("Profile updated successfully");
      await navigate({
        to: "/",
      });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
};

type UpdatePasswordInput = Parameters<
  typeof coreClient.profile.password.patch
>[0];

export const useUpdatePassword = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (data: UpdatePasswordInput) =>
      edenHandler(
        coreClient.profile.password.patch(data),
        "Failed to update password",
      ),
    onSuccess: async () => {
      toast.success("Password updated successfully");
      await navigate({
        to: "/",
      });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
};
