import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Pages/Login";
import DashboardLayout from "./Pages/Layout";
import Customer from "./components/Customer";
import Products from "./components/Products";
import Ads from "./components/Adsmaintain";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/admin" element={<DashboardLayout />}>
          <Route path="customer" element={<Customer />} />
          <Route path="products" element={<Products />} />
          <Route path="ads" element={<Ads />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
