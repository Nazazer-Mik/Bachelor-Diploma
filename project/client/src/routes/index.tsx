import { createFileRoute } from "@tanstack/react-router";
import "../styles/dashboard.scss";
import TextInfoBlock from "../components/DashboardComponents/TextInfoBlock";
import $api from "../http/axios-client";
import UserIcon from "../components/SVG/UserIcon";
import useAuthStore from "../store/authStore";
import UserProfilePopup from "../components/UserProfilePopup";
import { useState } from "react";
import {
  Area,
  AreaChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { FaUsers } from "react-icons/fa";
import { FaUsersGear, FaUsersLine } from "react-icons/fa6";
import { PiProjectorScreenChartFill } from "react-icons/pi";
import { PiProjectorScreenFill } from "react-icons/pi";

async function fetchDashboardData() {
  const res = await $api.get("/dashboard");
  return res.data;
}

export const Route = createFileRoute("/")({
  loader: fetchDashboardData,
  component: HomeComponent,
});

interface ProjectTimelineI {
  creation_day: string;
  project_count: number;
}

function fillMissingDates(data: ProjectTimelineI[]) {
  const parseDate = (str: string) => new Date(str);
  const formatDate = (date: Date) => date.toISOString().split("T")[0];

  const minDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const maxDate = new Date();

  const filledData = [];
  for (let d = new Date(minDate); d <= maxDate; d.setDate(d.getDate() + 1)) {
    const dateStr = formatDate(d);
    const existing = data.find(
      (item) => formatDate(parseDate(item.creation_day)) === dateStr
    );

    filledData.push(
      existing
        ? {
            ...existing,
            creation_day: formatDate(parseDate(existing.creation_day)),
          }
        : { creation_day: dateStr, project_count: 0 }
    );
  }

  return filledData;
}

function HomeComponent() {
  const data = Route.useLoaderData();
  const headerInfo = data.general;
  const userData = useAuthStore((state) => state.user);
  const statusesData = data.projectsStatuses;
  const projectsTimeline = data.projectsTimeline as ProjectTimelineI[];

  const menuState = useState<boolean>(false);

  const countMaxProjectsY =
    Math.ceil(
      projectsTimeline
        .map((obj: any) => obj.project_count)
        .reduce((curr: number, obj: number) => Math.max(curr, Number(obj)), 0) /
        10
    ) * 10;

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
          <div className="popup-container">
            <UserProfilePopup
              menuState={{ visible: menuState[0], setVisible: menuState[1] }}
            />
          </div>
        </div>
      </div>
      <div className="items-container">
        <div className="top">
          <div className="half">
            <TextInfoBlock
              title="Current Projects"
              value={headerInfo.currentProjects}
              svg={<PiProjectorScreenChartFill />}
            />
            <TextInfoBlock
              title="Total projects"
              value={headerInfo.totalProjects}
              svg={<PiProjectorScreenFill />}
            />
            <TextInfoBlock
              title="Total users"
              value={headerInfo.users}
              svg={<FaUsers />}
            />
          </div>
          <div className="half">
            <TextInfoBlock
              title="Users to approve"
              value={headerInfo.unapprovedUsers}
              svg={<FaUsersGear />}
            />
            <TextInfoBlock
              title="Total groups"
              value={headerInfo.groups}
              svg={<FaUsersLine />}
            />
            <TextInfoBlock
              title="Avg. Project Length"
              value={headerInfo.avgProjectLength + " days"}
            />
          </div>
        </div>
        <div className="bottom">
          <div>
            <h3>Number of Projects by Status</h3>
            <ResponsiveContainer width="100%">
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
                  stroke="#49c6e5"
                  fill="#49c6e5"
                  fillOpacity={0.6}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div>
            <h3>Project Creation Timeline</h3>
            <ResponsiveContainer width="100%">
              <AreaChart
                data={fillMissingDates(projectsTimeline)}
                margin={{
                  top: 20,
                  right: 20,
                  bottom: 60,
                }}
              >
                <XAxis
                  dataKey="creation_day"
                  label={{
                    value: "Date",
                    position: "insideMiddle",
                    dy: 20,
                  }}
                />
                <YAxis
                  min={0}
                  max={countMaxProjectsY}
                  domain={[0, countMaxProjectsY]}
                  type="number"
                  label={{
                    value: "Number of projects created",
                    angle: -90,
                    position: "insideMiddle",
                  }}
                />
                <Area dataKey="project_count" stroke="#49c6e5" fill="#49c6e5" />
                <Tooltip
                  labelFormatter={(value) => `Date: ${value}`}
                  formatter={(value, name) => [`${value}`, "Projects created"]}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
