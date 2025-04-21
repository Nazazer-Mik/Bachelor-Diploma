import ValidationError from "../exceptions/validation-error";

const nameRegExp = /^[A-Za-z\s]{2,}$/;
const textRegExp = /^.{2,}$/s;

const emailRegExp =
  /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

const passwordNumberRegExp = /(?=.*[0-9])/;
const passwordSpecialCharacterRegExp = /(?=.*[!@#$%^&*])/;
const passwordLowercaseRegExp = /(?=.*[a-z])/;
const passwordUppercaseRegExp = /(?=.*[A-Z])/;
const passwordLengthRegExp = /^[a-zA-Z0-9!@#$%^&*]{8,32}$/;

export default class DataValidationService {
  static checkEmail(email: string) {
    if (!email.match(emailRegExp)) {
      throw ValidationError.InvalidUserField(
        "Please check the syntax of email address."
      );
    }
  }

  static checkName(name: string, part: string) {
    if (!name.match(nameRegExp)) {
      throw ValidationError.InvalidUserField(
        `Please check the format of the ${part}.`
      );
    }
  }

  static checkText(text: string, part: string) {
    if (!text.match(textRegExp)) {
      throw ValidationError.InvalidUserField(
        `Please check the format of the ${part}.`
      );
    }
  }

  static checkPassword(password: string) {
    if (!password.match(passwordNumberRegExp)) {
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
