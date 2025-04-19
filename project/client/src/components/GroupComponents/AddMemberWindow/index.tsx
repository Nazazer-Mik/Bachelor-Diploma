import { AxiosError } from "axios";
import { usePopup } from "../../../CustomHooks/ModalPopup";
import $api from "../../../http/axios-client";
import useGroupsStore from "../../../store/groupsStore";
import HoveringInput from "../../HoveringInput";
import { ModalWindow } from "../../ModalWindow";
import AvailableUserLine from "../AvaliableUserLine";
import SelectedUser from "../SelectedUser";
import { SimpleUser } from "../../../models/user";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { GiCheckMark } from "react-icons/gi";
import "./styles.scss";

interface AddMemberWindowProps {
  groupId: string;
  open: boolean;
  addOwners: boolean;
  debouncedNewMemberSearch: string;
  closeModalWindow: () => void;
  selectedUsers: Set<SimpleUser>;
  setSelectedUsers: Dispatch<SetStateAction<Set<SimpleUser>>>;
}

function AddMemberWindow({
  open,
  closeModalWindow,
  groupId,
  addOwners,
  debouncedNewMemberSearch,
  selectedUsers,
  setSelectedUsers,
}: AddMemberWindowProps) {
  const addMemberSearch = useGroupsStore((state) => state.addMemberSearch);
  const setAddMemberSearch = useGroupsStore(
    (state) => state.setAddMemberSearch
  );
  const { showPopup } = usePopup();

  const availableUsers = useGroupsStore((state) => state.availableUsers);
  const fetchGroupData = useGroupsStore((state) => state.fetchGroupData);
  const fetchAvailableUsers = useGroupsStore(
    (state) => state.fetchAvailableUsers
  );

  useEffect(() => {
    fetchAvailableUsers(groupId, debouncedNewMemberSearch);
  }, [debouncedNewMemberSearch]);

  // Selecting future members inside the window
  const addUsers = async () => {
    try {
      const uids = [...selectedUsers].map((u) => u.id);
      if (uids.length < 1) {
        closeModalWindow();
        return;
      }

      // Privileges here specify which privileges should new members have
      await $api.post(`/groups/${groupId}/members`, {
        users: uids,
        privileges: addOwners,
      });

      closeModalWindow();

      await fetchGroupData(groupId);
      await fetchAvailableUsers(groupId, debouncedNewMemberSearch);
    } catch (e) {
      if (e instanceof AxiosError) {
        if (e.status === 403 && e.response?.data.message === "LowPermissions") {
          showPopup(
            "Oops! Looks like you don't have permission to do this...",
            "error"
          );
        }
      } else {
        console.log(e);
      }
    }
  };

  // When user is selected, but customer is trying to do it again
  // the SelectedUser will glow to indicate that the person is already selected.
  // Contains array of double selected items (IDs).
  const [doubleSelectedUsers, setDoubleSelectedUsers] = useState<string[]>([]);

  const selectUser = (u: SimpleUser) => {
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

  return (
    <ModalWindow
      open={open}
      onClose={closeModalWindow}
      onSubmit={addUsers}
      title={`Add more ${addOwners ? "owners" : "members"}`}
      type="form"
    >
      <HoveringInput
        type="text"
        placeholder="Start typing name..."
        value={addMemberSearch}
        onChange={setAddMemberSearch}
      />
      <div className="group-selected-users">
        {[...selectedUsers].map((u) => (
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
              user={u}
              onClick={() => selectUser(u)}
            />
          ))}
        </div>
      ) : (
        <p className="noone-to-add">
          All users are already in this group <GiCheckMark />
        </p>
      )}
    </ModalWindow>
  );
}

export default AddMemberWindow;
