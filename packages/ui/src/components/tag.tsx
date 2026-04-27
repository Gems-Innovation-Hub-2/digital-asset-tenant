import * as React from "react";
import {
  CheckCircle,
  Info,
  AlertTriangle,
  XCircle,
  Loader2,
} from "lucide-react";
import { cn } from "@digital-asset/ui/lib/utils";
import { Badge } from "./badge";

type TagVariant = "success" | "loading" | "warning" | "error" | "info";
type TagType = "default" | "icon" | "bullet";

export interface TagProps extends Omit<
  React.ComponentProps<typeof Badge>,
  "variant"
> {
  variant?: TagVariant;
  type?: TagType;
  icon?: React.ReactNode;
}

const colorMap: Record<
  TagVariant,
  { bg: string; border: string; text: string }
> = {
  success: { bg: "#f6ffed", border: "#b7eb8f", text: "#389e0d" },
  loading: { bg: "#f0f5ff", border: "#adc6ff", text: "#1d39c4" },
  warning: { bg: "#fffbe6", border: "#ffe58f", text: "#d48806" },
  error: { bg: "#fff1f0", border: "#ffa39e", text: "#cf1322" },
  info: { bg: "#e6f7ff", border: "#91d5ff", text: "#0050b3" },
};

const bulletColorMap: Record<TagVariant, string> = {
  success: "#389e0d",
  loading: "#1d39c4",
  warning: "#d48806",
  error: "#cf1322",
  info: "#0050b3",
};

const defaultIconMap: Record<TagVariant, React.ReactNode> = {
  success: <CheckCircle />,
  loading: <Loader2 className="animate-spin" />,
  warning: <AlertTriangle />,
  error: <XCircle />,
  info: <Info />,
};

export const Tag = ({
  variant = "info",
  type = "default",
  icon,
  children,
  className,
  ...props
}: TagProps) => {
  const resolvedIcon =
    icon ?? (type === "icon" ? defaultIconMap[variant] : null);

  const colors = colorMap[variant];

  return (
    <Badge
      {...props}
      className={cn(
        "gap-1.5",
        "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 overflow-hidden",
        className,
      )}
      style={{
        backgroundColor: colors.bg,
        borderColor: colors.border,
        color: colors.text,
      }}
    >
      {type === "bullet" && (
        <span
          aria-hidden
          className="size-1.5 rounded-full shrink-0"
          style={{ backgroundColor: bulletColorMap[variant] }}
        />
      )}

      {type === "icon" && resolvedIcon && (
        <span className="shrink-0 [&>svg]:size-3">{resolvedIcon}</span>
      )}

      <span>{children}</span>
    </Badge>
  );
};
