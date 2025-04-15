import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import $api from "../http/axios-client";

export const Route = createFileRoute("/groups/$id")({
  component: RouteComponent,
});

function RouteComponent() {
  const groupId = Route.useParams().id;

  useEffect(() => {
    const fetch = async () => {
      const res = await $api.get(`/groups/${groupId}`);
      console.log(res);
    };
    fetch();
  }, []);

  return <>Hello id {groupId}</>;
}
