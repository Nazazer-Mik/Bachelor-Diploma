import { createFileRoute, Link } from "@tanstack/react-router";
import "../styles/dashboard.scss";
import TextInfoBlock from "../components/DashboardComponents/TextInfoBlock";
import $api from "../http/axios-client";
import UserIcon from "../components/SVG/UserIcon";
import useAuthStore from "../store/authStore";
import UserProfilePopup from "../components/UserProfilePopup";
import { useState } from "react";
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from "recharts";
import { Tooltip } from "@mui/material";

async function fetchDashboardData() {
  const res = await $api.get("/dashboard");
  return res.data;
}

export const Route = createFileRoute("/")({
  loader: fetchDashboardData,
  component: HomeComponent,
});

function HomeComponent() {
  const data = Route.useLoaderData();
  const headerInfo = data.general;
  const userData = useAuthStore((state) => state.user);
  const statusesData = data.projectsStatuses;

  const menuState = useState<boolean>(false);

  console.log(data);

  return (
    <div className="dashboard-container">
      <div className="header">
        <h1>Dashboard</h1>
        <h2>
          Welcome to <b>Take@Vote</b> Web Portal!
        </h2>
        <div
          className="profile-icon-container"
          onClick={() => menuState[1](true)}
        >
          <h3>{userData?.firstName + " " + userData?.lastName}</h3>
          <UserIcon />
          <UserProfilePopup
            menuState={{ visible: menuState[0], setVisible: menuState[1] }}
          />
        </div>
      </div>
      <div className="items-container">
        <div className="top">
          <div className="half">
            <TextInfoBlock
              title="Current Projects"
              value={headerInfo.currentProjects}
            />
            <TextInfoBlock
              title="Total projects"
              value={headerInfo.totalProjects}
            />
            <TextInfoBlock title="Total users" value={headerInfo.users} />
          </div>
          <div className="half">
            <TextInfoBlock
              title="Users to approve"
              value={headerInfo.unapprovedUsers}
            />
            <TextInfoBlock title="Total groups" value={headerInfo.groups} />
            <TextInfoBlock
              title="Avg. Project Length"
              value={headerInfo.avgProjectLength + " days"}
            />
          </div>
        </div>
        <div className="bottom">
          <div>
            <h3>Number of Projects by Status</h3>
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart
                cx="50%"
                cy="50%"
                outerRadius="80%"
                data={statusesData}
              >
                <PolarGrid />
                <PolarAngleAxis dataKey="status" />
                <PolarRadiusAxis />
                <Radar
                  name="Projects by status"
                  dataKey="quantity"
                  stroke="#8884d8"
                  fill="#8884d8"
                  fillOpacity={0.6}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div>
            <h3>Project Creation Timeline</h3>
          </div>
        </div>
      </div>
    </div>
  );
}
