import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [shopName, setShopName] = useState("");
  const [custName, setCustName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  useEffect(() => {
    const storedShop = localStorage.getItem("shop_name");
    const storedShopId = localStorage.getItem("shop_id");

    if (storedShop) setShopName(storedShop);

    if (storedShopId) {
      fetchCustomers(storedShopId);
    }
  }, []);
  const fetchCustomers = async (shopId) => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}get_shop_users/${shopId}/`);
      const data = await res.json();
      setCustomers(data);
    } catch (err) {
      alert("Failed to load customers");
    }
  };

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);
  const handleSubmit = async () => {
    const shopId = localStorage.getItem("shop_id");

    const payload = {
      shop_name: shopName,
      name: custName,
      email: email,
      phone: phone,
      password: password,
    };

    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}adduser/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Something went wrong");
        return;
      }

      alert("Customer Added Successfully!");

      // Refresh customers list
      fetchCustomers(shopId);

      // Clear form
      setCustName("");
      setEmail("");
      setPhone("");
      setPassword("");

      closeModal();

    } catch (error) {
      alert("Network Error");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full min-h-screen p-10 bg-[#F8F9FA]"
    >
      <div className="flex justify-between items-center mb-8">
        <div className="px-6 py-3 bg-white rounded-xl shadow border flex items-center gap-3">
          <span className="text-gray-700 text-lg font-semibold">Total Customers:</span>
          <span className="text-[#FFAE00] text-3xl font-bold">{customers.length}</span>
        </div>

        <button
          onClick={openModal}
          className="px-5 py-2 bg-[#FFAE00] text-white rounded-lg shadow hover:bg-[#e49c00] transition duration-300"
        >
          + Add Customer
        </button>
      </div>
      <div className="bg-white rounded-2xl shadow border overflow-hidden">
        <div className="grid grid-cols-5 bg-gray-100 py-3 font-medium text-gray-700 text-center border-b">
          <div>S.No</div>
          <div>Name</div>
          <div>Email</div>
          <div>Phone</div>
          <div>Created At</div>
        </div>

        <div className="min-h-[380px]">
          {customers.map((cust, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="grid grid-cols-5 py-3 text-center border-b hover:bg-gray-50"
            >
              <div>{i + 1}</div>
              <div>{cust.name}</div>
              <div>{cust.email}</div>
              <div>{cust.phone}</div>
              <div>
                {cust.created_at
                  ? new Date(cust.created_at).toLocaleDateString()
                  : "—"}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm 
            flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white w-[420px] p-7 rounded-2xl shadow-2xl"
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ type: "spring", stiffness: 120 }}
            >
              <h2 className="text-xl font-bold mb-4 text-gray-700">Add New Customer</h2>

              <div className="space-y-4">
                <div>
                  <label className="text-gray-600 text-sm font-semibold">SHOP NAME</label>
                  <input
                    value={shopName}
                    readOnly
                    className="w-full border bg-gray-100 cursor-not-allowed rounded-lg px-3 py-2 mt-1"
                  />
                </div>
                <div>
                  <label className="text-gray-600 text-sm font-semibold">CUSTOMER NAME</label>
                  <input
                    value={custName}
                    onChange={(e) => setCustName(e.target.value)}
                    placeholder="Enter customer name"
                    className="w-full border rounded-lg px-3 py-2 mt-1"
                  />
                </div>
                <div>
                  <label className="text-gray-600 text-sm font-semibold">EMAIL</label>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email"
                    className="w-full border rounded-lg px-3 py-2 mt-1"
                  />
                </div>
                <div>
                  <label className="text-gray-600 text-sm font-semibold">PHONE</label>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter phone number"
                    className="w-full border rounded-lg px-3 py-2 mt-1"
                  />
                </div>
                <div>
                  <label className="text-gray-600 text-sm font-semibold">PASSWORD</label>
                  <input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type="password"
                    placeholder="Enter password"
                    className="w-full border rounded-lg px-3 py-2 mt-1"
                  />
                </div>

              </div>

              {/* BUTTONS */}
              <div className="flex justify-end gap-3 mt-5">
                <button
                  onClick={closeModal}
                  className="px-4 py-2 rounded-lg border border-gray-400"
                >
                  Cancel
                </button>

                <button
                  onClick={handleSubmit}
                  className="px-5 py-2 bg-[#FFAE00] text-white rounded-lg hover:bg-[#e49c00] transition"
                >
                  Submit
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
