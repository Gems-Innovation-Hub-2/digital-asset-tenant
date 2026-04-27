import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@digital-asset/ui/components/select";
import { FILTER_STATUS_LIST } from "@digital-asset/constant";
import { parseAsString, useQueryState } from "nuqs";
import { CircleIcon } from "lucide-react";
import { Field, FieldLabel } from "@digital-asset/ui/components/field";

const statusParser = parseAsString.withDefault("");

type StatusFilterProps = {
  options?: { label: string; value: string; color: string }[];
};

export const StatusFilter = ({
  options = FILTER_STATUS_LIST,
}: StatusFilterProps) => {
  const [selectedStatus, setStatus] = useQueryState("status", statusParser);

  return (
    <Field className="w-45">
      <FieldLabel>Status</FieldLabel>
      <Select onValueChange={setStatus} value={selectedStatus}>
        <SelectTrigger>
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          {options.map((status) => (
            <SelectItem key={status.value} value={status.value}>
              <span className="flex items-center gap-2">
                <CircleIcon
                  className="size-2 rounded-full"
                  style={{
                    backgroundColor: status.color,
                    color: status.color,
                  }}
                />
                <span className="truncate">{status.label}</span>
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
};
