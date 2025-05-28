import UserDTO, { SafeUser } from "../dtos/userDTO";
import DBError from "../exceptions/db-error";
import CredentialsModel from "../model/credentialsModel";
import UserModel, { User } from "../model/userModel";

class UserService {
  static async getAll(
    pageNumber: number,
    pageSize: number,
    sort: string,
    search: string,
    organizationId: number
  ) {
    const users = await UserModel.getPagesMainData(
      pageNumber,
      pageSize,
      sort,
      search,
      organizationId
    );

    const usersConverted = users.map((u) => ({
      id: u.id,
      fullName: u.first_name + " " + u.last_name,
      email: u.email_fk,
      role: u.role,
      approved: u.approved,
    }));

    const totalUsers = await UserModel.countTotalAmount(
      String(search),
      organizationId
    );
    const totalPages = Math.ceil(totalUsers / Number(pageSize));

    return { users: usersConverted, totalPages };
  }

  static async getByEmail(email: string) {
    const userData = (await UserModel.getByEmail(email))[0];
    const userDTO = new UserDTO(userData);

    return userDTO.toFull();
  }

  static async getById(id: string) {
    const userData = await UserModel.getById(id);
    if (userData.length === 0) {
      throw DBError.NotFound();
    }

    const approved = await CredentialsModel.checkApproved(
      userData[0].email_fk as string
    );

    const userDTO = new UserDTO(userData[0]);

    return { ...userDTO.toFull(), approved };
  }

  static async approveUser(user: User) {
    await CredentialsModel.approve(user.email_fk as string);
  }
}

export default UserService;
