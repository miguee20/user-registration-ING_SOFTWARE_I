export default class UserId {
  constructor(value) {
    if (!value) throw new Error("User ID is required");
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(value)) throw new Error("Invalid User ID format");
    this.value = value;
  }
  toString() {
    return this.value;
  }
}
