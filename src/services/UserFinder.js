export default class UserFinder {
  constructor(repository) {
    this.repository = repository;
  }

  async run(email) {
    // returns UserDto or null
    return await this.repository.findByEmail(email);
  }
}
