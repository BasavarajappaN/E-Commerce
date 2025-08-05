import { useState } from "react";

export default function Navbar({
  onSearchChange,
  cartItemsCount,
  currentPage,
  onPageChange,
}) {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearchChange(value);
  };

  return (
    <nav
      style={{
        background: "#fff",
        padding: "1rem 2rem",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        marginBottom: "2rem",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            cursor: "pointer",
            fontSize: "1.5rem",
            fontWeight: "bold",
            color: "#007bff",
          }}
          onClick={() => onPageChange("home")}
        >
          <span
            className="material-icons-outlined"
            style={{ marginRight: "8px" }}
          >
            shopping_cart
          </span>
          E-Commerce Store
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            flex: 1,
            maxWidth: "500px",
            margin: "0 2rem",
          }}
        >
          <div
            style={{
              position: "relative",
              flex: 1,
            }}
          >
            <span
              className="material-icons-outlined"
              style={{
                position: "absolute",
                left: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#666",
                fontSize: "20px",
              }}
            >
              search
            </span>
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={handleSearchChange}
              style={{
                width: "100%",
                padding: "12px 12px 12px 45px",
                border: "1px solid #ddd",
                borderRadius: "25px",
                fontSize: "14px",
                outline: "none",
              }}
            />
          </div>
        </div>

        <button
          onClick={() => onPageChange("cart")}
          style={{
            background: currentPage === "cart" ? "#0056b3" : "#007bff",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "25px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            position: "relative",
          }}
        >
          <span className="material-icons-outlined">shopping_cart</span>
          Cart
          {cartItemsCount > 0 && (
            <span
              style={{
                background: "#ff4757",
                color: "white",
                borderRadius: "50%",
                width: "20px",
                height: "20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "12px",
                position: "absolute",
                top: "-5px",
                right: "-5px",
              }}
            >
              {cartItemsCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
