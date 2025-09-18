export default class UserDto {
  constructor({ id, email, dpi, name, age, is_valid, created_at }) {
    this.id = id;
    this.email = email;
    this.dpi = dpi;
    this.name = name;
    this.age = age;
    this.is_valid = Boolean(is_valid);
    this.created_at = created_at || new Date().toISOString();
  }
}
