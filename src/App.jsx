/**
 * App.jsx — Root Application Component
 *
 * Entry point of the Shopping Cart Application.
 * Renders the ShoppingCart UI component which contains all
 * application logic and user interface elements.
 *
 * Course  : IA730001 — Advanced Application Development
 * Task    : Weekly Checkpoint 3
 * Pattern : Decorator Design Pattern
 */

import ShoppingCart from './components/ShoppingCart';

function App() {
  // Render the main ShoppingCart UI component
  return <ShoppingCart />;
}

export default App;