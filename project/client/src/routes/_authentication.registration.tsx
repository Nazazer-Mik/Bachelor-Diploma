import { createFileRoute, Link } from "@tanstack/react-router";
import "../styles/authentication.scss";
import msLogo from "../assets/Microsoft-logo.png";
import { useState } from "react";
import $api from "../http/axios-client";
import Organization from "../models/organization";

async function fetchOrganizations() {
  return (await $api.get("organizations")).data;
}

export const Route = createFileRoute("/_authentication/registration")({
  loader: fetchOrganizations,
  component: RouteComponent,
});

function RouteComponent() {
  const dataLoaded = Route.useLoaderData() as {
    organizations: Organization[];
  };
  const [page, setPage] = useState(1);

  const showOrgs = () =>
    dataLoaded.organizations.map((o) => <option key={o.id}>{o.name}</option>);

  return (
    <>
      <h1>Create Account</h1>
      <div className="form-container">
        <form autoComplete="on">
          {page === 1 ? (
            <>
              <input type="text" placeholder="First Name" name="signup-name" />
              <input
                type="text"
                placeholder="Last Name"
                name="signup-surname"
              />
              <input
                type="email"
                placeholder="Email"
                name="signup-name-email"
              />
              <input
                type="password"
                placeholder="Password"
                name="signup-name-email"
              />
            </>
          ) : (
            <>
              <label htmlFor="organization">Choose your organization:</label>
              <select id="organizaiton">
                <option></option>
                {showOrgs()}
              </select>
              <label htmlFor="role"> Specify your current role: </label>
              <input type="text" id="role" placeholder="Current Role" />
            </>
          )}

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
            <button
              className="sign-form"
              type={page === 1 ? "button" : "submit"}
              onClick={(e) => {
                e.preventDefault();
                setPage(page + 1);
              }}
            >
              {page === 1 ? "Next" : "Sign Up"}
            </button>
          </div>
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
      </div>
    </>
  );
}
