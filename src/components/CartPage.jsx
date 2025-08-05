export default function CartPage({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onPageChange,
}) {
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const originalTotal = cartItems.reduce(
    (sum, item) => sum + item.originalPrice * item.quantity,
    0
  );
  const totalSavings = originalTotal - total;

  if (cartItems.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "3rem" }}>
        <span
          className="material-icons-outlined"
          style={{ fontSize: "4rem", color: "#ccc" }}
        >
          shopping_cart
        </span>
        <h2 style={{ margin: "1rem 0", color: "#666" }}>Your cart is empty</h2>
        <button
          onClick={() => onPageChange("home")}
          style={{
            padding: "12px 24px",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "0 1rem" }}>
      <h2 style={{ marginBottom: "2rem" }}>
        Shopping Cart ({cartItems.length} items)
      </h2>

      <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
        <div style={{ flex: 2, minWidth: "300px" }}>
          {cartItems.map((item) => (
            <div
              key={item.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "1rem",
                marginBottom: "1rem",
                background: "#fff",
                display: "flex",
                gap: "1rem",
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: "100px",
                  height: "100px",
                  objectFit: "contain",
                  borderRadius: "8px",
                }}
              />

              <div style={{ flex: 1 }}>
                <h3 style={{ marginBottom: "0.5rem" }}>{item.name}</h3>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "0.5rem",
                  }}
                >
                  <span
                    style={{
                      fontSize: "1.1rem",
                      fontWeight: "bold",
                      color: "#007bff",
                    }}
                  >
                    ₹{item.price.toLocaleString()}
                  </span>
                  {item.discount > 0 && (
                    <span
                      style={{
                        fontSize: "0.9rem",
                        color: "#666",
                        textDecoration: "line-through",
                      }}
                    >
                      ₹{item.originalPrice.toLocaleString()}
                    </span>
                  )}
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1rem",
                    marginTop: "1rem",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                  >
                    <button
                      onClick={() =>
                        onUpdateQuantity(item.id, item.quantity - 1)
                      }
                      style={{
                        width: "30px",
                        height: "30px",
                        border: "1px solid #ddd",
                        borderRadius: "4px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "0",
                      }}
                    >
                      <span
                        className="material-icons-outlined"
                        style={{ fontSize: "16px" }}
                      >
                        remove
                      </span>
                    </button>
                    <span style={{ minWidth: "20px", textAlign: "center" }}>
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        onUpdateQuantity(item.id, item.quantity + 1)
                      }
                      style={{
                        width: "30px",
                        height: "30px",
                        border: "1px solid #ddd",
                        borderRadius: "4px",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "0",
                      }}
                    >
                      <span
                        className="material-icons-outlined"
                        style={{ fontSize: "16px" }}
                      >
                        add
                      </span>
                    </button>
                  </div>

                  <button
                    onClick={() => onRemoveItem(item.id)}
                    style={{
                      background: "#dc3545",
                      color: "white",
                      border: "none",
                      padding: "6px 12px",
                      borderRadius: "4px",
                      cursor: "pointer",
                      fontSize: "0.9rem",
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ flex: 1, minWidth: "300px" }}>
          <div
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "1.5rem",
              background: "#fff",
              position: "sticky",
              top: "100px",
            }}
          >
            <h3 style={{ marginBottom: "1rem" }}>Order Summary</h3>

            <div style={{ marginBottom: "1rem" }}>
              {cartItems.map((item) => (
                <div
                  key={`summary-${item.id}-${Math.random()}`}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "0.5rem",
                  }}
                >
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span>₹{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>

            <hr style={{ margin: "1rem 0" }} />

            {totalSavings > 0 && (
              <>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "0.5rem",
                    color: "#666",
                  }}
                >
                  <span>Original Total:</span>
                  <span style={{ textDecoration: "line-through" }}>
                    ₹{originalTotal.toLocaleString()}
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "0.5rem",
                    color: "#28a745",
                    fontWeight: "500",
                  }}
                >
                  <span>Total Savings:</span>
                  <span>-₹{totalSavings.toLocaleString()}</span>
                </div>
                <hr style={{ margin: "1rem 0" }} />
              </>
            )}

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "1.2rem",
                fontWeight: "bold",
                marginBottom: "1.5rem",
              }}
            >
              <span>Total:</span>
              <span style={{ color: "#007bff" }}>
                ₹{total.toLocaleString()}
              </span>
            </div>

            <button
              onClick={() => onPageChange("checkout")}
              style={{
                width: "100%",
                padding: "12px",
                background: "#28a745",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "1rem",
                fontWeight: "500",
              }}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
