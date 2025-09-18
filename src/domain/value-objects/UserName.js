export default class UserName {
  constructor(value) {
    if (!value || typeof value !== 'string') throw new Error('Name is required');
    const v = value.trim();
    if (v.length < 2) throw new Error('Name too short');
    this.value = v;
  }
  toString() { return this.value; }
}
