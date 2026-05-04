export default class Item {
  constructor(name) {
    this.name = name
    this.quantity = 1
    this.checked = false
  }

  toString() {
    return `${this.name}`
  }
}
