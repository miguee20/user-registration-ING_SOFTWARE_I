export default class UserValidator {
  constructor({ repository }) {
    this.repository = repository;
  }

  // validates that the user's email is unique
  async validate(user) {
    const email = user.email.toString();
    const found = await this.repository.findByEmail(email);
    if (found) {
      throw new Error('Email already registered');
    }
    // additional cross-field validations can go here, but in this case there are none
    return true;
  }
}
