import { createFileRoute } from "@tanstack/react-router";
import "../styles/profile.scss";
import EditBox from "../components/EditBox";
import { ReactNode, useEffect, useRef, useState } from "react";
import $api from "../http/axios-client";
import DateExtended from "../ModifiedClasses/DateExtended";
import UserIcon from "../components/SVG/UserIcon";
import { useForm } from "react-hook-form";
import ValidationError from "../exceptions/validation-error";
import DataValidationService from "../services/validation-service";
import { BsCheckCircle } from "react-icons/bs";
import ChangeableProperty from "../components/ChangeableProperty";
import useUserStore from "../store/userStore";
import useAuthStore from "../store/authStore";
import useFormHandler from "../CustomHooks/useFormHandler";
import {
  validateEmail,
  validateNames,
  validatePassword,
  validateRole,
} from "../services/formValidation";
import PasswordEye from "../components/PasswordEye";

export const Route = createFileRoute("/profile")({
  component: RouteComponent,
});

function RouteComponent() {
  const { user, organization, fetchUserData } = useUserStore();

  useEffect(() => {
    if (!user || !organization) {
      fetchUserData();
    }
  }, [user, organization]);

  // Password Change Tools
  const [passwordShow, setPasswordShow] = useState(false);
  const [passwordRepeatShow, setPasswordRepeatShow] = useState(false);

  type PasswordInputs = {
    password: string;
    repeat: string;
  };
  const passwordButton = useRef<HTMLButtonElement | null>(null);
  const [passwordButtonText, setPasswordButtonText] =
    useState<ReactNode>("Change Password");
  const passwordErrorMsg = "Passwords must match.";

  const updatePassword = async (data: PasswordInputs) => {
    await $api.put("authentication/change", {
      type: "password",
      password: data.password,
    });
    animateButton();
  };

  const animateButton = () => {
    if (!passwordButton.current) return;

    const buttonText = passwordButtonText;
    setPasswordButtonText(
      <>
        <BsCheckCircle />
        Completed!
      </>
    );
    passwordButton.current.style.backgroundColor = "#00bd9d";

    setTimeout(() => {
      if (!passwordButton.current) return;
      setPasswordButtonText(buttonText);
      passwordButton.current.style.backgroundColor = "#8bd7d2";
    }, 5000);
  };

  const passwordHandler = useFormHandler({
    validation: validatePassword,
    defaultValues: { password: "", repeat: "" },
    onSubmit: updatePassword,
  });

  // Role change tools
  type RoleData = { role: string };
  const rolePutHttp = async (data: RoleData) =>
    await $api.put("authentication/change", {
      type: "role",
      role: data.role,
    });
  const roleHandler = useFormHandler<RoleData>({
    validation: validateRole,
    defaultValues: { role: user?.role },
    onSubmit: rolePutHttp,
  });

  // Email change tools
  type EmailData = { email: string };
  const emailPutHttp = async (data: EmailData) => {
    await $api.put("authentication/change", {
      type: "email",
      email: data.email,
    });
  };
  const emailHandler = useFormHandler<EmailData>({
    validation: validateEmail,
    defaultValues: { email: user?.email },
    onSubmit: emailPutHttp,
  });

  // Name change tools
  type NameData = { firstName: string; lastName: string };
  const namePutHttp = async (data: NameData) => {
    await $api.put("authentication/change", {
      type: "name",
      firstName: data.firstName,
      lastName: data.lastName,
    });
  };
  const nameHandler = useFormHandler<NameData>({
    validation: validateNames,
    defaultValues: { firstName: user?.firstName, lastName: user?.lastName },
    onSubmit: namePutHttp,
  });

  return (
    <div className="user-profile-page">
      <div className="grid-container">
        <div className="item-name">
          <form
            onSubmit={nameHandler.form.handleSubmit(nameHandler.submitForm)}
          >
            <div>
              <EditBox
                hoverText="Change Name"
                onClick={() => nameHandler.setEditMode(!nameHandler.editMode)}
                editMode={nameHandler.editMode}
              />
            </div>
            <ChangeableProperty
              defaultValues={[user?.firstName || "", user?.lastName || ""]}
              editMode={nameHandler.editMode}
              formRegister={nameHandler.form.register}
              names={["firstName", "lastName"]}
              error={nameHandler.error}
            />
            <p className="error-field">{nameHandler.error}</p>
            <p className="joined-on">
              Joined on{" "}
              {new DateExtended(user?.created || "").buildStringDate()}
            </p>
          </form>
        </div>
        <div className="item-avatar">
          <UserIcon />
        </div>
        <div className="item-credentials">
          <form
            onSubmit={emailHandler.form.handleSubmit(emailHandler.submitForm)}
          >
            <div>
              <label>Email address</label>
              <div>
                <EditBox
                  hoverText="Change Email address"
                  onClick={() =>
                    emailHandler.setEditMode(!emailHandler.editMode)
                  }
                  editMode={emailHandler.editMode}
                />
                <ChangeableProperty
                  defaultValues={[user?.email || ""]}
                  editMode={emailHandler.editMode}
                  formRegister={emailHandler.form.register}
                  names={["email"]}
                  error={emailHandler.error}
                />
              </div>
              <p className="error-field">{emailHandler.error}</p>
            </div>
          </form>
          <hr />
          <form
            onSubmit={passwordHandler.form.handleSubmit(
              passwordHandler.submitForm
            )}
          >
            <div className="password-container">
              <div>
                <label htmlFor="password-first">New Password</label>
                <div className="password-input-wrapper">
                  <input
                    type={passwordShow ? "text" : "password"}
                    id="password-first"
                    {...passwordHandler.form.register("password")}
                    required={true}
                    style={{
                      borderColor: passwordHandler.error
                        ? "#cd0000"
                        : "#dfe0e0",
                    }}
                  />
                  <PasswordEye open={passwordShow} setOpen={setPasswordShow} />
                </div>
              </div>

              <div>
                <label htmlFor="password-repeat">Confirm Password</label>
                <div className="password-input-wrapper">
                  <input
                    type={passwordRepeatShow ? "text" : "password"}
                    id="password-repeat"
                    {...passwordHandler.form.register("repeat")}
                    required={true}
                    style={{
                      borderColor:
                        passwordHandler.error === passwordErrorMsg
                          ? "#cd0000"
                          : "#dfe0e0",
                    }}
                  />
                  <PasswordEye
                    open={passwordRepeatShow}
                    setOpen={setPasswordRepeatShow}
                  />
                </div>
              </div>

              <p className="error-field">{passwordHandler.error}</p>

              <button type="submit" ref={passwordButton}>
                {passwordButtonText}
              </button>
            </div>
          </form>
        </div>
        <div className="item-organization">
          <form
            onSubmit={roleHandler.form.handleSubmit(roleHandler.submitForm)}
          >
            <div>
              <label>Organization</label>
              {<p>{organization?.name || ""}</p>}
            </div>
            <hr />
            <div>
              <label>Role</label>
              <div>
                <EditBox
                  hoverText="Change Role"
                  onClick={() => roleHandler.setEditMode(!roleHandler.editMode)}
                  editMode={roleHandler.editMode}
                />
                <ChangeableProperty
                  defaultValues={[user?.role || ""]}
                  editMode={roleHandler.editMode}
                  formRegister={roleHandler.form.register}
                  names={["role"]}
                  error={roleHandler.error}
                />
              </div>
              <p className="error-field">{roleHandler.error}</p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
