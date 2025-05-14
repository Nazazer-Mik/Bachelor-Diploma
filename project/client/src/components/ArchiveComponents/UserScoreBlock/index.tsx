import { ReactNode } from "react";
import "./styles.scss";
import { Badge } from "@mui/material";

interface Props {
  icon: ReactNode;
  name: string;
  score: number;
}

export default function UserScoreBlock({ icon, name, score }: Props) {
  return (
    <Badge
      badgeContent={score}
      sx={{
        width: "100%",
        marginBottom: "15px",
        boxShadow: "0 0 5px var(--light-shadow)",
      }}
    >
      <div className="user-score-block">
        {icon}
        <p>{name}</p>
      </div>
    </Badge>
  );
}
