import GroupModel from "../model/groupModel";
import PrivilegesChecker from "./privileges-service";
import CredentialsValidatorService from "./validation-service";

class GroupService {
  static async getAll(search: string, organizationId: number) {
    const groups = await GroupModel.getAll(String(search), organizationId);

    const groupsRemapped = await Promise.all(
      groups.map(async (g) => {
        return { ...g, membersNumber: g.members_number };
      })
    );

    return groupsRemapped;
  }

  static async createOne(
    name: string,
    description: string,
    userId: number,
    organizationId: number
  ) {
    const id = await GroupModel.createGroup(name, description, organizationId);
    await GroupModel.addMember(id, userId, true);
  }

  static async getOne(groupId: number, page: number, search: string) {
    const MEMBERS_PER_PAGE = 10;

    const groupData = await GroupModel.getOne(groupId);
    const membersNumber = await GroupModel.getMembersNumber(groupId);
    const ownersNumber = await GroupModel.getOwnersNumber(groupId);
    const members = await GroupModel.getMembers(
      groupId,
      MEMBERS_PER_PAGE,
      page,
      search
    );
    const membersNumberWithSearch = await GroupModel.getMembersNumber(
      groupId,
      search
    );

    const totalPages = Math.ceil(membersNumberWithSearch / MEMBERS_PER_PAGE);

    return {
      name: groupData.name,
      description: groupData.description,
      membersNumber,
      ownersNumber,
      lastModified: groupData.last_modified,
      members,
      totalPages,
    };
  }

  static async getNotMembers(
    groupId: number,
    search: string,
    organizationId: number
  ) {
    const notGroupMembers = await GroupModel.getNotMembers(
      groupId,
      search as string,
      organizationId
    );
    return notGroupMembers;
  }

  static async addMembers(
    groupId: number,
    usersToAdd: string[],
    privileges: boolean
  ) {
    for (const u of usersToAdd) {
      await GroupModel.addMember(groupId, Number(u), privileges);
    }
    await GroupModel.updateLastModified(groupId);
  }

  static async deleteMembers(groupId: number, usersToDelete: string[]) {
    for (const u of usersToDelete) {
      await GroupModel.deleteMember(groupId, Number(u));
    }
    await GroupModel.updateLastModified(groupId);
  }

  static async updateOne(
    groupId: number,
    updateField: string,
    updateValue: string
  ) {
    CredentialsValidatorService.checkSimpleField(
      updateValue,
      "group " + updateField
    );
    await GroupModel.updateField(groupId, updateField, updateValue);
    await GroupModel.updateLastModified(groupId);
  }

  static async deleteOne(groupId: number, userId: number) {
    const membersNumber = await GroupModel.getMembersNumber(groupId);

    if (!membersNumber) {
      await PrivilegesChecker.checkGroupPrivileges(groupId, userId);
    }

    await GroupModel.deleteOne(groupId);
  }
}

export default GroupService;
