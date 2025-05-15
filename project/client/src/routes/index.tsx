import { createFileRoute } from "@tanstack/react-router";
import "../styles/dashboard.scss";
import TextInfoBlock from "../components/DashboardComponents/TextInfoBlock";
import $api from "../http/axios-client";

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

  console.log(data);

  return (
    <div className="dashboard-container">
      <div className="header">
        <h1>Dashboard</h1>
        <h2>
          Welcome to <b>Take@Vote</b> Web Portal!
        </h2>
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
            <h3>Number of Projects per Status</h3>
          </div>
          <div>
            <h3>Project Creation Timeline</h3>
          </div>
        </div>
      </div>
    </div>
  );
}
