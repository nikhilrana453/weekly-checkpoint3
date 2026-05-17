/**
 * ShoppingCart Component (UI Class)
 *
 * Main UI class responsible for:
 *  - Rendering all stationary items as checkboxes with quantity dropdowns
 *  - Managing selection state using React hooks (useState, useEffect)
 *  - Calling ShoppingCartDecorator to calculate the total cost
 *  - Dynamically updating the total whenever selections or quantities change
 */

import { useState, useEffect } from 'react';
import { ExerciseBooks }        from '../classes/ExerciseBooks';
import { Pens }                 from '../classes/Pens';
import { Pencils }              from '../classes/Pencils';
import { Sharpener }            from '../classes/Sharpener';
import { GlueSticks }           from '../classes/GlueSticks';
import { ShoppingCartDecorator } from '../classes/ShoppingCartDecorator';
import './ShoppingCart.css';

// Quantity options available in each dropdown
const QUANTITY_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

/**
 * ShoppingCart UI Component
 * Renders the full shopping cart interface and manages all interaction state.
 */
function ShoppingCart() {

  /**
   * useState — React lifecycle hook
   * Stores the selection state for each item:
   *   item     : the class instance (implements StationaryItem interface)
   *   selected : whether checkbox is checked
   *   quantity : dropdown value chosen
   *   emoji    : display icon
   */
  const [itemStates, setItemStates] = useState([
    { item: new ExerciseBooks(), selected: false, quantity: 1, emoji: '📓' },
    { item: new Pens(),          selected: false, quantity: 1, emoji: '🖊️' },
    { item: new Pencils(),       selected: false, quantity: 1, emoji: '✏️' },
    { item: new Sharpener(),     selected: false, quantity: 1, emoji: '🔪' },
    { item: new GlueSticks(),    selected: false, quantity: 1, emoji: '🧴' },
  ]);

  // Stores the calculated grand total
  const [totalCost, setTotalCost]   = useState(0);
  // Controls whether the total panel is shown
  const [showTotal, setShowTotal]   = useState(false);
  // Triggers the fade-in animation on total panel
  const [animate, setAnimate]       = useState(false);

  /**
   * useEffect — React lifecycle hook
   * Runs whenever itemStates or showTotal changes.
   * Automatically recalculates the total when selection/quantity changes,
   * satisfying the requirement: "update the total cost and display" on change.
   */
  useEffect(() => {
    if (showTotal) {
      recalculateTotal();
    }
  }, [itemStates, showTotal]);

  /**
   * Creates a fresh ShoppingCartDecorator, adds all selected items,
   * and updates the totalCost state.
   */
  function recalculateTotal() {
    const cart = new ShoppingCartDecorator();

    // Add only selected items to the cart decorator
    itemStates
      .filter((s) => s.selected)
      .forEach((s) => cart.addItem(s.item, s.quantity));

    // Update total from decorator's calculateTotal()
    setTotalCost(cart.calculateTotal());
  }

  /**
   * Handles checkbox toggle — selects or deselects an item.
   * @param {number} index - Index of the item in itemStates array
   */
  function handleCheckboxChange(index) {
    setItemStates((prev) =>
      prev.map((s, i) =>
        i === index ? { ...s, selected: !s.selected } : s
      )
    );
  }

  /**
   * Handles quantity dropdown change for a specific item.
   * @param {number} index - Index of the item
   * @param {number} value - New quantity chosen
   */
  function handleQuantityChange(index, value) {
    setItemStates((prev) =>
      prev.map((s, i) =>
        i === index ? { ...s, quantity: Number(value) } : s
      )
    );
  }

  /**
   * Handles the "Display Total Cost" button click.
   * Calculates total and reveals the total panel with animation.
   */
  function handleDisplayTotal() {
    recalculateTotal();
    setShowTotal(true);
    setAnimate(false);
    // Small timeout re-triggers the CSS animation
    setTimeout(() => setAnimate(true), 10);
  }

  // Count how many items are currently selected
  const selectedCount = itemStates.filter((s) => s.selected).length;

  return (
    <div className="page-wrapper">

      {/* ── Header ── */}
      <header className="app-header">
        <div className="header-icon">🛒</div>
        <div className="header-text">
          <h1>Stationary Shop</h1>
          <p>Shopping Cart Application</p>
        </div>
      </header>

      <main className="main-content">

        {/* ── Instructions ── */}
        <div className="instructions-banner">
          ✅ Select items, choose quantities, then click{' '}
          <strong>Display Total Cost</strong>
        </div>

        {/* ── Items List ── */}
        <section className="items-section">
          <h2 className="section-title">Available Items</h2>

          <div className="items-grid">
            {itemStates.map((state, index) => (
              <div
                key={state.item.getName()}
                className={`item-card ${state.selected ? 'item-card--selected' : ''}`}
              >
                {/* Checkbox */}
                <label className="item-checkbox-label">
                  <input
                    type="checkbox"
                    className="item-checkbox"
                    checked={state.selected}
                    onChange={() => handleCheckboxChange(index)}
                  />
                  <span className="checkmark" />
                </label>

                {/* Item info */}
                <div className="item-info">
                  <span className="item-emoji">{state.emoji}</span>
                  <div className="item-details">
                    <span className="item-name">{state.item.getName()}</span>
                    <span className="item-price">
                      NZD ${state.item.getUnitPrice().toFixed(2)} / unit
                    </span>
                  </div>
                </div>

                {/* Quantity dropdown */}
                <div className="quantity-wrapper">
                  <label className="quantity-label" htmlFor={`qty-${index}`}>Qty</label>
                  <select
                    id={`qty-${index}`}
                    className="quantity-select"
                    value={state.quantity}
                    disabled={!state.selected}
                    onChange={(e) => handleQuantityChange(index, e.target.value)}
                  >
                    {QUANTITY_OPTIONS.map((q) => (
                      <option key={q} value={q}>{q}</option>
                    ))}
                  </select>
                </div>

                {/* Line cost shown when item is selected */}
                {state.selected && (
                  <div className="item-line-cost">
                    = NZD ${state.item.getTotalCost(state.quantity).toFixed(2)}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ── Display Total Button ── */}
        <div className="action-section">
          <button
            className={`display-btn ${selectedCount === 0 ? 'display-btn--disabled' : ''}`}
            onClick={handleDisplayTotal}
            disabled={selectedCount === 0}
          >
            🧾 Display Total Cost
          </button>
          {selectedCount === 0 && (
            <p className="no-selection-hint">Select at least one item to continue</p>
          )}
        </div>

        {/* ── Total Cost Panel ── */}
        {showTotal && (
          <section className={`total-section ${animate ? 'total-section--visible' : ''}`}>
            <div className="total-card">
              <h3 className="total-label">Total Cost</h3>

              {/* Breakdown list */}
              <ul className="breakdown-list">
                {itemStates
                  .filter((s) => s.selected)
                  .map((s) => (
                    <li key={s.item.getName()} className="breakdown-item">
                      <span>{s.emoji} {s.item.getName()} × {s.quantity}</span>
                      <span>NZD ${s.item.getTotalCost(s.quantity).toFixed(2)}</span>
                    </li>
                  ))}
              </ul>

              <div className="total-divider" />

              {/* Grand total */}
              <div className="grand-total">
                <span>Grand Total</span>
                <span className="grand-total-amount">NZD ${totalCost.toFixed(2)}</span>
              </div>
            </div>
          </section>
        )}

      </main>

      {/* ── Footer ── */}
      <footer className="app-footer">
        <p>Weekly Checkpoint 3 — Advanced Application Development — Otago Polytechnic Auckland</p>
      </footer>

    </div>
  );
}

export default ShoppingCart;