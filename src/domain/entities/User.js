import UserId from '../value-objects/UserId.js';
import UserEmail from '../value-objects/UserEmail.js';
import UserDpi from '../value-objects/UserDpi.js';
import UserName from '../value-objects/UserName.js';
import UserAge from '../value-objects/UserAge.js';
import UserIsValid from '../value-objects/UserIsValid.js';

export default class User {
  constructor({ id, email, dpi, name, age, isValid } = {}) {
  this.id = id ? (id instanceof UserId ? id : new UserId(id)) : undefined;
  this.email = email instanceof UserEmail ? email : new UserEmail(email);
  this.dpi = dpi instanceof UserDpi ? dpi : new UserDpi(dpi);
  this.name = name instanceof UserName ? name : new UserName(name);
  this.age = age instanceof UserAge ? age : new UserAge(age);
  this.isValid = isValid instanceof UserIsValid ? isValid : new UserIsValid(isValid);
}

  static create({ email, dpi, name, age }) {
    return new User({ email, dpi, name, age, is_valid: false });
  }

  static fromPrimitives({ id, email, dpi, name, age, is_valid }) {
    return new User({
      id,
      email,
      dpi,
      name,
      age,
      isValid: is_valid
    });
  }

  toPrimitives() {
    return {
      id: this.id ? this.id.toString() : undefined,
      email: this.email.toString(),
      dpi: this.dpi ? this.dpi.toString() : null,
      name: this.name.toString(),
      age: this.age ? this.age.valueOf() : null,
      is_valid: this.isValid.toBoolean()
    };
  }
}
