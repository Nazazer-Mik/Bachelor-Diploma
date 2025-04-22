import { createFileRoute, Link } from "@tanstack/react-router";
import "../styles/user.scss";
import $api from "../http/axios-client";
import { UserDataFull } from "../models/user";
import useAuthStore from "../store/authStore";
import { useEffect, useState } from "react";
import URLEncryption from "../services/url-encryption-service";
import UserIcon from "../components/SVG/UserIcon";
import { usePopup } from "../CustomHooks/ModalPopup";
import { CgClose } from "react-icons/cg";
import DateExtended from "../ModifiedClasses/DateExtended";
import Check from "../components/SVG/Check";

export const Route = createFileRoute("/users/$id")({
  component: RouteComponent,
});

function RouteComponent() {
  const encodedId = Route.useParams().id;
  const selfEmail = useAuthStore((state) => state.user?.email) || "";

  const [userData, setUserData] = useState<UserDataFull>();
  const { showPopup } = usePopup();

  const loadUserData = async () => {
    const decodedId = URLEncryption.decryptPart(encodedId, selfEmail);

    const res = await $api.get(`/users/${decodedId}`);
    setUserData(res.data);
  };

  const copyEmail = () => {
    if (userData?.email) {
      navigator.clipboard.writeText(userData.email);
      showPopup("Email copied to the clipboard!");
    }
  };

  useEffect(() => {
    if (selfEmail) loadUserData();
  }, [selfEmail]);

  return (
    <div className="user-page-container">
      <div className="user-window">
        <div className="user-header">
          <UserIcon />
          <div>
            <h2>{`${userData?.firstName} ${userData?.lastName}`}</h2>
            <h3>{userData?.role}</h3>
          </div>
        </div>
        <div className="user-body">
          <p>
            Email:
            <u title="Copy Email" onClick={copyEmail}>
              {userData?.email}
            </u>
          </p>
          <p>
            Joined on:
            <u>{new DateExtended(userData?.created).buildWordDate()}</u>
          </p>
        </div>

        <div className="user-footer">
          <p>
            This user is new. Would you like to grant them access to the system?
          </p>
          <Check />
        </div>
        <Link to="/users" className="close">
          <CgClose />
        </Link>
      </div>
    </div>
  );
}
