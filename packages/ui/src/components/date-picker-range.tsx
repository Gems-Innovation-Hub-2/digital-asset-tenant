import { type DateRange } from "react-day-picker";
import { useState } from "react";
import { ChevronDownIcon } from "lucide-react";
import { Button } from "./button";
import { Calendar } from "./calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { format } from "date-fns";

interface DatePickerRangeProps {
  placeholder?: string;
  value?: DateRange | undefined;
  onChange?: (range: DateRange | undefined) => void;
}

const displayDateRange = (
  value: DateRange | undefined,
  placeholder = "Pick a date",
) => {
  if (value?.from && value.to) {
    return `${format(value.from, "d MMMM yyyy")} - ${format(value.to, "d MMMM yyyy")}`;
  }

  if (value?.from && !value.to) {
    return `${format(value.from, "d MMMM yyyy")} - ...`;
  }

  return placeholder;
};

export const DatePickerRange = ({
  placeholder = "Pick a date",
  value,
  onChange,
}: DatePickerRangeProps) => {
  const [internalRange, setInternalRange] = useState<DateRange | undefined>(
    value,
  );

  const handleSelect = (range: DateRange | undefined) => {
    setInternalRange(range);
    onChange?.(range);
  };

  return (
    <Popover>
      <PopoverTrigger>
        <Button
          variant="outline"
          id="dates"
          className="w-full justify-between font-normal"
        >
          {displayDateRange(value, placeholder)}
          <ChevronDownIcon />
        </Button>
      </PopoverTrigger>

      <PopoverContent className="w-auto overflow-hidden p-0" align="start">
        <Calendar
          mode="range"
          selected={value ?? internalRange}
          onSelect={handleSelect}
        />
      </PopoverContent>
    </Popover>
  );
};
