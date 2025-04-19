import PermissionsError from "../exceptions/permissions-error";
import GroupModel from "../model/groupModel";

export default class PrivilegesChecker {
  static async checkGroupPrivileges(groupId: number, userId: number) {
    const res = await GroupModel.getUserPermissions(groupId, userId);

    if (res != "owner") throw PermissionsError.LowGroupPermissions();
  }
}
