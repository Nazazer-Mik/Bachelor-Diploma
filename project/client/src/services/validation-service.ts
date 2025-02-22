import ValidationError from "../exceptions/validation-error";

const passwordNumberRegExp = /(?=.*[0-9])/;
const passwordSpecialCharacterRegExp = /(?=.*[!@#$%^&*])/;
const passwordLowercaseRegExp = /(?=.*[a-z])/;
const passwordUppercaseRegExp = /(?=.*[A-Z])/;
const passwordLengthRegExp = /^[a-zA-Z0-9!@#$%^&*]{8,32}$/;

export default class CredentialsValidatorService {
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
}
