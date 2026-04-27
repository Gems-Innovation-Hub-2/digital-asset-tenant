import React from "react";
import clsx from "clsx";

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | null;
}

const maxWidthMap: Record<NonNullable<ContainerProps["maxWidth"]>, string> = {
  sm: "max-w-screen-sm",
  md: "max-w-screen-md",
  lg: "max-w-screen-lg",
  xl: "max-w-screen-xl",
  "2xl": "max-w-screen-2xl",
};

export const Container: React.FC<ContainerProps> = ({
  children,
  className,
  maxWidth = "2xl",
  ...rest
}) => {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div
        className={clsx(
          "w-full h-full",
          maxWidth ? maxWidthMap[maxWidth] : null,
          className,
        )}
        {...rest}
      >
        {children}
      </div>
    </div>
  );
};
