import { useState } from "react";

interface Product {
  id: number;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  status: "in_stock" | "low_stock" | "out_of_stock";
  image: string;
}

const mockProducts: Product[] = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    sku: "WBH-001",
    category: "Electronics",
    price: 79.99,
    stock: 125,
    status: "in_stock",
    image: "🎧",
  },
  {
    id: 2,
    name: "Smart Watch Pro",
    sku: "SWP-002",
    category: "Electronics",
    price: 299.99,
    stock: 8,
    status: "low_stock",
    image: "⌚",
  },
  {
    id: 3,
    name: "Laptop Stand Aluminum",
    sku: "LSA-003",
    category: "Accessories",
    price: 49.99,
    stock: 0,
    status: "out_of_stock",
    image: "💻",
  },
  {
    id: 4,
    name: "USB-C Hub 7-in-1",
    sku: "UCH-004",
    category: "Accessories",
    price: 45.99,
    stock: 67,
    status: "in_stock",
    image: "🔌",
  },
  {
    id: 5,
    name: "Wireless Mouse Ergonomic",
    sku: "WME-005",
    category: "Accessories",
    price: 34.99,
    stock: 234,
    status: "in_stock",
    image: "🖱️",
  },
  {
    id: 6,
    name: "Mechanical Keyboard RGB",
    sku: "MKR-006",
    category: "Accessories",
    price: 129.99,
    stock: 15,
    status: "low_stock",
    image: "⌨️",
  },
  {
    id: 7,
    name: "Webcam 4K Ultra HD",
    sku: "WCU-007",
    category: "Electronics",
    price: 89.99,
    stock: 45,
    status: "in_stock",
    image: "📹",
  },
  {
    id: 8,
    name: "Portable SSD 1TB",
    sku: "PSS-008",
    category: "Storage",
    price: 119.99,
    stock: 0,
    status: "out_of_stock",
    image: "💾",
  },
];

function Products() {
  const [products] = useState<Product[]>(mockProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      categoryFilter === "all" || product.category === categoryFilter;

    const matchesStatus = statusFilter === "all" || product.status === statusFilter;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "in_stock":
        return { bg: "#dcfce7", text: "#15803d", border: "#86efac" };
      case "low_stock":
        return { bg: "#fef3c7", text: "#d97706", border: "#fde68a" };
      case "out_of_stock":
        return { bg: "#fee2e2", text: "#dc2626", border: "#fecaca" };
      default:
        return { bg: "#f3f4f6", text: "#6b7280", border: "#d1d5db" };
    }
  };

  const totalProducts = products.length;
  const inStock = products.filter((p) => p.status === "in_stock").length;
  const lowStock = products.filter((p) => p.status === "low_stock").length;
  const outOfStock = products.filter((p) => p.status === "out_of_stock").length;
  const totalValue = products.reduce((sum, p) => sum + p.price * p.stock, 0);

  return (
    <div style={{ padding: "24px", maxWidth: "1400px", margin: "0 auto" }}>
      <div style={{ marginBottom: "24px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "8px" }}>
          Products
        </h1>
        <p style={{ color: "#666", fontSize: "14px" }}>
          Manage your product inventory and catalog
        </p>
      </div>

      <div
        style={{
          display: "flex",
          gap: "16px",
          marginBottom: "24px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            flex: 1,
            minWidth: "180px",
            padding: "20px",
            background: "#f0f9ff",
            borderRadius: "8px",
            border: "1px solid #bae6fd",
          }}
        >
          <p style={{ fontSize: "12px", color: "#0369a1", marginBottom: "8px" }}>
            Total Products
          </p>
          <p style={{ fontSize: "24px", fontWeight: "bold", color: "#0c4a6e" }}>
            {totalProducts}
          </p>
        </div>

        <div
          style={{
            flex: 1,
            minWidth: "180px",
            padding: "20px",
            background: "#f0fdf4",
            borderRadius: "8px",
            border: "1px solid #bbf7d0",
          }}
        >
          <p style={{ fontSize: "12px", color: "#15803d", marginBottom: "8px" }}>
            In Stock
          </p>
          <p style={{ fontSize: "24px", fontWeight: "bold", color: "#14532d" }}>
            {inStock}
          </p>
        </div>

        <div
          style={{
            flex: 1,
            minWidth: "180px",
            padding: "20px",
            background: "#fefce8",
            borderRadius: "8px",
            border: "1px solid #fde047",
          }}
        >
          <p style={{ fontSize: "12px", color: "#a16207", marginBottom: "8px" }}>
            Low Stock
          </p>
          <p style={{ fontSize: "24px", fontWeight: "bold", color: "#713f12" }}>
            {lowStock}
          </p>
        </div>

        <div
          style={{
            flex: 1,
            minWidth: "180px",
            padding: "20px",
            background: "#fef2f2",
            borderRadius: "8px",
            border: "1px solid #fecaca",
          }}
        >
          <p style={{ fontSize: "12px", color: "#dc2626", marginBottom: "8px" }}>
            Out of Stock
          </p>
          <p style={{ fontSize: "24px", fontWeight: "bold", color: "#7f1d1d" }}>
            {outOfStock}
          </p>
        </div>

        <div
          style={{
            flex: 1,
            minWidth: "180px",
            padding: "20px",
            background: "#faf5ff",
            borderRadius: "8px",
            border: "1px solid #e9d5ff",
          }}
        >
          <p style={{ fontSize: "12px", color: "#7c3aed", marginBottom: "8px" }}>
            Total Value
          </p>
          <p style={{ fontSize: "24px", fontWeight: "bold", color: "#5b21b6" }}>
            ${totalValue.toLocaleString()}
          </p>
        </div>
      </div>

      <div
        style={{
          marginBottom: "24px",
          display: "flex",
          gap: "12px",
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            flex: 1,
            minWidth: "250px",
            padding: "10px 16px",
            border: "1px solid #d1d5db",
            borderRadius: "8px",
            fontSize: "14px",
          }}
        />

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          style={{
            padding: "10px 16px",
            border: "1px solid #d1d5db",
            borderRadius: "8px",
            fontSize: "14px",
          }}
        >
          <option value="all">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Accessories">Accessories</option>
          <option value="Storage">Storage</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={{
            padding: "10px 16px",
            border: "1px solid #d1d5db",
            borderRadius: "8px",
            fontSize: "14px",
          }}
        >
          <option value="all">All Status</option>
          <option value="in_stock">In Stock</option>
          <option value="low_stock">Low Stock</option>
          <option value="out_of_stock">Out of Stock</option>
        </select>

        <button
          style={{
            padding: "10px 20px",
            background: "#3b82f6",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "14px",
            fontWeight: "500",
            cursor: "pointer",
          }}
        >
          Add Product
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "20px",
        }}
      >
        {filteredProducts.map((product) => {
          const statusColor = getStatusColor(product.status);
          return (
            <div
              key={product.id}
              style={{
                background: "white",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                overflow: "hidden",
                transition: "box-shadow 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.boxShadow = "0 4px 6px rgba(0, 0, 0, 0.1)")
              }
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
            >
              <div
                style={{
                  height: "160px",
                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "64px",
                }}
              >
                {product.image}
              </div>

              <div style={{ padding: "16px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "start",
                    marginBottom: "8px",
                  }}
                >
                  <h3
                    style={{
                      fontSize: "16px",
                      fontWeight: "600",
                      lineHeight: "1.4",
                    }}
                  >
                    {product.name}
                  </h3>
                </div>

                <p style={{ fontSize: "12px", color: "#6b7280", marginBottom: "12px" }}>
                  SKU: {product.sku}
                </p>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "12px",
                  }}
                >
                  <span
                    style={{
                      padding: "4px 10px",
                      background: statusColor.bg,
                      color: statusColor.text,
                      border: `1px solid ${statusColor.border}`,
                      borderRadius: "12px",
                      fontSize: "11px",
                      fontWeight: "500",
                      textTransform: "capitalize",
                    }}
                  >
                    {product.status.replace("_", " ")}
                  </span>
                  <span style={{ fontSize: "12px", color: "#6b7280" }}>
                    Stock: {product.stock}
                  </span>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    paddingTop: "12px",
                    borderTop: "1px solid #e5e7eb",
                  }}
                >
                  <span style={{ fontSize: "20px", fontWeight: "700", color: "#1f2937" }}>
                    ${product.price}
                  </span>
                  <button
                    style={{
                      padding: "6px 12px",
                      background: "#eff6ff",
                      color: "#1e40af",
                      border: "1px solid #bfdbfe",
                      borderRadius: "6px",
                      fontSize: "12px",
                      fontWeight: "500",
                      cursor: "pointer",
                    }}
                  >
                    Edit
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredProducts.length === 0 && (
        <div
          style={{
            padding: "48px",
            textAlign: "center",
            color: "#6b7280",
            background: "white",
            border: "1px solid #e5e7eb",
            borderRadius: "8px",
          }}
        >
          <p style={{ fontSize: "16px", fontWeight: "500" }}>No products found</p>
          <p style={{ fontSize: "14px", marginTop: "8px" }}>
            Try adjusting your search or filters
          </p>
        </div>
      )}
    </div>
  );
}

export default Products;
