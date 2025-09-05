export default function ProductCard({ product, onAddToCart, onProductClick }) {
  return (
    <div
      className="product-card"
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "0.5rem",
        background: "#fff",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        transition: "transform 0.2s, box-shadow 0.2s",
        cursor: "pointer",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 2px 4px rgba(0,0,0,0.1)";
      }}
    >
      {product.discount > 0 && (
        <div
          style={{
            position: "absolute",
            top: "6px",
            right: "6px",
            background: "#ff4757",
            color: "white",
            padding: "2px 6px",
            borderRadius: "8px",
            fontSize: "10px",
            fontWeight: "bold",
            zIndex: 1,
          }}
        >
          -{product.discount}%
        </div>
      )}

      <div 
        onClick={() => onProductClick(product)}
        style={{ flex: 1, display: "flex", flexDirection: "column" }}
      >
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "100%",
            height: "120px",
            objectFit: "contain",
            marginBottom: "8px",
            borderRadius: "4px",
          }}
        />
        
        <h3 
          style={{ 
            margin: "0 0 8px 0", 
            fontSize: "0.9rem",
            lineHeight: "1.2",
            display: "-webkit-box",
            WebkitLineClamp: "2",
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            textOverflow: "ellipsis",
            minHeight: "2.4em",
          }}
        >
          {product.name}
        </h3>
        
        <div style={{ marginBottom: "auto" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
              marginBottom: "4px",
              flexWrap: "wrap",
            }}
          >
            <span
              style={{
                fontSize: "1rem",
                fontWeight: "bold",
                color: "#007bff",
              }}
            >
              ₹{product.price.toLocaleString()}
            </span>
            {product.discount > 0 && (
              <span
                style={{
                  fontSize: "0.8rem",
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
                fontSize: "0.75rem",
                fontWeight: "500",
                display: "block",
              }}
            >
              Save ₹{(product.originalPrice - product.price).toLocaleString()}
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
          padding: "8px 4px",
          background: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontWeight: "500",
          fontSize: "0.8rem",
          marginTop: "8px",
        }}
      >
        Add to Cart
      </button>

      <style>
        {`
          @media (min-width: 480px) {
            .product-card {
              padding: 0.75rem !important;
              border-radius: 10px !important;
            }
            .product-card img {
              height: 150px !important;
            }
            .product-card h3 {
              font-size: 1rem !important;
            }
            .product-card button {
              padding: 10px !important;
              font-size: 0.9rem !important;
            }
          }

          @media (min-width: 768px) {
            .product-card {
              padding: 1rem !important;
              border-radius: 12px !important;
            }
            .product-card img {
              height: 200px !important;
              margin-bottom: 10px !important;
            }
            .product-card h3 {
              font-size: 1.1rem !important;
              margin: 10px 0 !important;
            }
            .product-card button {
              padding: 10px !important;
              font-size: 1rem !important;
              margin-top: 10px !important;
            }
          }
        `}
      </style>
    </div>
  );
}