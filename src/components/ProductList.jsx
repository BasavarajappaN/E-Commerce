import ProductCard from "./ProductCard";

export default function ProductList({ products, onAddToCart, onProductClick }) {
  return (
    <div
      className="product-grid"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)", // 👈 default: 2 on mobile
        gap: "0.75rem",
        maxWidth: "1400px",
        margin: "0 auto",
        padding: "0 0.5rem",
      }}
    >
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          onProductClick={onProductClick}
        />
      ))}

      <style>
        {`
          /* Mobile: already 2 by default */

          @media (min-width: 768px) {
            /* Tablet: 3 columns */
            .product-grid {
              grid-template-columns: repeat(3, 1fr) !important;
              gap: 1rem !important;
              padding: 0 1rem !important;
            }
          }

          @media (min-width: 1024px) {
            /* Desktop: auto-fit, flexible */
            .product-grid {
              grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)) !important;
            }
          }
        `}
      </style>
    </div>
  );
}