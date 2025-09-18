export default class UserDpi {
  constructor(value) {
    if (!value) {
      this.value = null;
      return;
    }
    const normalized = String(value).trim();

    // only 13 digits allowed
    if (!/^\d{13}$/.test(normalized)) {
      throw new Error('DPI must be exactly 13 digits');
    }

    this.value = normalized;
  }

  toString() { 
    return this.value; 
  }
}
