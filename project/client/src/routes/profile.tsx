import { createFileRoute } from "@tanstack/react-router";
import "../styles/profile.scss";
import EditBox from "../components/EditBox";
import { FaRegUserCircle } from "react-icons/fa";
import { UserFull } from "../models/user";
import { useState } from "react";
import Organization from "../models/organization";
import $api from "../http/axios-client";
import DateExtended from "../ModifiedClasses/DateExtended";
import UserIcon from "../components/UserIcon";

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
          {/* <FaRegUserCircle /> */}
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
          <form>
            <div className="password-container">
              <div>
                <label>New Password</label>
                <input type="password"></input>
              </div>

              <div>
                <label>Confirm Password</label>
                <input type="password"></input>
              </div>

              <button type="submit">Change Password</button>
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
