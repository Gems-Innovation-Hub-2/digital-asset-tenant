import { Field, FieldLabel } from "@digital-asset/ui/components/field";
import { Input } from "@digital-asset/ui/components/input";
import { parseAsString, useQueryState } from "nuqs";
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { useDebouncedCallback } from "use-debounce";

const nameParser = parseAsString.withDefault("");

const InputFilter = ({ placeholder = "Search" }: { placeholder?: string }) => {
  const [name, setName] = useQueryState("name", nameParser);
  const [localName, setLocalName] = useState(name);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    setLocalName(name);
  }, [name]);

  const updateName = useDebouncedCallback((value: string) => {
    setName(value || null);
  }, 800);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setLocalName(e.target.value);
    updateName(e.target.value);
  };

  return (
    <Input
      ref={inputRef}
      value={localName}
      placeholder={placeholder}
      onChange={handleChange}
    />
  );
};

export const SearchInputFilter = ({
  placeholder = "Search",
}: {
  placeholder?: string;
}) => {
  return (
    <Field className="w-80">
      <FieldLabel>Name</FieldLabel>
      <InputFilter placeholder={placeholder} />
    </Field>
  );
};
