import { createFileRoute } from "@tanstack/react-router";
import "../styles/user.scss";
import $api from "../http/axios-client";
import { UserDataFull } from "../models/user";
import { AES, enc } from "crypto-js";
import useAuthStore from "../store/authStore";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/users/$id")({
  component: RouteComponent,
});

function RouteComponent() {
  const encodedId = Route.useParams().id;
  const selfEmail = useAuthStore((state) => state.user?.email) || "";

  const [userData, setUserData] = useState<UserDataFull>();

  const loadUserData = async () => {
    const decodedId = AES.decrypt(
      enc.Base64.stringify(enc.Hex.parse(encodedId)),
      selfEmail
    ).toString(enc.Utf8);

    const res = await $api.get(`/users/${decodedId}`);
    setUserData(res.data);
  };

  useEffect(() => {
    loadUserData();
  });

  return (
    <div className="user-page-container">
      <div className="user-window">
        <div className="user-header">{userData?.firstName}</div>
        <div className="user-body">//</div>
      </div>
    </div>
  );
}
