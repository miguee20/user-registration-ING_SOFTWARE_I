import User from '../domain/entities/User.js';
import UserDto from '../domain/dtos/UserDto.js';

export default class UserCreator {
  /**
   * @param {object} deps
   * deps.repository: UserRepository
   * deps.validator: UserValidator
   * deps.notificationSender: NotificationSender
   */
  constructor({ repository, validator, notificationSender }) {
    this.repository = repository;
    this.validator = validator;
    this.notificationSender = notificationSender;
  }

  /**
   * params: { email, dpi, name, age }
   */
  async run(params) {
    const user = new User(params);

    await this.validator.validate(user);

    const userDto = await this.repository.save(user);

    await this.notificationSender.send(userDto);

    return userDto;
  }
}
