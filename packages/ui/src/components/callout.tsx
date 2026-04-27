import { Alert, AlertDescription, AlertTitle } from "./alert";
import { cn } from "../lib/utils";

const variantClasses = {
  info: "bg-blue-50 border-blue-200 text-blue-800",
  success: "bg-green-50 border-green-200 text-green-800",
  warning: "bg-yellow-50 border-yellow-200 text-yellow-800",
  error: "bg-red-50 border-red-200 text-red-800",
} as const;

export interface CalloutProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "title"
> {
  variant?: keyof typeof variantClasses;
  title: React.ReactNode; // now OK
  description?: React.ReactNode;
  icon?: React.ReactNode;
  children?: React.ReactNode;
}

export const Callout = ({
  variant = "info",
  title,
  description,
  icon,
  children,
  className,
  ...props
}: CalloutProps) => {
  return (
    <Alert
      className={cn(
        "border p-4 flex gap-4",
        variantClasses[variant],
        className,
      )}
      {...props}
    >
      {icon && <div className="mt-0.5">{icon}</div>}
      <div className="flex-1">
        <AlertTitle>{title}</AlertTitle>
        {description && <AlertDescription>{description}</AlertDescription>}
        {children}
      </div>
    </Alert>
  );
};
