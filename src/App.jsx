import { useState } from "react";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import CartPage from "./components/CartPage";
import CheckoutPage from "./components/CheckoutPage";
import ProductDetail from "./components/ProductDetail";
import "./App.css";
import { products } from "./components/Products";

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [currentPage, setCurrentPage] = useState("home");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Filter products based on search term
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function addToCart(product) {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);
      if (existingItem) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }

  function updateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  }

  function removeFromCart(productId) {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  }

  function handleOrderComplete() {
    setCartItems([]);
  }

  const totalCartItems = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <div>
      <Navbar
        onSearchChange={setSearchTerm}
        cartItemsCount={totalCartItems}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />

      {currentPage === "home" && (
        <div>
          {searchTerm && (
            <div
              style={{
                maxWidth: "1400px",
                margin: "0 auto",
                padding: "0 1rem",
                marginBottom: "1rem",
              }}
            >
              <p style={{ color: "#666" }}>
                {filteredProducts.length > 0
                  ? `Showing ${filteredProducts.length} result(s) for "${searchTerm}"`
                  : `No items found for "${searchTerm}"`}
              </p>
            </div>
          )}

          {filteredProducts.length > 0 ? (
            <ProductList
              products={filteredProducts}
              onAddToCart={addToCart}
              onProductClick={setSelectedProduct}
            />
          ) : searchTerm ? (
            <div
              style={{
                textAlign: "center",
                padding: "3rem",
                color: "#666",
              }}
            >
              <span
                className="material-icons-outlined"
                style={{ fontSize: "4rem", color: "#ccc" }}
              >
                search_off
              </span>
              <h3>No items found for "{searchTerm}"</h3>
              <p>Try searching for something else</p>
            </div>
          ) : (
            <ProductList
              products={products}
              onAddToCart={addToCart}
              onProductClick={setSelectedProduct}
            />
          )}
        </div>
      )}

      {currentPage === "cart" && (
        <CartPage
          cartItems={cartItems}
          onUpdateQuantity={updateQuantity}
          onRemoveItem={removeFromCart}
          onPageChange={setCurrentPage}
        />
      )}

      {currentPage === "checkout" && (
        <CheckoutPage
          cartItems={cartItems}
          onPageChange={setCurrentPage}
          onOrderComplete={handleOrderComplete}
        />
      )}

      {selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={addToCart}
        />
      )}
    </div>
  );
}

export default App;
