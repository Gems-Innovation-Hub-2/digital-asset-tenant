import { useId } from "react";
import { Input, type InputProps } from "./input";

export interface AmountInputProps extends InputProps {
  currency: string;
  locale?: string;
}

const CONTROL_KEYS = [
  "Backspace",
  "Delete",
  "Tab",
  "Escape",
  "Enter",
  "ArrowLeft",
  "ArrowRight",
];

const getDecimalSeparator = (formatter: Intl.NumberFormat) =>
  formatter.formatToParts(1.1).find((part) => part.type === "decimal")?.value ??
  ".";

const getGroupSeparator = (formatter: Intl.NumberFormat) =>
  formatter.formatToParts(1000).find((part) => part.type === "group")?.value ??
  ",";

const isControlKey = (key: string) => CONTROL_KEYS.includes(key);

const shouldPreventKey = (
  key: string,
  value: string,
  decimalSep: string,
  selectionStart: number,
) => {
  if (!/^\d$/.test(key) && key !== decimalSep) return true;
  if (key === decimalSep && value.includes(decimalSep)) return true;

  const hasDecimal = value.includes(decimalSep);
  const decimalPart = value.split(decimalSep)[1];
  const isAfterDecimal = selectionStart > value.indexOf(decimalSep);

  return hasDecimal && isAfterDecimal && (decimalPart?.length ?? 0) >= 2;
};

const sanitizeValue = (value: string, decimalSep: string) => {
  const regex = new RegExp(`[^0-9${decimalSep.replace(".", "\\.")}]`, "g");
  return value.replace(regex, "");
};

const limitDecimals = (value: string, decimalSep: string) => {
  const parts = value.split(decimalSep);
  if (parts.length > 2) {
    return `${parts[0] ?? ""}${decimalSep}${parts.slice(1).join("")}`;
  }
  if ((parts[1]?.length ?? 0) > 2) {
    return `${parts[0] ?? ""}${decimalSep}${parts[1]?.slice(0, 2) ?? ""}`;
  }
  return parts.join(decimalSep);
};

const parseRawValue = (formatted: string, groupSep: string) =>
  formatted.replace(new RegExp(`[${groupSep}]`, "g"), "");

const formatValue = (
  raw: string,
  decimalSep: string,
  formatter: Intl.NumberFormat,
) => {
  if (!raw || raw === decimalSep) return raw;
  const normalized = raw.replace(decimalSep, ".");
  const num = parseFloat(normalized);
  return isNaN(num) ? raw : formatter.format(num);
};

export const AmountInput = (props: AmountInputProps) => {
  const { currency, locale = "ms-MY", onChange, ...inputProps } = props;
  const id = useId();

  const formatter = new Intl.NumberFormat(locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });

  const decimalSep = getDecimalSeparator(formatter);
  const groupSep = getGroupSeparator(formatter);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const { key, currentTarget: input } = e;
    if (isControlKey(key)) return;
    if (
      shouldPreventKey(key, input.value, decimalSep, input.selectionStart ?? 0)
    ) {
      e.preventDefault();
    }
  };

  const handleChange: InputProps["onChange"] = (e) => {
    const sanitized = sanitizeValue(e.target.value, decimalSep);
    const value = limitDecimals(sanitized, decimalSep);
    if (e.target.value !== value) e.target.value = value;
    onChange?.(e);
  };

  const handleFocus: InputProps["onFocus"] = (e) => {
    if (e.target.value) {
      e.target.value = parseRawValue(e.target.value, groupSep);
    }
    inputProps.onFocus?.(e);
  };

  const handleBlur: InputProps["onBlur"] = (e) => {
    e.target.value = formatValue(e.target.value, decimalSep, formatter);
    inputProps.onBlur?.(e);
  };

  return (
    <div className="w-full space-y-2">
      <div className="relative">
        <Input
          {...inputProps}
          id={id}
          type="text"
          inputMode="decimal"
          className="peer pl-17"
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
        <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center justify-center pl-3 text-sm peer-disabled:opacity-50">
          {currency}
        </span>
      </div>
    </div>
  );
};
