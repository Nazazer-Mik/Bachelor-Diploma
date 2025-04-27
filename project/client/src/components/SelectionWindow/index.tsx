import { useEffect, useState } from "react";
import { ModalWindow } from "../ModalWindow";
import HoveringInput from "../HoveringInput";
import SelectedUser from "../GroupComponents/SelectedUser";
import AvailableUserLine from "../GroupComponents/AvaliableUserLine";
import { GiCheckMark } from "react-icons/gi";
import { usePopup } from "../../CustomHooks/ModalPopup";
import { SimpleUser } from "../../models/user";
import { useDebounce } from "@uidotdev/usehooks";
import { ReactNode } from "@tanstack/react-router";
import UserIcon from "../SVG/UserIcon";
import InitAvatar from "../InitAvatar";
import $api from "../../http/axios-client";

interface Props {
  objectId: string;
  title: string;
  open: boolean;
  onSubmitURL: string;
  onClose: () => void;
  fetchAvailableUsers: (search: string) => Promise<SimpleUser[]>;
}

export interface SimpleEntity {
  id: string;
  name: string;
  avatar: ReactNode;
}

export default function SelectionWindow({
  objectId,
  title,
  open,
  onSubmitURL,
  onClose,
  fetchAvailableUsers,
}: Props) {
  const { showPopup } = usePopup();
  const [addMemberSearch, setAddMemberSearch] = useState("");
  const searchDebounced = useDebounce(addMemberSearch, 300);
  const [selectedUsers, setSelectedUsers] = useState<Set<SimpleEntity>>(
    new Set()
  );
  const [availableUsers, setAvailableUsers] = useState<SimpleEntity[]>([]);

  // When user is selected, but customer is trying to do it again
  // the SelectedUser will glow to indicate that the person is already selected.
  // Contains array of double selected items (IDs).
  const [doubleSelectedUsers, setDoubleSelectedUsers] = useState<string[]>([]);

  const selectUser = (u: SimpleEntity) => {
    if ([...selectedUsers].find((f) => f.id === u.id)) {
      if (!doubleSelectedUsers.includes(u.id)) {
        setDoubleSelectedUsers((prev) => [...prev, u.id]);
        setTimeout(() => {
          setDoubleSelectedUsers((prev) => prev.filter((id) => u.id !== id));
        }, 1500);
      }
    } else {
      selectedUsers.size < 10
        ? setSelectedUsers(new Set([...selectedUsers, u]))
        : showPopup("Please add 10 users at a time!");
    }
  };

  const onWindowClose = () => {
    onClose();
    setAddMemberSearch("");
    setSelectedUsers(new Set());
  };

  const onSubmit = async () => {
    try {
      await $api.post(onSubmitURL, { entities: [...selectedUsers] });

      onWindowClose();
      showPopup("Users successfully added!", "success", "dark");
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      const users = await fetchAvailableUsers(searchDebounced);
      setAvailableUsers(users);
    };
    fetchData();
  }, [searchDebounced, objectId]);

  return (
    <ModalWindow
      open={open}
      onClose={onWindowClose}
      onSubmit={onSubmit}
      title={title}
      type="form"
    >
      <HoveringInput
        type="text"
        placeholder="Start typing name..."
        value={addMemberSearch}
        onChange={setAddMemberSearch}
      />
      <div className="group-selected-users">
        {[...selectedUsers]?.map((u) => (
          <SelectedUser
            key={u.name}
            user={u}
            onClick={() =>
              setSelectedUsers(
                new Set([...selectedUsers].filter((f) => f.id !== u.id))
              )
            }
            glow={doubleSelectedUsers.includes(u.id)}
          />
        ))}
      </div>
      {availableUsers.length ? (
        <div className="group-user-search-list">
          {availableUsers?.map((u) => (
            <AvailableUserLine
              key={u.name}
              user={{
                ...u,
                avatar: u.id.includes("group") ? (
                  <div className="custom-avatar-wrapper">
                    <InitAvatar name={u.name} />
                  </div>
                ) : (
                  <UserIcon />
                ),
              }}
              onClick={() => selectUser(u)}
            />
          ))}
        </div>
      ) : (
        <p className="noone-to-add">
          Seems like no users to add <GiCheckMark />
        </p>
      )}
    </ModalWindow>
  );
}
