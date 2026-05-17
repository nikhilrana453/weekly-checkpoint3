/**
 * GlueSticks Class
 * Implements the StationaryItem interface for Glue Sticks.
 * Unit price: NZD $25.00
 *
 * Part of the Decorator Pattern — each class encapsulates its own
 * cost logic while conforming to the shared StationaryItem interface.
 */
export class GlueSticks {
  // Unit price for Glue Sticks (NZD)
  #unitPrice = 25;
  #name = 'Glue Sticks';

  /**
   * Returns the name of the item.
   * @returns {string}
   */
  getName() {
    return this.#name;
  }

  /**
   * Returns the unit price of Glue Sticks.
   * @returns {number}
   */
  getUnitPrice() {
    return this.#unitPrice;
  }

  /**
   * Calculates total cost based on quantity.
   * @param {number} quantity - Number of glue sticks selected
   * @returns {number} Total cost in NZD
   */
  getTotalCost(quantity) {
    return this.#unitPrice * quantity;
  }
}