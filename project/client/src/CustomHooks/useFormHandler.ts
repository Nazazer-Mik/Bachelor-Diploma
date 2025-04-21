import { useEffect, useState } from "react";
import ValidationError from "../exceptions/validation-error";
import { DefaultValues, FieldValues, useForm } from "react-hook-form";
import useAuthStore from "../store/authStore";
import useUserStore from "../store/userStore";
import { AxiosError } from "axios";

interface UseFormHandlerType<T extends FieldValues> {
  validation: (data: T) => void;
  defaultValues: DefaultValues<T>;
  onSubmit: (data: T) => Promise<any>;
}

const useFormHandler = <T extends FieldValues>({
  validation,
  defaultValues,
  onSubmit,
}: UseFormHandlerType<T>) => {
  const [error, setError] = useState("");
  const form = useForm<T>({ defaultValues });
  const [editMode, setEditMode] = useState(false);
  const user = useUserStore();
  const { checkAuth } = useAuthStore();

  const submitForm = async (data: T) => {
    if (JSON.stringify(data) === JSON.stringify(defaultValues)) {
      setError("");
      setEditMode(false);
      return;
    }

    try {
      validation(data);

      await onSubmit(data);

      setError("");
      setEditMode(false);
      form.reset();

      await checkAuth();
      await user.fetchUserData();
    } catch (e) {
      if (e instanceof AxiosError) {
        if (e.status === 400) {
          const details = e.response?.data.fieldInfo;
          console.log(e.message);
          console.log(details);
          setError(details || "");
        }
      } else if (e instanceof ValidationError) {
        console.log(e.message);
        setError(e.fieldInfo || "");
      }
    }
  };

  return { error, form, submitForm, editMode, setEditMode };
};

export default useFormHandler;
