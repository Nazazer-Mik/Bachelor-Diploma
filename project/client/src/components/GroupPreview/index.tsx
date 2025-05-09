import { useNavigate } from "@tanstack/react-router";
import InitAvatar from "../InitAvatar";
import "./styles.scss";
import useAuthStore from "../../store/authStore";
import URLEncryption from "../../services/url-encryption-service";

interface GroupPreivewProps {
  id: string;
  name: string;
  members: string;
}

export default function GroupPreview({ id, name, members }: GroupPreivewProps) {
  const navigate = useNavigate();
  // Taking email as a password for AES
  const selfEmail = useAuthStore((state) => state.user?.email) || "";

  return (
    <div
      className="group-card"
      onClick={() => navigate({ to: URLEncryption.encryptPart(id, selfEmail) })}
    >
      <div className="avatar">
        <div className="cage">
          <InitAvatar name={name} />
        </div>
      </div>
      <div className="description">
        <h3>{name}</h3>
        <p>Members: {members}</p>
      </div>
    </div>
  );
}
