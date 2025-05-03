import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { ProjectFullId, ProjectOption } from "../../../../models/project";
import { ModalWindow, ModalWindowRow } from "../../../ModalWindow";
import "./styles.scss";
import CommonInput from "../../../CommonInput";
import CommonTextarea from "../../../CommonTextarea";
import { useForm } from "react-hook-form";
import $api from "../../../../http/axios-client";
import OptionLine from "../OptionLine";
import PlaceholderWrapper from "../../../PlaceholderWrapper";

interface Props {
  project: ProjectFullId;
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}

export default function PageOptions({ project, open, setOpen }: Props) {
  const [options, setOptions] = useState<ProjectOption[]>([]);

  // OPTIONS FETCHING
  const fetchOptions = async () => {
    const res = await $api.get(`/projects/${project.id}/options`);

    setOptions(res.data);
  };

  useEffect(() => {
    fetchOptions();
  }, []);

  // OPTION CREATION
  type OptionFormInputs = {
    title: string;
    description: string;
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitted },
  } = useForm<OptionFormInputs>();

  const onWindowClose = () => {
    setOpen(false);
    reset();
  };

  const addProjectOption = async (data: OptionFormInputs) => {
    await $api.post(`/projects/${project.id}/options`, {
      title: data.title,
      description: data.description,
    });

    onWindowClose();
    await fetchOptions();
  };

  // OPTION REMOVAL
  const removeOption = async (id: number) => {
    await $api.delete(`/projects/${project.id}/options`, {
      params: { id },
    });

    await fetchOptions();
  };

  return (
    <>
      <div className="project-option-page">
        <PlaceholderWrapper itemName="options" contentArray={options}>
          {options.map((o) => (
            <OptionLine
              key={o.id}
              title={o.title}
              description={o.description}
              onDelete={() => removeOption(o.id)}
            />
          ))}
        </PlaceholderWrapper>
      </div>
      <ModalWindow
        type="form"
        title="Add new project option"
        open={open}
        onClose={onWindowClose}
        onSubmit={handleSubmit(addProjectOption)}
      >
        <ModalWindowRow>
          <label>Title: </label>
          <CommonInput
            type="text"
            value=""
            onChange={() => {}}
            placeholder="Short option name..."
            formProps={register("title", { required: true })}
            showError={Boolean(isSubmitted && errors.title)}
          />
        </ModalWindowRow>
        <ModalWindowRow>
          <label>Description: </label>
          <CommonTextarea
            value=""
            onChange={() => {}}
            placeholder="Provide a detailed explanation of this option..."
            formProps={register("description")}
          />
        </ModalWindowRow>
        {isSubmitted && errors.title && (
          <p className="group-creation-error">Please fill the title field.</p>
        )}
      </ModalWindow>
    </>
  );
}
