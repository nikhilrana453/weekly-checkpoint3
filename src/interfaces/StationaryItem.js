/**
 * StationaryItem Interface (defined via JSDoc for JavaScript)
 *
 * In JavaScript we use JSDoc comments to define the interface contract.
 * Every stationary item class must implement these three methods:
 *
 * @interface StationaryItem
 */
 
/**
 * @typedef {Object} StationaryItem
 * @property {function(number): number} getTotalCost - Returns total cost for given quantity
 * @property {function(): string}       getName      - Returns the item name
 * @property {function(): number}       getUnitPrice - Returns the unit price in NZD
 */
 
// This file defines the interface contract using JSDoc.
// All stationary item classes must implement:
//   getTotalCost(quantity) -> number
//   getName()              -> string
//   getUnitPrice()         -> number
 