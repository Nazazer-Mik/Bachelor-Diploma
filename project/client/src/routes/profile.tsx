import { createFileRoute } from "@tanstack/react-router";
import "../styles/profile.scss";
import EditBox from "../components/EditBox";
import { FaRegUserCircle } from "react-icons/fa";

export const Route = createFileRoute("/profile")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="user-profile-page">
      <div className="grid-container">
        <div className="item-name">
          <div>
            <EditBox />
          </div>
          <h1>Nazar Mikhailychenko</h1>
          <p className="joined-on">Joined on 19.01.2005</p>
        </div>
        <div className="item-avatar">
          <FaRegUserCircle />
        </div>
        <div className="item-credentials">
          <form>
            <div>
              <label>Email address</label>
              <EditBox />
              <p>nazar.mikhailichenko05@gmail.com</p>
            </div>

            <div>
              <label>New Password</label>
              <input type="password"></input>
            </div>

            <div>
              <label>Confirm Password</label>
              <input type="password"></input>
            </div>
          </form>
        </div>
        <div className="item-organization">
          <form>
            <div>
              <label>Organization</label>
              <p>Kentucky Fried Chicken</p>
            </div>
            <div>
              <label>Role</label>
              <EditBox />
              <p>Higher Guru</p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
