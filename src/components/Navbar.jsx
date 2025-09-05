import { useState } from "react";

export default function Navbar({
  onSearchChange,
  cartItemsCount,
  currentPage,
  onPageChange,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearchChange(value);
  };

  return (
    <nav
      style={{
        background: "#fff",
        padding: "1rem",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        marginBottom: "1rem",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {/* Top row with logo and cart */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              cursor: "pointer",
              fontSize: "1.2rem",
              fontWeight: "bold",
              color: "#007bff",
              flex: 1,
            }}
            onClick={() => onPageChange("home")}
          >
            <span
              className="material-icons-outlined"
              style={{ marginRight: "8px", fontSize: "24px" }}
            >
              shopping_cart
            </span>
            <span style={{ fontSize: "1rem" }}>E-Commerce</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <button
              onClick={() => setShowSearch(!showSearch)}
              style={{
                background: "transparent",
                color: "#666",
                border: "1px solid #ddd",
                padding: "8px",
                borderRadius: "8px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span className="material-icons-outlined" style={{ fontSize: "20px" }}>
                search
              </span>
            </button>

            <button
              onClick={() => onPageChange("cart")}
              style={{
                background: currentPage === "cart" ? "#0056b3" : "#007bff",
                color: "white",
                border: "none",
                padding: "8px 16px",
                borderRadius: "20px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                position: "relative",
                fontSize: "0.9rem",
              }}
            >
              <span className="material-icons-outlined" style={{ fontSize: "18px" }}>
                shopping_cart
              </span>
              Cart
              {cartItemsCount > 0 && (
                <span
                  style={{
                    background: "#ff4757",
                    color: "white",
                    borderRadius: "50%",
                    width: "18px",
                    height: "18px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "10px",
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
        </div>

        {/* Search bar - shows/hides on mobile */}
        {showSearch && (
          <div
            style={{
              position: "relative",
              width: "100%",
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
                boxSizing: "border-box",
              }}
            />
          </div>
        )}
      </div>

      {/* Desktop search bar - hidden on mobile */}
      <style>
        {`
          @media (min-width: 768px) {
            .desktop-search {
              display: block !important;
            }
            .mobile-search-toggle {
              display: none !important;
            }
            .mobile-search-bar {
              display: none !important;
            }
            .desktop-layout {
              flex-direction: row !important;
              align-items: center !important;
            }
            .desktop-logo {
              font-size: 1.5rem !important;
            }
            .desktop-logo span {
              font-size: 32px !important;
            }
          }
        `}
      </style>
    </nav>
  );
}