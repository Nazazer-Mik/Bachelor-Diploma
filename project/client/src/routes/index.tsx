import { createFileRoute } from "@tanstack/react-router";
import "../styles/dashboard.scss";
import TextInfoBlock from "../components/DashboardComponents/TextInfoBlock";

export const Route = createFileRoute("/")({
  component: HomeComponent,
});

function HomeComponent() {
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
            <TextInfoBlock title="Current Projects" value={12} />
            <TextInfoBlock title="Total projects" value={57} />
            <TextInfoBlock title="Total users" value={102} />
          </div>
          <div className="half">
            <TextInfoBlock title="User to approve" value={4} />
            <TextInfoBlock title="Total groups" value={6} />
            <TextInfoBlock title="Avg. Project Length" value={4} />
          </div>
        </div>
        <div className="bottom">
          <div>.</div>
          <div>.</div>
        </div>
      </div>
    </div>
  );
}
