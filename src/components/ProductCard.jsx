export default function ProductCard({ product, onAddToCart, onProductClick }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "12px",
        padding: "1rem",
        background: "#fff",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        transition: "transform 0.2s, box-shadow 0.2s",
        cursor: "pointer",
        position: "relative",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";
      }}
    >
      {product.discount > 0 && (
        <div
          style={{
            position: "absolute",
            top: "10px",
            right: "10px",
            background: "#ff4757",
            color: "white",
            padding: "4px 8px",
            borderRadius: "12px",
            fontSize: "12px",
            fontWeight: "bold",
          }}
        >
          -{product.discount}%
        </div>
      )}

      <div onClick={() => onProductClick(product)}>
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "100%",
            height: "200px",
            objectFit: "contain",
            marginBottom: "10px",
            borderRadius: "8px",
          }}
        />
        <h3 style={{ margin: "10px 0", fontSize: "1.1rem" }}>{product.name}</h3>
        <div style={{ marginBottom: "10px" }}>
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
                fontSize: "1.2rem",
                fontWeight: "bold",
                color: "#007bff",
              }}
            >
              ₹{product.price.toLocaleString()}
            </span>
            {product.discount > 0 && (
              <span
                style={{
                  fontSize: "0.9rem",
                  color: "#666",
                  textDecoration: "line-through",
                }}
              >
                ₹{product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
          {product.discount > 0 && (
            <span
              style={{
                color: "#28a745",
                fontSize: "0.9rem",
                fontWeight: "500",
              }}
            >
              You save ₹
              {(product.originalPrice - product.price).toLocaleString()}
            </span>
          )}
        </div>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onAddToCart(product);
        }}
        style={{
          width: "100%",
          padding: "10px",
          background: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "500",
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}
