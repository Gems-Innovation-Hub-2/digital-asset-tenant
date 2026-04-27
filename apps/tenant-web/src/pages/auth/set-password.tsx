import { useEffect } from "react";
import { useSearch, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  useAcceptInvite,
  useResetPassword,
  useValidateInviteLink,
  useValidateResetLink,
} from "api/auth";
import { Button } from "@digital-asset/ui/components/button";
import {
  Field,
  FieldError,
  FieldLabel,
} from "@digital-asset/ui/components/field";
import {
  Item,
  ItemContent,
  ItemMedia,
  ItemTitle,
} from "@digital-asset/ui/components/item";
import { PasswordInput } from "@digital-asset/ui/components/password-input";
import { Spinner } from "@digital-asset/ui/components/spinner";
import {
  TypographyBlockquote,
  TypographyH1,
  TypographyH3,
  TypographyMuted,
} from "@digital-asset/ui/components/typography";
import background from "assets/background.webp";

const schema = z
  .object({
    password: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .max(64, "Password too long "),
    confirmPassword: z.string(),
  })
  .refine((v) => v.password === v.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type FormData = z.infer<typeof schema>;

export const SetPasswordPage = () => {
  const { token, type } = useSearch({ from: "/set-password" });
  const navigate = useNavigate();

  const inviteValidation = useValidateInviteLink(
    type === "invite" ? token : undefined,
  );

  const resetValidation = useValidateResetLink(
    type === "reset" ? token : undefined,
  );

  const isLoading = inviteValidation.isLoading || resetValidation.isLoading;

  const isInvalid =
    (type === "invite" && inviteValidation.data === false) ||
    (type === "reset" && resetValidation.data === false);

  useEffect(() => {
    if (isInvalid) {
      toast.error("Invalid or expired link");
      navigate({ to: "/login" });
    }
  }, [isInvalid, navigate]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const { mutate: acceptMutate, isPending: isAccepting } = useAcceptInvite();
  const { mutate: resetMutate, isPending: isResetting } = useResetPassword();

  const onSubmit = ({ password }: FormData) => {
    if (type === "invite") {
      acceptMutate({ token, password });
    } else {
      resetMutate({ token, password });
    }
  };

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <Item variant="muted">
          <ItemMedia>
            <Spinner />
          </ItemMedia>
          <ItemContent>
            <ItemTitle className="line-clamp-1">Validating link...</ItemTitle>
          </ItemContent>
        </Item>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 h-screen w-full">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex items-center justify-center p-4 sm:p-10"
      >
        <div className="w-full max-w-sm md:max-w-md space-y-6">
          <div className="space-y-2">
            <TypographyH3>
              {type === "invite"
                ? "Set up your password"
                : "Reset your password"}
            </TypographyH3>
            <TypographyMuted>
              {type === "invite"
                ? "Create a password to activate your account"
                : "Set a new password for your account"}
            </TypographyMuted>
          </div>

          <Field>
            <FieldLabel>
              {type === "invite" ? "Password" : "New Password"}
            </FieldLabel>
            <PasswordInput {...register("password")} />
            <FieldError>{errors.password?.message}</FieldError>
          </Field>

          <Field>
            <FieldLabel>Confirm Password</FieldLabel>
            <PasswordInput {...register("confirmPassword")} />
            <FieldError>{errors.confirmPassword?.message}</FieldError>
          </Field>

          <Button
            className="w-full"
            disabled={type === "invite" ? isAccepting : isResetting}
          >
            {type === "invite" ? "Activate Account" : "Reset Password"}
          </Button>
        </div>
      </form>

      <section
        className="hidden md:flex items-center justify-center h-full p-4 sm:p-10 bg-cover bg-center bg-no-repeat text-white"
        style={{ backgroundImage: `url(${background})` }}
      >
        <div className="flex flex-col items-center">
          <TypographyH1 className="text-4xl sm:text-6xl text-center">
            Digital Asset
          </TypographyH1>
          <TypographyBlockquote className="self-center">
            Every asset, accounted for.
          </TypographyBlockquote>
        </div>
      </section>
    </div>
  );
};
