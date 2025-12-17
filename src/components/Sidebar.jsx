import { Outlet, Link } from "react-router-dom";
import "./index.css";

export default function App() {
  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* SIDEBAR */}
      <aside className="w-56 bg-gray-900 text-white p-6 flex-shrink-0">
        <h2 className="text-2xl font-bold mb-6">Dashboard</h2>

        <ul className="space-y-4">
          <li>
            <Link to="/customer" className="hover:text-gray-300">
              Customer
            </Link>
          </li>
          <li>
            <Link to="/products" className="hover:text-gray-300">
              Products
            </Link>
          </li>
          <li>
            <Link to="/ads" className="hover:text-gray-300">
              Ads Maintain
            </Link>
          </li>
        </ul>
      </aside>

      {/* RIGHT CONTENT AREA */}
      <main className="flex-1 p-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
