export default class UserAge {
  constructor(value) {
    if (value === undefined || value === null) {
      this.value = null;
      return;
    }
    const n = Number(value);
    if (!Number.isInteger(n) || n <= 0 || n > 99) throw new Error('Age must be between 1 and 99');
    this.value = n;
  }

  valueOf() { 
    return this.value; 
  }
}
