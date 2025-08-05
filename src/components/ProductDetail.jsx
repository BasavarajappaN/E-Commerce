export default function ProductDetail({ product, onClose, onAddToCart }) {
  if (!product) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: "1rem",
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "white",
          borderRadius: "12px",
          padding: "2rem",
          maxWidth: "600px",
          width: "100%",
          maxHeight: "80vh",
          overflow: "auto",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "1rem",
          }}
        >
          <h2>{product.name}</h2>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              fontSize: "24px",
              cursor: "pointer",
              padding: "0",
              color: "#666",
            }}
          >
            ×
          </button>
        </div>

        <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
          <img
            src={product.image}
            alt={product.name}
            style={{
              width: "250px",
              height: "250px",
              objectFit: "contain",
              borderRadius: "8px",
            }}
          />

          <div style={{ flex: 1, minWidth: "250px" }}>
            <div style={{ marginBottom: "1rem" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "5px",
                }}
              >
                <span
                  style={{
                    fontSize: "1.5rem",
                    fontWeight: "bold",
                    color: "#007bff",
                  }}
                >
                  ₹{product.price.toLocaleString()}
                </span>
                {product.discount > 0 && (
                  <span
                    style={{
                      fontSize: "1.1rem",
                      color: "#666",
                      textDecoration: "line-through",
                    }}
                  >
                    ₹{product.originalPrice.toLocaleString()}
                  </span>
                )}
                {product.discount > 0 && (
                  <span
                    style={{
                      background: "#ff4757",
                      color: "white",
                      padding: "2px 8px",
                      borderRadius: "12px",
                      fontSize: "12px",
                      fontWeight: "bold",
                    }}
                  >
                    -{product.discount}%
                  </span>
                )}
              </div>
              {product.discount > 0 && (
                <span
                  style={{
                    color: "#28a745",
                    fontSize: "1rem",
                    fontWeight: "500",
                  }}
                >
                  You save ₹
                  {(product.originalPrice - product.price).toLocaleString()}
                </span>
              )}
            </div>

            <p style={{ marginBottom: "1rem", lineHeight: "1.5" }}>
              {product.description}
            </p>

            <div style={{ marginBottom: "1.5rem" }}>
              <h4 style={{ marginBottom: "0.5rem" }}>Key Features:</h4>
              <ul style={{ paddingLeft: "1rem" }}>
                {product.features.map((feature, index) => (
                  <li key={index} style={{ marginBottom: "0.25rem" }}>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => onAddToCart(product)}
              style={{
                padding: "12px 24px",
                background: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "1rem",
                fontWeight: "500",
              }}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
