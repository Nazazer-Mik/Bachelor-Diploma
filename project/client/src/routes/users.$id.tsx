import { createFileRoute } from "@tanstack/react-router";
import "../styles/user.scss";
import $api from "../http/axios-client";
import { UserDataFull } from "../models/user";

async function loadUserData(id: string): Promise<UserDataFull> {
  const res = await $api.get(`/users/${id}`);
  return res.data;
}

export const Route = createFileRoute("/users/$id")({
  loader: (data) => loadUserData(data.params.id),
  component: RouteComponent,
});

function RouteComponent() {
  const userData = Route.useLoaderData();
  console.log(userData);

  return (
    <div className="user-page-container">
      <div className="user-window">
        <div className="user-header">id: {userData.firstName}</div>
        <div className="user-body">//</div>
      </div>
    </div>
  );
}
