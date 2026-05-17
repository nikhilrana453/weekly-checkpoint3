/**
 * ShoppingCartDecorator Class
 *
 * This is the core of the Decorator Pattern for this application.
 *
 * The Decorator Pattern allows us to dynamically add behaviour
 * (cost accumulation) to StationaryItem objects without modifying them.
 *
 * Pattern roles:
 *   - Component Interface : StationaryItem (StationaryItem.js)
 *   - Concrete Components : ExerciseBooks, Pens, Pencils, Sharpener, GlueSticks
 *   - Decorator           : ShoppingCartDecorator (this class)
 *
 * Each addItem() call decorates the cart with a new item's cost.
 * calculateTotal() aggregates all decorated item costs together.
 */
export class ShoppingCartDecorator {
  // Private array to store all cart entries (item + quantity pairs)
  #cartEntries = [];

  /**
   * Adds a new item to the cart, or updates its quantity if already present.
   * @param {Object} item     - A StationaryItem instance
   * @param {number} quantity - The quantity selected for this item
   */
  addItem(item, quantity) {
    // Check if the item is already in the cart
    const existing = this.#cartEntries.find(
      (entry) => entry.item.getName() === item.getName()
    );

    if (existing) {
      // Update the quantity if item already exists
      existing.quantity = quantity;
    } else {
      // Add a new entry to the cart
      this.#cartEntries.push({ item, quantity });
    }
  }

  /**
   * Removes an item from the cart by its name.
   * @param {string} itemName - Name of the item to remove
   */
  removeItem(itemName) {
    this.#cartEntries = this.#cartEntries.filter(
      (entry) => entry.item.getName() !== itemName
    );
  }

  /**
   * Calculates the total cost of all items in the cart.
   * Delegates cost calculation to each item's own getTotalCost() method.
   * This is the decorator delegation — the cart does not know the prices
   * itself; it asks each item to calculate its own cost.
   * @returns {number} Total accumulated cost in NZD
   */
  calculateTotal() {
    return this.#cartEntries.reduce((total, entry) => {
      // Each item calculates its own cost via the interface method
      return total + entry.item.getTotalCost(entry.quantity);
    }, 0);
  }

  /**
   * Returns all current cart entries.
   * @returns {Array} Array of { item, quantity } objects
   */
  getCartEntries() {
    return this.#cartEntries;
  }

  /**
   * Clears all items from the cart.
   */
  clearCart() {
    this.#cartEntries = [];
  }
}