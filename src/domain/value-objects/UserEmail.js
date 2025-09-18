export default class UserEmail {
  constructor(value) {
    if (!value || typeof value !== 'string') throw new Error('Email is required');
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(value)) throw new Error('Invalid email format');
    this.value = value.trim().toLowerCase();
  }
  toString() { return this.value; }
}
