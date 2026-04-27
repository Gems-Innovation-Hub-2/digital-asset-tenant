import { useId } from "react";
import { Label } from "./label";
import { Switch, type SwitchProps } from "./switch";

export interface FeatureCardProps extends SwitchProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export const FeatureCard = (props: FeatureCardProps) => {
  const { title, description, icon, ...restProps } = props;
  const id = useId();

  return (
    <div className="border-input has-data-[state=checked]:border-primary/50 relative flex w-full items-start gap-2 rounded-md border p-4 shadow-xs outline-none">
      <Switch
        id={id}
        className="order-1 h-4 w-6 [&_span]:size-3 data-[state=checked]:[&_span]:translate-x-2.5 data-[state=checked]:[&_span]:rtl:-translate-x-2.5"
        aria-describedby={`${id}-description`}
        {...restProps}
      />
      <div className="flex grow items-center gap-3">
        {icon && <div className="size-5 text-muted-foreground">{icon}</div>}
        <div className="grid grow gap-2">
          <Label>{title}</Label>
          <p id={`${id}-description`} className="text-muted-foreground text-xs">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};
