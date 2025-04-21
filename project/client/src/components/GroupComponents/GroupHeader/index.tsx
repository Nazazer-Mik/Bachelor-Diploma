import "./styles.scss";
import useGroupsStore from "../../../store/groupsStore";
import EditBox from "../../EditBox";
import ChangeableProperty from "../../ChangeableProperty";
import useFormHandler from "../../../CustomHooks/useFormHandler";
import DataValidationService from "../../../services/validation-service";
import $api from "../../../http/axios-client";
import { useEffect } from "react";

export default function GroupHeader({ groupId }: { groupId: string }) {
  const groupData = useGroupsStore((state) => state.groupData);
  const fetchGroupData = useGroupsStore((state) => state.fetchGroupData);

  // Name edit functionality
  type GroupName = { groupName: string };
  const groupNamePut = async (data: GroupName) => {
    await $api.put(`/groups/${groupId}`, {
      type: "name",
      name: data.groupName,
    });
    await fetchGroupData(groupId);
  };
  const groupNameHandler = useFormHandler<GroupName>({
    validation: (val) =>
      DataValidationService.checkName(val.groupName, "group name"),
    defaultValues: { groupName: groupData?.name },
    onSubmit: groupNamePut,
  });

  // Description edit functionality
  type GroupDescription = { groupDescription: string };
  const groupDescriptionPut = async (data: GroupDescription) => {
    await $api.put(`/groups/${groupId}`, {
      type: "description",
      description: data.groupDescription,
    });
    await fetchGroupData(groupId);
  };
  const groupDescriptionHandler = useFormHandler<GroupDescription>({
    validation: (val) =>
      DataValidationService.checkText(
        val.groupDescription,
        "group description"
      ),
    defaultValues: { groupDescription: groupData?.description },
    onSubmit: groupDescriptionPut,
  });

  // Getting rid of stale defaultValues as they are not automatically updated
  useEffect(() => {
    groupNameHandler.form.reset({ groupName: groupData?.name });
    groupDescriptionHandler.form.reset({
      groupDescription: groupData?.description,
    });
  }, [groupData]);

  return (
    <div className="group-header">
      <h1>
        <form
          onSubmit={groupNameHandler.form.handleSubmit(
            groupNameHandler.submitForm
          )}
        >
          <ChangeableProperty
            defaultValues={[groupData?.name]}
            editMode={groupNameHandler.editMode}
            names={["groupName"]}
            formRegister={groupNameHandler.form.register}
            error={groupNameHandler.error}
          />
          <EditBox
            hoverText="Edit Group Name"
            editMode={groupNameHandler.editMode}
            onClick={() => groupNameHandler.setEditMode(true)}
          />
        </form>
      </h1>
      <p className="group-error-field">{groupNameHandler.error}</p>

      <div className="stats-panel">
        <p>Group</p>
        <div className="divider" />
        <p>Members: &nbsp; {groupData?.membersNumber}</p>
        <div className="divider" />
        <p>Owners: &nbsp; {groupData?.ownersNumber}</p>
        <div className="divider" />
        <p>Last Modified: &nbsp; {groupData?.lastModified}</p>
      </div>
      <div className="description">
        <form
          onSubmit={groupDescriptionHandler.form.handleSubmit(
            groupDescriptionHandler.submitForm
          )}
        >
          <div>
            <h3>Description:</h3>
            <div className="desc-p">
              <ChangeableProperty
                defaultValues={[groupData?.description || ""]}
                editMode={groupDescriptionHandler.editMode}
                names={["groupDescription"]}
                formRegister={groupDescriptionHandler.form.register}
                error={groupDescriptionHandler.error}
                fieldType="textarea"
              />
            </div>
          </div>
          <EditBox
            hoverText="Edit Group Description"
            editMode={groupDescriptionHandler.editMode}
            onClick={() => groupDescriptionHandler.setEditMode(true)}
          />
        </form>
        <p className="group-error-field">{groupDescriptionHandler.error}</p>
      </div>
    </div>
  );
}
