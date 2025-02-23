import { UseFormRegister } from "react-hook-form";

interface ChangeablePropertyType {
  defaultValues: string[];
  editMode: boolean;
  formRegister: UseFormRegister<any>;
  names: string[];
  error?: string;
}

export default function ChangeableProperty({
  defaultValues,
  editMode,
  formRegister,
  names,
  error = "",
}: ChangeablePropertyType) {
  return (
    <>
      {editMode ? (
        names.map((n, i) => (
          <input
            type="text"
            {...formRegister(n)}
            defaultValue={defaultValues[i]}
            required={true}
            style={{ borderColor: error ? "#cd0000" : "#dfe0e0" }}
          />
        ))
      ) : (
        <p>{defaultValues.join(" ")}</p>
      )}
    </>
  );
}
