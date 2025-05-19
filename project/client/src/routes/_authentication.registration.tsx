import { createFileRoute, Link } from "@tanstack/react-router";
import "../styles/authentication.scss";
import msLogo from "../assets/Microsoft-logo.png";
import { useState } from "react";
import $api from "../http/axios-client";
import Organization from "../models/organization";
import { useForm } from "react-hook-form";
import { AxiosError } from "axios";
import { SiTicktick } from "react-icons/si";
import useAuthStore from "../store/authStore";
import PasswordEye from "../components/PasswordEye";

async function fetchOrganizations() {
  return (await $api.get("organizations")).data;
}

export type registrationFieldInputs = {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  organization: string;
  role: string;
};

export const Route = createFileRoute("/_authentication/registration")({
  loader: fetchOrganizations,
  component: RouteComponent,
});

function RouteComponent() {
  const dataLoaded = Route.useLoaderData() as {
    organizations: Organization[];
  };
  const [page, setPage] = useState(1);
  const { register, handleSubmit } = useForm<registrationFieldInputs>();
  const [error, setError] = useState("");
  const registration = useAuthStore((state) => state.register);
  const [showPassword, setShowPassword] = useState(false);

  const showOrgs = () =>
    dataLoaded.organizations.map((o) => <option key={o.id}>{o.name}</option>);

  const processNextAction = async (data: registrationFieldInputs) => {
    const result = await registration(data, page, setPage);
    setError(result);
  };

  return (
    <>
      {page !== 3 && <h1>Create Account</h1>}
      <div className="form-container">
        <form autoComplete="on" onSubmit={handleSubmit(processNextAction)}>
          <div
            style={{ height: page === 1 ? "auto" : 0, overflow: "hidden" }}
            className="inputs"
          >
            <input
              type="text"
              placeholder="First Name"
              maxLength={25}
              {...register("first_name")}
            />
            <input
              type="text"
              placeholder="Last Name"
              maxLength={25}
              {...register("last_name")}
            />
            <input
              type="email"
              placeholder="Email"
              maxLength={50}
              {...register("email")}
            />
            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                maxLength={25}
                {...register("password")}
              />
              <PasswordEye open={showPassword} setOpen={setShowPassword} />
            </div>
          </div>

          <div
            style={{ height: page === 2 ? "auto" : 0, overflow: "hidden" }}
            className="inputs"
          >
            <label htmlFor="organization">Choose your organization:</label>
            <select id="organizaiton" {...register("organization")}>
              <option></option>
              {showOrgs()}
            </select>
            <label htmlFor="role"> Specify your current role: </label>
            <input
              type="text"
              id="role"
              placeholder="Current Role"
              maxLength={25}
              {...register("role")}
            />
          </div>

          {page !== 3 && (
            <>
              <div className="error-block">{error}</div>
              <div className="action-button">
                {page > 1 && (
                  <button
                    className="sign-form"
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setPage(page - 1);
                    }}
                  >
                    Back
                  </button>
                )}
                <button className="sign-form" type="submit">
                  {page === 1 ? "Next" : "Sign Up"}
                </button>
              </div>
            </>
          )}
        </form>

        {page === 1 && (
          <>
            <p>
              Already have an account? <Link to="/login">Sign in.</Link>
            </p>

            <hr />

            <div className="alternative">
              <div className="alternative-sign">or sign up with</div>
              <button className="ms-button" type="button">
                <div>Microsoft Account</div>
                <img src={msLogo} />
              </button>
            </div>
          </>
        )}

        {page === 3 && (
          <div className="reg-success">
            <SiTicktick />
            <h2>Congratulations!</h2>
            <p>
              You have successfully registered! Please check your email for the
              verification link and <Link to="/login"> log in.</Link>
            </p>
          </div>
        )}
      </div>
    </>
  );
}
