import { Field, FieldLabel } from "@digital-asset/ui/components/field";
import { Input } from "@digital-asset/ui/components/input";

export const FileUpload = () => {
  return (
    <Field>
      <FieldLabel>Logo</FieldLabel>
      <div className="flex items-center gap-4">
        <Input type="file" accept="image/*" className="w-full" />
      </div>
    </Field>
  );
};
