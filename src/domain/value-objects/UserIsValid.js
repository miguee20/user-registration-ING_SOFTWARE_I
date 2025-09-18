export default class UserIsValid {
  constructor(value) {
    this.value = !!value; 
  }
  
  toBoolean() {
    return this.value;
  }
}