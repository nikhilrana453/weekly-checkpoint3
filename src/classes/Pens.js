/**
 * Pens Class
 * Implements the StationaryItem interface for Pens.
 * Unit price: NZD $12.00
 *
 * Part of the Decorator Pattern — each class encapsulates its own
 * cost logic while conforming to the shared StationaryItem interface.
 */
export class Pens {
  // Unit price for Pens (NZD)
  #unitPrice = 12;
  #name = 'Pens';

  /**
   * Returns the name of the item.
   * @returns {string}
   */
  getName() {
    return this.#name;
  }

  /**
   * Returns the unit price of Pens.
   * @returns {number}
   */
  getUnitPrice() {
    return this.#unitPrice;
  }

  /**
   * Calculates total cost based on quantity.
   * @param {number} quantity - Number of pens selected
   * @returns {number} Total cost in NZD
   */
  getTotalCost(quantity) {
    return this.#unitPrice * quantity;
  }
}