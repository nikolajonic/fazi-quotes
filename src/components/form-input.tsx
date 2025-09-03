import { Controller, useFormContext } from "react-hook-form";
import type { RegisterOptions } from "react-hook-form";

type Props = {
  name: string;
  label?: string;
  type?: string;
  rules?: RegisterOptions;
  placeholder?: string;
};

export default function FormInput({
  name,
  label,
  type = "text",
  rules,
  placeholder,
}: Props) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState: { error } }) => (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginBottom: "12px",
          }}
        >
          {label && <label htmlFor={name}>{label}</label>}

          <input
            id={name}
            {...field}
            type={type}
            placeholder={placeholder}
            style={{
              padding: "8px",
              fontSize: "16px",
              border: error ? "1px solid red" : "1px solid #ccc",
              borderRadius: "6px",
            }}
          />

          {error && (
            <span style={{ color: "red", fontSize: "12px", marginTop: "4px" }}>
              {error.message}
            </span>
          )}
        </div>
      )}
    />
  );
}
