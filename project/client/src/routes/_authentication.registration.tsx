import { createFileRoute, Link } from "@tanstack/react-router";
import "../styles/authentication.scss";
import msLogo from "../assets/Microsoft-logo.png";
import { useState } from "react";
import $api from "../http/axios-client";
import Organization from "../models/organization";
import { useForm } from "react-hook-form";
import { AxiosError } from "axios";
import { SiTicktick } from "react-icons/si";

async function fetchOrganizations() {
  return (await $api.get("organizations")).data;
}

type Inputs = {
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
  const { register, handleSubmit } = useForm<Inputs>();
  const [error, setError] = useState("");

  const showOrgs = () =>
    dataLoaded.organizations.map((o) => <option key={o.id}>{o.name}</option>);

  const processNextAction = async (data: Inputs) => {
    try {
      console.log(data);
      const response = await $api.post("authentication/registration", {
        userData: data,
        part: page,
      });

      setPage(page + 1);

      setError("");
    } catch (e) {
      if (e instanceof AxiosError) {
        if (e.status === 400) {
          setError(e.response?.data.fieldInfo);
        } else if (e.status === 500) {
          setError(e.response?.data.message);
        }
      }
    }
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
            <input
              type="password"
              placeholder="Password"
              maxLength={25}
              {...register("password")}
            />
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
