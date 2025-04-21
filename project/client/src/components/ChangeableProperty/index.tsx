import { UseFormRegister } from "react-hook-form";

interface ChangeablePropertyType {
  defaultValues: string[];
  editMode: boolean;
  formRegister: UseFormRegister<any>;
  names: string[];
  error?: string;
  fieldType?: "input" | "textarea";
}

export default function ChangeableProperty({
  defaultValues,
  editMode,
  formRegister,
  names,
  error = "",
  fieldType = "input",
}: ChangeablePropertyType) {
  return (
    <>
      {editMode ? (
        names.map((n, i) =>
          fieldType === "input" ? (
            <input
              type="text"
              {...formRegister(n)}
              defaultValue={defaultValues[i]}
              required={true}
              style={{ borderColor: error ? "#cd0000" : "#dfe0e0" }}
              key={defaultValues[i]}
            />
          ) : (
            <textarea
              {...formRegister(n)}
              defaultValue={defaultValues[i]}
              required={true}
              style={{ borderColor: error ? "#cd0000" : "#dfe0e0" }}
              key={defaultValues[i]}
            />
          )
        )
      ) : (
        <p>{defaultValues.join(" ")}</p>
      )}
    </>
  );
}
