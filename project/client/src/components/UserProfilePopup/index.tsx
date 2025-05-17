import { Dispatch, SetStateAction, useState } from "react";
import "./styles.scss";
import { motion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { GrUserSettings } from "react-icons/gr";
import { TbLogout2 } from "react-icons/tb";
import useAuthStore from "../../store/authStore";

interface Props {
  menuState: {
    visible: boolean;
    setVisible: Dispatch<SetStateAction<boolean>>;
  };
}

export default function UserProfilePopup({ menuState }: Props) {
  const logout = useAuthStore((state) => state.logout);

  return (
    <motion.div
      className="profile-options-dropdown"
      initial={{ top: "-30vh", opacity: 0 }}
      animate={{
        top: menuState.visible ? "0" : "-30vh",
        opacity: menuState.visible ? 1 : 0,
      }}
      transition={{ duration: 0.3, ease: "circInOut" }}
      onMouseLeave={() => setTimeout(() => menuState.setVisible(false), 500)}
    >
      <div className="menu-container">
        <div>
          <Link to="/profile">
            <GrUserSettings /> Account Settings
          </Link>
        </div>
        <div>
          <Link to="/login" onClick={logout}>
            <TbLogout2 /> Logout
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
