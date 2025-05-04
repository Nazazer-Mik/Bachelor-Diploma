import React, { Dispatch, SetStateAction } from "react";
import { ModalWindow, ModalWindowRow } from "../../ModalWindow";
import CommonInput from "../../CommonInput";
import CommonTextarea from "../../CommonTextarea";
import { useForm } from "react-hook-form";

interface AddProjectWindowProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  onSubmit: (data: ProjectFormInputs) => void;
}

export type ProjectFormInputs = {
  name: string;
  description: string;
  startDate: Date;
  endDate: Date;
};

export default function AddProjectWindow({
  open,
  setOpen,
  onSubmit,
}: AddProjectWindowProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitted },
  } = useForm<ProjectFormInputs>();

  // Validation error handling
  const requiredFieldMsg = (field: string) => `Please fill the ${field} field.`;
  const pastDateMsg = (field: string) => `${field} can't be in past!`;

  const validateDate = (date: Date, field: string) => {
    const today = new Date(new Date().toDateString()).getTime();
    const dateSeconds = date.getTime();

    if (dateSeconds < today) {
      return pastDateMsg(field);
    }
  };

  const validateEndDate = (date: Date, inputs: ProjectFormInputs) => {
    const pastCheck = validateDate(date, "End Date");
    if (pastCheck) return pastCheck;

    // Check if start date is empty yet
    if (!inputs.startDate.getDate()) return;

    if (date.getTime() <= inputs.startDate.getTime()) {
      return "End Date must be at least 1 day after start date!";
    }
  };

  const showError = () => {
    return Object.entries(errors)[0]?.[1].message;
  };

  const processSubmit = async (data: ProjectFormInputs) => {
    await onSubmit(data);
    reset();
    setOpen(false);
  };

  return (
    <ModalWindow
      title="Create New Project"
      type="form"
      open={open}
      onClose={() => {
        setOpen(false);
        reset();
      }}
      onSubmit={handleSubmit(processSubmit)}
    >
      <ModalWindowRow>
        <label>Project Name: </label>
        <CommonInput
          value=""
          onChange={() => {}}
          type="text"
          formProps={register("name", { required: requiredFieldMsg("Name") })}
          showError={Boolean(isSubmitted && errors.name)}
        />
      </ModalWindowRow>
      <ModalWindowRow>
        <label>Description: </label>
        <CommonTextarea
          value=""
          onChange={() => {}}
          formProps={register("description", {
            required: requiredFieldMsg("Description"),
          })}
          showError={Boolean(isSubmitted && errors.description)}
        />
      </ModalWindowRow>
      <ModalWindowRow>
        <label>Start Date: </label>
        <CommonInput
          value=""
          onChange={() => {}}
          type="date"
          formProps={register("startDate", {
            required: requiredFieldMsg("Start Date"),
            valueAsDate: true,
            validate: (date: Date) => validateDate(date, "Start Date"),
          })}
          showError={Boolean(isSubmitted && errors.startDate)}
        />
      </ModalWindowRow>
      <ModalWindowRow>
        <label>End Date: </label>
        <CommonInput
          value=""
          onChange={() => {}}
          type="date"
          formProps={register("endDate", {
            required: requiredFieldMsg("End Date"),
            valueAsDate: true,
            validate: validateEndDate,
          })}
          showError={Boolean(isSubmitted && errors.endDate)}
        />
      </ModalWindowRow>

      {isSubmitted && errors && (
        <p className="group-creation-error">{showError()}</p>
      )}
    </ModalWindow>
  );
}
