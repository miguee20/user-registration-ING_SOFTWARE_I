import UserId from "../domain/value-objects/UserId.js";
import UserEmail from "../domain/value-objects/UserEmail.js";
import UserIsValid from "../domain/value-objects/UserIsValid.js";

export default class UserAuthenticator {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async login(userIdValue, userEmailValue) {
    const userId = new UserId(userIdValue);     
    const userEmail = new UserEmail(userEmailValue); 

    const userData = await this.userRepository.find(userId.toString());
    if (!userData) throw new Error("User not found");

    if (userData.email.toLowerCase() !== userEmail.toString().toLowerCase()) {
      throw new Error("Email does not match user ID");
    }

    const isValid = new UserIsValid(userData.is_valid);
    if (!isValid.value) throw new Error("User is not active");

    return userData; 
  }
}
