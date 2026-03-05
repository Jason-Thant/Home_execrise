import Link from "next/link";

export default function Home() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>Stock Management System</h1>

      <p>Welcome to the Stock Management Application</p>

      <div style={{ marginTop: "20px" }}>
        <Link href="/category">
          <button style={{ marginRight: "10px" }}>
            Manage Categories
          </button>
        </Link>

        <Link href="/product">
          <button>
            Manage Products
          </button>
        </Link>
      </div>
    </div>
  );
}