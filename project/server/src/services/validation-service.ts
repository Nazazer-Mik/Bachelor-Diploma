import CredentialsDTO from "../dtos/credentialsDTO";
import UserDTO from "../dtos/userDTO";
import ValidationError from "../exceptions/validation-error";

const nameRegExp = /^[A-Za-z\s]{2,}$/;
const textRegExp = /^.{2,}$/s;
const roleRegExp = /^[A-Za-z0-9\s]{2,}$/;

const emailRegExp =
  /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

const passwordNumberRegExp = /(?=.*[0-9])/;
const passwordSpecialCharacterRegExp = /(?=.*[!@#$%^&*])/;
const passwordLowercaseRegExp = /(?=.*[a-z])/;
const passwordUppercaseRegExp = /(?=.*[A-Z])/;
const passwordLengthRegExp = /^[a-zA-Z0-9!@#$%^&*]{8,32}$/;

export default class CredentialsValidatorService {
  static checkEmail(email: string) {
    if (!email) {
      throw ValidationError.InvalidUserField("Please fill the Email field.");
    } else if (!email.match(emailRegExp)) {
      throw ValidationError.InvalidUserField(
        "Please check the syntax of email address."
      );
    }
  }

  static checkName(name: string, part: "Fisrt" | "Last") {
    if (!name) {
      throw ValidationError.InvalidUserField(
        `Please fill the ${part} name field.`
      );
    } else if (!name.match(nameRegExp)) {
      throw ValidationError.InvalidUserField(
        `Please check the format of ${part} name.`
      );
    }
  }

  static checkSimpleField(field: string, fieldName: string) {
    if (!field) {
      throw ValidationError.InvalidUserField(
        `Please fill the ${fieldName} field.`
      );
    } else if (!field.match(textRegExp)) {
      throw ValidationError.InvalidUserField(
        `Please check the format of ${fieldName} field.`
      );
    }
  }

  static checkRole(role: string) {
    if (!role) {
      throw ValidationError.InvalidUserField(`Please fill the Role field.`);
    } else if (!role.match(roleRegExp)) {
      throw ValidationError.InvalidUserField(
        `Please check the format of Role.`
      );
    }
  }

  static checkOrganization(org: string) {
    if (!org) {
      throw ValidationError.InvalidUserField(
        `Please fill the Organization field.`
      );
    }
  }

  static checkPassword(password: string) {
    if (!password) {
      throw ValidationError.InvalidUserField("Please fill the Password field.");
    } else if (!password.match(passwordNumberRegExp)) {
      throw ValidationError.InvalidUserField(
        "Password must contain at least 1 number."
      );
    } else if (!password.match(passwordSpecialCharacterRegExp)) {
      throw ValidationError.InvalidUserField(
        "Password must contain at least 1 special character."
      );
    } else if (!password.match(passwordLowercaseRegExp)) {
      throw ValidationError.InvalidUserField(
        "Password must contain at least 1 lowercase letter."
      );
    } else if (!password.match(passwordUppercaseRegExp)) {
      throw ValidationError.InvalidUserField(
        "Password must contain at least 1 uppercase letter."
      );
    } else if (!password.match(passwordLengthRegExp)) {
      throw ValidationError.InvalidUserField(
        "Password must be at least 8 characters long."
      );
    }
  }

  static checkUserRegistrationData(user: UserDTO, part: number) {
    if (part === 1) {
      this.checkName(user.first_name, "Fisrt");
      this.checkName(user.last_name, "Last");
      this.checkEmail(user.email);
      this.checkPassword(user.password);
    } else {
      this.checkOrganization(user.organizationName);
      this.checkRole(user.role);
    }
  }

  static checkUserLoginData(user: UserDTO | CredentialsDTO) {
    try {
      this.checkEmail(user.email);
      this.checkPassword(user.password as string);
    } catch (e) {
      throw ValidationError.InvalidUserField("Invalid syntax of credentials.");
    }
  }
}
