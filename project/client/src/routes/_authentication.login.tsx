import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import msLogo from "../assets/Microsoft-logo.png";
import { useState } from "react";
import { useForm } from "react-hook-form";
import $api from "../http/axios-client";
import { AxiosError } from "axios";
import { UserDataSafe } from "../models/user";
import useAuthStore from "../store/authStore";

type Inputs = {
  email: string;
  password: string;
};

export const Route = createFileRoute("/_authentication/login")({
  component: RouteComponent,
});

function RouteComponent() {
  const { register, handleSubmit } = useForm<Inputs>();
  const [error, setError] = useState("");
  const navigate = useNavigate({ from: "/login" });
  const login = useAuthStore((state) => state.login);

  const processLogin = async (data: Inputs) => {
    const result = await login(data.email, data.password);
    setError(result);

    if (result === "success") {
      await navigate({ to: "/" });
    }
  };

  return (
    <>
      <h1>Sign in</h1>
      <div className="form-container">
        <form autoComplete="on" onSubmit={handleSubmit(processLogin)}>
          <input type="email" placeholder="Email" {...register("email")} />
          <input
            type="password"
            placeholder="Password"
            {...register("password")}
          />
          <div className="password-reset">
            <Link to="/password-reset">Forgot password</Link>
          </div>

          <div className="error-block">{error}</div>

          <div className="action-button">
            <button className="sign-form" type="submit">
              Sign in
            </button>
          </div>
        </form>

        <p>
          Not a member yet? <Link to="/registration">Sign up.</Link>
        </p>

        <hr />

        <div className="alternative">
          <div className="alternative-sign">or login with</div>
          <button className="ms-button" type="button">
            <div>Microsoft Account</div>
            <img src={msLogo} />
          </button>
        </div>
      </div>
    </>
  );
}
