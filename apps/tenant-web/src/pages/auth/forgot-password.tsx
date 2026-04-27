import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useForgotPassword } from "api/auth";
import { Button } from "@digital-asset/ui/components/button";
import {
  Field,
  FieldError,
  FieldLabel,
} from "@digital-asset/ui/components/field";
import { Input } from "@digital-asset/ui/components/input";
import {
  TypographyBlockquote,
  TypographyH1,
  TypographyH3,
  TypographyMuted,
} from "@digital-asset/ui/components/typography";
import background from "assets/background.webp";

const schema = z.object({
  email: z.email("Invalid email address"),
});

type FormData = z.infer<typeof schema>;

export const ForgotPasswordPage = () => {
  const { mutate, isPending } = useForgotPassword();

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
        <div className="w-full max-w-sm md:max-w-md space-y-6 flex flex-col justify-center">
          <div className="space-y-2">
            <TypographyH3>Forgot Password</TypographyH3>
            <TypographyMuted>
              {`Enter your email address and we'll send you a secure link to
            reset your password.`}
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
          <Button className="w-full" disabled={isPending}>
            Submit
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
