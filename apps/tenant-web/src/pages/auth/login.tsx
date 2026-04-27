import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "@tanstack/react-router";
import { useLogin } from "api/auth";
import { Button } from "@digital-asset/ui/components/button";
import {
  Field,
  FieldError,
  FieldLabel,
} from "@digital-asset/ui/components/field";
import { Input } from "@digital-asset/ui/components/input";
import { PasswordInput } from "@digital-asset/ui/components/password-input";
import {
  TypographyBlockquote,
  TypographyH1,
  TypographyH3,
  TypographyMuted,
} from "@digital-asset/ui/components/typography";
import background from "assets/background.webp";

const schema = z.object({
  email: z.email("Invalid email address"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(64, "Password too long"),
});

type FormData = z.infer<typeof schema>;

export const LoginPage = () => {
  const { mutate, isPending } = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    mutate(data);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 h-screen w-full">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex items-center justify-center p-4 sm:p-10"
      >
        <div className="w-full max-w-sm md:max-w-md space-y-6">
          <div className="space-y-2">
            <TypographyH3>Login</TypographyH3>
            <TypographyMuted>
              {`Access your account to track, audit, and manage all your digital assets securely.`}
            </TypographyMuted>
          </div>
          <Field>
            <FieldLabel>Email</FieldLabel>
            <Input
              id="email"
              className={
                errors.email ? "border-red-500 focus:border-red-500" : ""
              }
              {...register("email")}
            />
            <FieldError>{errors.email?.message}</FieldError>
          </Field>
          <Field>
            <FieldLabel>Password</FieldLabel>
            <PasswordInput
              id="password"
              className={
                errors.password ? "border-red-500 focus:border-red-500" : ""
              }
              {...register("password")}
            />
            <Link to="/forgot-password" className="text-right underline">
              Forgot Password
            </Link>
            <FieldError>{errors.password?.message}</FieldError>
          </Field>
          <Button type="submit" className="w-full" disabled={isPending}>
            Log in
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
