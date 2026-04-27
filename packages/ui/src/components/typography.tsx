import { cn } from "../lib/utils";

type TypographyProps<T extends React.ElementType> =
  React.ComponentPropsWithoutRef<T>;

export const TypographyH1 = ({
  className,
  children,
  ...props
}: TypographyProps<"h1">) => (
  <h1
    className={cn(
      "scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance",
      className,
    )}
    {...props}
  >
    {children}
  </h1>
);

export const TypographyH2 = ({
  className,
  children,
  ...props
}: TypographyProps<"h2">) => (
  <h2
    className={cn(
      "scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0",
      className,
    )}
    {...props}
  >
    {children}
  </h2>
);

export const TypographyH3 = ({
  className,
  children,
  ...props
}: TypographyProps<"h3">) => (
  <h3
    className={cn(
      "scroll-m-20 text-2xl font-semibold tracking-tight",
      className,
    )}
    {...props}
  >
    {children}
  </h3>
);

export const TypographyH4 = ({
  className,
  children,
  ...props
}: TypographyProps<"h4">) => (
  <h4
    className={cn(
      "scroll-m-20 text-xl font-semibold tracking-tight",
      className,
    )}
    {...props}
  >
    {children}
  </h4>
);

export const TypographyP = ({
  className,
  children,
  ...props
}: TypographyProps<"p">) => (
  <p
    className={cn("leading-7 [&:not(:first-child)]:mt-6", className)}
    {...props}
  >
    {children}
  </p>
);

export const TypographyBlockquote = ({
  className,
  children,
  ...props
}: TypographyProps<"blockquote">) => (
  <blockquote
    className={cn("mt-6 border-l-2 pl-6 italic", className)}
    {...props}
  >
    {children}
  </blockquote>
);

export const TypographyInlineCode = ({
  className,
  children,
  ...props
}: TypographyProps<"code">) => (
  <code
    className={cn(
      "bg-muted relative rounded px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold",
      className,
    )}
    {...props}
  >
    {children}
  </code>
);

export const TypographyLead = ({
  className,
  children,
  ...props
}: TypographyProps<"p">) => (
  <p className={cn("text-muted-foreground text-xl", className)} {...props}>
    {children}
  </p>
);

export const TypographyLarge = ({
  className,
  children,
  ...props
}: TypographyProps<"div">) => (
  <div className={cn("text-lg font-semibold", className)} {...props}>
    {children}
  </div>
);

export const TypographySmall = ({
  className,
  children,
  ...props
}: TypographyProps<"small">) => (
  <small
    className={cn("text-sm leading-none font-medium", className)}
    {...props}
  >
    {children}
  </small>
);

export const TypographyMuted = ({
  className,
  children,
  ...props
}: TypographyProps<"p">) => (
  <p className={cn("text-muted-foreground text-sm", className)} {...props}>
    {children}
  </p>
);
