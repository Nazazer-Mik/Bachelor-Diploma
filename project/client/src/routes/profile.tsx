import { createFileRoute } from "@tanstack/react-router";
import "../styles/profile.scss";
import EditBox from "../components/EditBox";
import { ReactNode, useEffect, useRef, useState } from "react";
import $api from "../http/axios-client";
import DateExtended from "../ModifiedClasses/DateExtended";
import UserIcon from "../components/UserIcon";
import { useForm } from "react-hook-form";
import ValidationError from "../exceptions/validation-error";
import DataValidationService from "../services/validation-service";
import { BsCheckCircle } from "react-icons/bs";
import ChangeableProperty from "../components/ChangeableProperty";
import useUserStore from "../store/userStore";
import useAuthStore from "../store/authStore";

export const Route = createFileRoute("/profile")({
  component: RouteComponent,
});

function RouteComponent() {
  const { user, organization, fetchUserData } = useUserStore();
  const { checkAuth } = useAuthStore();

  useEffect(() => {
    if (!user || !organization) {
      fetchUserData();
    }
  }, [user, organization]);

  // Password Change Tools
  type PasswordInputs = {
    password: string;
    repeat: string;
  };
  const passwordButton = useRef<HTMLButtonElement | null>(null);
  const [passwordButtonText, setPasswordButtonText] =
    useState<ReactNode>("Change Password");
  const passwordForm = useForm<PasswordInputs>();
  const [passwordError, setPasswordError] = useState("");
  const passwordErrorMsg = "Passwords must match.";
  const updatePassword = async (data: PasswordInputs) => {
    try {
      if (data.password !== data.repeat) {
        throw ValidationError.InvalidUserField(passwordErrorMsg);
      }

      DataValidationService.checkPassword(data.password);

      await $api.put("authentication/change", {
        type: "password",
        password: data.password,
      });

      setPasswordError("");
      passwordForm.reset();
      if (!passwordButton.current) {
        return;
      }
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
    } catch (e) {
      if (e instanceof ValidationError) {
        console.log(e.message);
        setPasswordError(e.fieldInfo || "");
      }
    }
  };

  // Role change tools
  type RoleData = { role: string };
  const roleForm = useForm<RoleData>();
  const [roleEditMode, setRoleEditMode] = useState(false);
  const [roleError, setRoleError] = useState("");
  const submitRole = async (data: RoleData) => {
    if (data.role === user?.role) {
      setRoleEditMode(false);
      setRoleError("");
      return;
    }

    try {
      if (data.role.length < 2) {
        throw ValidationError.InvalidUserField(
          "Role must be at least 2 characters."
        );
      }

      await $api.put("authentication/change", {
        type: "role",
        role: data.role,
      });

      setRoleEditMode(false);
      setRoleError("");
      await fetchUserData();
    } catch (e) {
      if (e instanceof ValidationError) {
        console.log(e.message);
        setRoleError(e.fieldInfo || "");
      }
    }
  };

  // Email change tools
  type EmailData = { email: string };
  const emailForm = useForm<EmailData>();
  const [emailEditMode, setEmailEditMode] = useState(false);
  const [emailError, setEmailError] = useState("");
  const submitEmail = async (data: EmailData) => {
    if (data.email === user?.email) {
      setEmailEditMode(false);
      setEmailError("");
      return;
    }

    try {
      DataValidationService.checkEmail(data.email);

      await $api.put("authentication/change", {
        type: "email",
        email: data.email,
      });

      setEmailEditMode(false);
      setEmailError("");
      await checkAuth();
      await fetchUserData();
    } catch (e) {
      if (e instanceof ValidationError) {
        console.log(e.message);
        setEmailError(e.fieldInfo || "");
      }
    }
  };

  // Name change tools
  type NameData = { firstName: string; lastName: string };
  const nameForm = useForm<NameData>();
  const [nameEditMode, setNameEditMode] = useState(false);
  const [nameError, setNameError] = useState("");
  const submitName = async (data: NameData) => {
    if (
      data.firstName === user?.firstName &&
      data.lastName === user?.lastName
    ) {
      setNameEditMode(false);
      setNameError("");
      return;
    }

    try {
      DataValidationService.checkName(data.firstName, "Fisrt");
      DataValidationService.checkName(data.lastName, "Last");

      await $api.put("authentication/change", {
        type: "name",
        firstName: data.firstName,
        lastName: data.lastName,
      });

      setNameEditMode(false);
      setNameError("");
      await fetchUserData();
    } catch (e) {
      if (e instanceof ValidationError) {
        console.log(e.message);
        setNameError(e.fieldInfo || "");
      }
    }
  };

  return (
    <div className="user-profile-page">
      <div className="grid-container">
        <div className="item-name">
          <form onSubmit={nameForm.handleSubmit(submitName)}>
            <div>
              <EditBox
                hoverText="Change Name"
                onClick={() => setNameEditMode(!nameEditMode)}
                editMode={nameEditMode}
              />
            </div>
            <ChangeableProperty
              defaultValues={[user?.firstName || "", user?.lastName || ""]}
              editMode={nameEditMode}
              formRegister={nameForm.register}
              names={["firstName", "lastName"]}
              error={nameError}
            />
            <p className="error-field">{nameError}</p>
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
          <form onSubmit={emailForm.handleSubmit(submitEmail)}>
            <div>
              <label>Email address</label>
              <div>
                <EditBox
                  hoverText="Change Email address"
                  onClick={() => setEmailEditMode(!emailEditMode)}
                  editMode={emailEditMode}
                />
                <ChangeableProperty
                  defaultValues={[user?.email || ""]}
                  editMode={emailEditMode}
                  formRegister={emailForm.register}
                  names={["email"]}
                  error={emailError}
                />
              </div>
              <p className="error-field">{emailError}</p>
            </div>
          </form>
          <hr />
          <form onSubmit={passwordForm.handleSubmit(updatePassword)}>
            <div className="password-container">
              <div>
                <label htmlFor="password-first">New Password</label>
                <input
                  type="password"
                  id="password-first"
                  {...passwordForm.register("password")}
                  required={true}
                  style={{ borderColor: passwordError ? "#cd0000" : "#dfe0e0" }}
                />
              </div>

              <div>
                <label htmlFor="password-repeat">Confirm Password</label>
                <input
                  type="password"
                  id="password-repeat"
                  {...passwordForm.register("repeat")}
                  required={true}
                  style={{
                    borderColor:
                      passwordError === passwordErrorMsg
                        ? "#cd0000"
                        : "#dfe0e0",
                  }}
                />
              </div>

              <p className="error-field">{passwordError}</p>

              <button type="submit" ref={passwordButton}>
                {passwordButtonText}
              </button>
            </div>
          </form>
        </div>
        <div className="item-organization">
          <form onSubmit={roleForm.handleSubmit(submitRole)}>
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
                  onClick={() => setRoleEditMode(!roleEditMode)}
                  editMode={roleEditMode}
                />
                <ChangeableProperty
                  defaultValues={[user?.role || ""]}
                  editMode={roleEditMode}
                  formRegister={roleForm.register}
                  names={["role"]}
                  error={roleError}
                />
              </div>
              <p className="error-field">{roleError}</p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
