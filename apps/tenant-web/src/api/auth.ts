import { edenHandler } from "@digital-asset/utils";
import {
  queryOptions,
  useMutation,
  useQuery,
  useSuspenseQuery,
} from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { coreClient } from "./client";

export const sessionQueryOptions = () => {
  return queryOptions({
    queryKey: ["session"],
    queryFn: async () => {
      const response = await coreClient.auth.session.get();

      if (!response.data) {
        throw new Error("Failed to fetch session");
      }

      return response.data;
    },
  });
};

export const useSession = () => {
  return useSuspenseQuery(sessionQueryOptions());
};

type LoginInput = Parameters<typeof coreClient.auth.login.post>[0];

export const useLogin = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (data: LoginInput) =>
      edenHandler(coreClient.auth.login.post(data), "Failed to login"),
    onSuccess: async () => {
      toast.success("Logged in successfully");
      await navigate({
        to: "/",
      });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
};

const forgetPassword = coreClient.auth["forgot-password"];
type ForgotPasswordInput = Parameters<typeof forgetPassword.post>[0];

export const useForgotPassword = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (data: ForgotPasswordInput) =>
      edenHandler(forgetPassword.post(data), "Failed to send the reset link"),
    onSuccess: async () => {
      await navigate({
        to: "/login",
      });
      toast.success("Password reset link sent. Check your email!");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
};

export const useValidateInviteLink = (token?: string) => {
  const navigate = useNavigate();

  return useQuery({
    queryKey: ["validate-invite", token],
    enabled: !!token,
    queryFn: async () => {
      const res = await coreClient.auth["validate-invite"]({
        token: token ?? "",
      }).get();

      if (res.status === 200) {
        return true;
      }

      if (res.status === 422) {
        navigate({ to: "/login" });
      }

      throw new Error("Unexpected error");
    },
  });
};

export const useValidateResetLink = (token?: string) => {
  const navigate = useNavigate();

  return useQuery({
    queryKey: ["validate-reset", token],
    enabled: !!token,
    queryFn: async () => {
      const res = await coreClient.auth["validate-reset"]({
        token: token ?? "",
      }).get();

      if (res.status === 200) {
        return true;
      }

      if (res.status === 422) {
        navigate({ to: "/login" });
      }

      throw new Error("Unexpected error");
    },
  });
};

export const useAcceptInvite = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (data: { token: string; password: string }) =>
      edenHandler(
        coreClient.auth["accept-invite"].post(data),
        "Failed to set password",
      ),
    onSuccess: async () => {
      await navigate({
        to: "/login",
      });
      toast.success("Account activated successfully");
    },
    onError: (error) => toast.error(error.message),
  });
};

export const useResetPassword = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (data: { token: string; password: string }) =>
      edenHandler(
        coreClient.auth["reset-password"].post(data),
        "Failed to reset password",
      ),
    onSuccess: async () => {
      await navigate({
        to: "/login",
      });
      toast.success("Password reset successful");
    },
    onError: (error) => toast.error(error.message),
  });
};
