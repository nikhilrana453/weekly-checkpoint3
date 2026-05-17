/**
 * ExerciseBooks Class
 * Implements the StationaryItem interface for Exercise Books.
 * Unit price: NZD $30.00
 *
 * Part of the Decorator Pattern — each class encapsulates its own
 * cost logic while conforming to the shared StationaryItem interface.
 */
export class ExerciseBooks {
  // Unit price for Exercise Books (NZD)
  #unitPrice = 30;
  #name = 'Exercise Books';

  /**
   * Returns the name of the item.
   * @returns {string}
   */
  getName() {
    return this.#name;
  }

  /**
   * Returns the unit price of Exercise Books.
   * @returns {number}
   */
  getUnitPrice() {
    return this.#unitPrice;
  }

  /**
   * Calculates total cost based on quantity.
   * @param {number} quantity - Number of exercise books selected
   * @returns {number} Total cost in NZD
   */
  getTotalCost(quantity) {
    return this.#unitPrice * quantity;
  }
}