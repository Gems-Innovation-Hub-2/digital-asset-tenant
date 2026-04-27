import { Button } from "./button";
import { Input, type InputProps } from "./input";
import { cn } from "@digital-asset/ui/lib/utils";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import {
  useState,
  createContext,
  useContext,
  type ReactNode,
  useMemo,
} from "react";

const PasswordInputContext = createContext<{ password: string } | null>(null);

export const PasswordInput = ({
  className,
  children,
  onChange,
  value,
  defaultValue,
  ...props
}: Omit<InputProps, "type"> & {
  children?: ReactNode;
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState(defaultValue ?? "");

  const Icon = showPassword ? EyeOffIcon : EyeIcon;
  const currentValue = value ?? password;

  const handleChange: InputProps["onChange"] = (e) => {
    setPassword(e.target.value);
    onChange?.(e);
  };

  const contextValue = useMemo(
    () => ({ password: currentValue.toString() }),
    [currentValue],
  );

  return (
    <PasswordInputContext.Provider value={contextValue}>
      <div className="space-y-3">
        <div className="relative">
          <Input
            {...props}
            value={value}
            defaultValue={defaultValue}
            type={showPassword ? "text" : "password"}
            className={cn("pr-9", className)}
            onChange={handleChange}
          />
          <Button
            variant="ghost"
            size="icon"
            type="button"
            className="absolute inset-y-1/2 right-1 size-7 -translate-y-1/2"
            onClick={() => {
              setShowPassword((p) => !p);
            }}
          >
            <Icon className="size-5" />
            <span className="sr-only">
              {showPassword ? "Hide password" : "Show password"}
            </span>
          </Button>
        </div>
        {children}
      </div>
    </PasswordInputContext.Provider>
  );
};

export const usePasswordInput = () => {
  const context = useContext(PasswordInputContext);
  if (!context) {
    throw new Error(
      "usePasswordInput must be used within a PasswordInputContext",
    );
  }
  return context;
};
