/**
 * Sharpener Class
 * Implements the StationaryItem interface for Sharpeners.
 * Unit price: NZD $18.00
 *
 * Part of the Decorator Pattern — each class encapsulates its own
 * cost logic while conforming to the shared StationaryItem interface.
 */
export class Sharpener {
  // Unit price for Sharpener (NZD)
  #unitPrice = 18;
  #name = 'Sharpener';

  /**
   * Returns the name of the item.
   * @returns {string}
   */
  getName() {
    return this.#name;
  }

  /**
   * Returns the unit price of Sharpener.
   * @returns {number}
   */
  getUnitPrice() {
    return this.#unitPrice;
  }

  /**
   * Calculates total cost based on quantity.
   * @param {number} quantity - Number of sharpeners selected
   * @returns {number} Total cost in NZD
   */
  getTotalCost(quantity) {
    return this.#unitPrice * quantity;
  }
}