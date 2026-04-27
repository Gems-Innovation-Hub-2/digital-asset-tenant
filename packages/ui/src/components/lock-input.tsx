import { Button } from "./button";
import { Input, type InputProps } from "./input";
import { cn } from "@digital-asset/ui/lib/utils";
import { Lock, LockOpen } from "lucide-react";
import {
  useState,
  createContext,
  useContext,
  type ReactNode,
  useMemo,
} from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip";

const LockInputContext = createContext<{ lockInput: string } | null>(null);

export const LockInput = ({
  className,
  children,
  onChange,
  value,
  defaultValue,
  defaultLock = true,
  ...props
}: Omit<InputProps, "type"> & {
  children?: ReactNode;
  defaultLock?: boolean;
}) => {
  const [lockInput, setLockInput] = useState(defaultLock);
  const [inputValue, setInputValue] = useState(defaultValue ?? "");

  const Icon = lockInput ? Lock : LockOpen;
  const currentValue = value ?? inputValue;

  const handleChange: InputProps["onChange"] = (e) => {
    setInputValue(e.target.value);
    onChange?.(e);
  };

  const contextValue = useMemo(
    () => ({ lockInput: currentValue.toString() }),
    [currentValue],
  );

  return (
    <LockInputContext.Provider value={contextValue}>
      <div className="space-y-3">
        <div className="relative">
          <Input
            {...props}
            value={value}
            defaultValue={defaultValue}
            disabled={lockInput}
            className={cn("pr-9", className)}
            onChange={handleChange}
          />
          <Tooltip>
            <TooltipTrigger>
              <Button
                variant="ghost"
                size="icon"
                type="button"
                className="absolute inset-y-1/2 right-1 size-7 -translate-y-1/2"
                onClick={() => {
                  setLockInput((p) => !p);
                }}
              >
                <Icon className="size-3.5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              {lockInput ? "Unlock input" : "Lock input"}
            </TooltipContent>
          </Tooltip>
        </div>
        {children}
      </div>
    </LockInputContext.Provider>
  );
};

export const useLockInput = () => {
  const context = useContext(LockInputContext);
  if (!context) {
    throw new Error("useLockInput must be used within a LockInputContext");
  }
  return context;
};
