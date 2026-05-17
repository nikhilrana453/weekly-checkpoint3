/**
 * Pencils Class
 * Implements the StationaryItem interface for Pencils.
 * Unit price: NZD $10.00
 *
 * Part of the Decorator Pattern — each class encapsulates its own
 * cost logic while conforming to the shared StationaryItem interface.
 */
export class Pencils {
  // Unit price for Pencils (NZD)
  #unitPrice = 10;
  #name = 'Pencils';

  /**
   * Returns the name of the item.
   * @returns {string}
   */
  getName() {
    return this.#name;
  }

  /**
   * Returns the unit price of Pencils.
   * @returns {number}
   */
  getUnitPrice() {
    return this.#unitPrice;
  }

  /**
   * Calculates total cost based on quantity.
   * @param {number} quantity - Number of pencils selected
   * @returns {number} Total cost in NZD
   */
  getTotalCost(quantity) {
    return this.#unitPrice * quantity;
  }
}