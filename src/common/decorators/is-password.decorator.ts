import {
  registerDecorator,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { PASSWORD_SPECIAL_CHARS } from '../constants/password-special-chars';

@ValidatorConstraint({ name: 'isPassword', async: false })
export class IsPasswordValidatorConstraint implements ValidatorConstraintInterface {
  private message = 'Invalid password';

  private readonly regex = {
    digits: /\d/,
    letters: /[A-Za-z]/,
    specialChars: this.getSpecialCharsRegex(),
  };

  private getSpecialCharsRegex(): RegExp {
    const specialCharPattern =
      '[' +
      PASSWORD_SPECIAL_CHARS.map((char) => {
        // Escape special characters that have a meaning in regex
        if (
          ['\\', '^', '$', '*', '+', '?', '.', '(', ')', '[', ']', '{', '}', '|'].includes(char)
        ) {
          return '\\' + char;
        }

        return char;
      }).join('') +
      ']';

    return new RegExp(specialCharPattern);
  }

  validate(password: string): boolean {
    if (!password) {
      this.message = 'password is required';

      return false;
    }

    // Check if the password length is equal or more than 8 characters
    if (!(password.length >= 8)) {
      this.message = 'password must be equal or more than 8 characters';

      return false;
    }

    // Check if the password contains at least one digit (0-9)
    if (!this.regex.digits.test(password)) {
      this.message = 'password must contain at least one digit';

      return false;
    }

    // Check if the password contains at least one letter (A-Z, a-z)
    if (!this.regex.letters.test(password)) {
      this.message = 'password must contain at least one letter';

      return false;
    }

    // Check if the password contains at least one special character
    if (!this.regex.specialChars.test(password)) {
      this.message = 'password must contain at least one special character';

      return false;
    }

    return true;
  }

  defaultMessage(): string {
    return this.message;
  }
}

export function IsPassword() {
  return function (object: Record<string, any>, propertyName: string) {
    registerDecorator({
      name: 'isPassword',
      target: object.constructor,
      propertyName: propertyName,
      constraints: [],
      validator: IsPasswordValidatorConstraint,
    });
  };
}
