import ValidationError from "../exceptions/validation-error";
import DataValidationService from "./validation-service";

export const validateRole = ({ role }: { role: string }) => {
  if (role.length < 2) {
    throw ValidationError.InvalidUserField(
      "Role must be at least 2 characters."
    );
  }
};

export const validateEmail = ({ email }: { email: string }) => {
  DataValidationService.checkEmail(email);
};

export const validatePassword = ({
  password,
  repeat,
}: {
  password: string;
  repeat: string;
}) => {
  if (password !== repeat) {
    throw ValidationError.InvalidUserField("Passwords must match.");
  }
  DataValidationService.checkPassword(password);
};

export const validateNames = ({
  firstName,
  lastName,
}: {
  firstName: string;
  lastName: string;
}) => {
  DataValidationService.checkName(firstName, "Fisrt name");
  DataValidationService.checkName(lastName, "Last name");
};
