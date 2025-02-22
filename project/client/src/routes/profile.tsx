import { createFileRoute } from "@tanstack/react-router";
import "../styles/profile.scss";
import EditBox from "../components/EditBox";
import { UserFull } from "../models/user";
import { ReactNode, useRef, useState } from "react";
import Organization from "../models/organization";
import $api from "../http/axios-client";
import DateExtended from "../ModifiedClasses/DateExtended";
import UserIcon from "../components/UserIcon";
import { useForm } from "react-hook-form";
import ValidationError from "../exceptions/validation-error";
import CredentialsValidatorService from "../services/validation-service";
import { BsCheckCircle } from "react-icons/bs";

interface PasswordInputs {
  password: string;
  repeat: string;
}

async function fetchUser(): Promise<UserFull> {
  return (await $api.get(`users/self`)).data;
}

async function fetchOrganization(id: string): Promise<Organization> {
  return (await $api.get(`organizations/${id}`)).data;
}

async function fetchFullUser() {
  const user = await fetchUser();
  const organization = await fetchOrganization(user.organizationId);
  return { user, organization };
}

export const Route = createFileRoute("/profile")({
  loader: fetchFullUser,
  component: RouteComponent,
});

function RouteComponent() {
  const userData = Route.useLoaderData();
  const [user, setUser] = useState<UserFull>(userData.user);
  const [organization, userOrganization] = useState<Organization>(
    userData.organization
  );

  // Password data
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

      CredentialsValidatorService.checkPassword(data.password);

      await $api.post("authentication/password/change", {
        password: data.password,
      });

      setPasswordError("");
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

  return (
    <div className="user-profile-page">
      <div className="grid-container">
        <div className="item-name">
          <div>
            <EditBox hoverText="Change Name" />
          </div>
          <h1>{user.firstName + " " + user.lastName}</h1>
          <p className="joined-on">
            Joined on {new DateExtended(user.created).buildStringDate()}
          </p>
        </div>
        <div className="item-avatar">
          <UserIcon />
        </div>
        <div className="item-credentials">
          <form>
            <div>
              <label>Email address</label>
              <EditBox hoverText="Change Email address" />
              <p>{user.email}</p>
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
          <form>
            <div>
              <label>Organization</label>
              {<p>{organization.name}</p>}
            </div>
            <hr />
            <div>
              <label>Role</label>
              <EditBox hoverText="Change Role" />
              <p>{user.role}</p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
