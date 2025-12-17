import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";

export default function ProductPage() {
  const [products, setProducts] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  const [formData, setFormData] = useState({
    shop_name: "",
    category: "",
    product_name: "",
    price: "",
    weight: "",
    desc: "",
    image: null,
    imagePreview: "",
  });

  const openModal = () => setIsOpen(true);
  const closeModal = () => {
    setIsOpen(false);
    setFormData({
      ...formData,
      category: "",
      product_name: "",
      price: "",
      weight: "",
      desc: "",
      image: null,
      imagePreview: "",
    });
  };

  // LOAD SHOP NAME FROM LOCAL STORAGE
  useEffect(() => {
    const shop = localStorage.getItem("shop_name");
    if (shop) {
      setFormData((prev) => ({ ...prev, shop_name: shop }));
    }
  }, []);

  // IMAGE CHANGE HANDLER
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({
        ...formData,
        image: file,
        imagePreview: URL.createObjectURL(file),
      });
    }
  };

  // HANDLE TEXT CHANGE
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // SUBMIT FORM
  const handleSubmit = async () => {
    const fd = new FormData();
    fd.append("shop_name", formData.shop_name);
    fd.append("category", formData.category);
    fd.append("product_name", formData.product_name);
    fd.append("price", formData.price);
    fd.append("weight", formData.weight);
    fd.append("desc", formData.desc);
    fd.append("prod_img", formData.image);

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/addproduct/",
        fd,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      alert("Product Added Successfully!");

      setProducts([
        ...products,
        { ...formData, id: products.length + 1 },
      ]);

      closeModal();
    } catch (error) {
      alert(error.response?.data?.error || "Something went wrong");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full min-h-screen p-10 bg-[#F8F9FA]"
    >
      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <div className="px-6 py-3 bg-white rounded-xl shadow border flex items-center gap-3">
          <span className="text-gray-700 text-lg font-semibold">
            Total Products:
          </span>
          <span className="text-[#FFAE00] text-3xl font-bold">
            {products.length}
          </span>
        </div>

        <button
          onClick={openModal}
          className="px-5 py-2 bg-[#FFAE00] text-white rounded-lg shadow hover:bg-[#e49c00] transition duration-300"
        >
          + Add Product
        </button>
      </div>

      {/* PRODUCT LIST TABLE */}
      <div className="bg-white rounded-2xl shadow border overflow-hidden">
        <div className="grid grid-cols-6 bg-gray-100 py-3 font-medium text-gray-700 text-center border-b">
          <div>S.No</div>
          <div>Name</div>
          <div>Category</div>
          <div>Price</div>
          <div>Weight</div>
          <div>Image</div>
        </div>

        <div className="min-h-[380px]">
          {products.map((p, i) => (
            <div
              key={i}
              className="grid grid-cols-6 py-3 text-center border-b hover:bg-gray-50 transition"
            >
              <div>{i + 1}</div>
              <div>{p.product_name}</div>
              <div>{p.category}</div>
              <div>₹{p.price}</div>
              <div>{p.weight}</div>
              <div>
                <img
                  src={p.imagePreview}
                  className="w-12 h-12 rounded object-cover mx-auto"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ADD PRODUCT MODAL */}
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
              className="bg-white w-[460px] p-7 rounded-2xl shadow-2xl"
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ type: "spring", stiffness: 120 }}
            >
              <h2 className="text-xl font-bold mb-4 text-gray-700">
                Add New Product
              </h2>

              <div className="space-y-4">
                {/* SHOP NAME */}
                <div>
                  <label className="text-gray-600 text-sm font-semibold">SHOP NAME</label>
                  <input
                    value={formData.shop_name}
                    readOnly
                    className="w-full border bg-gray-100 cursor-not-allowed rounded-lg px-3 py-2 mt-1"
                  />
                </div>

                {/* CATEGORY */}
                <input
                  name="category"
                  placeholder="Category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-3 py-2"
                />

                {/* PRODUCT NAME */}
                <input
                  name="product_name"
                  placeholder="Product Name"
                  value={formData.product_name}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-3 py-2"
                />

                {/* PRICE */}
                <input
                  name="price"
                  placeholder="Price"
                  value={formData.price}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-3 py-2"
                />

                {/* WEIGHT */}
                <input
                  name="weight"
                  placeholder="Weight"
                  value={formData.weight}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-3 py-2"
                />

                {/* DESCRIPTION */}
                <textarea
                  name="desc"
                  placeholder="Description"
                  value={formData.desc}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-3 py-2 h-20"
                />

                {/* FILE UPLOADER (BEAUTIFUL UI) */}
                <div className="mt-3">
                  <label className="text-sm font-semibold text-gray-600">
                    PRODUCT IMAGE
                  </label>

                  {/* UPLOAD BOX */}
                  <label
                    htmlFor="fileUpload"
                    className="
                      mt-2 w-full h-40 border-2 border-dashed 
                      border-gray-400 rounded-xl flex flex-col items-center justify-center 
                      cursor-pointer hover:border-[#FFAE00] hover:bg-[#FFF4D6] 
                      transition duration-300
                    "
                  >
                    {formData.imagePreview ? (
                      <img
                        src={formData.imagePreview}
                        className="w-full h-full object-cover rounded-xl"
                      />
                    ) : (
                      <div className="flex flex-col items-center">
                        <span className="text-gray-500 text-sm">
                          Click to upload product image
                        </span>
                        <span className="text-xs text-gray-400 mt-1">
                          PNG, JPG allowed
                        </span>
                      </div>
                    )}
                  </label>

                  {/* ACTUAL FILE INPUT */}
                  <input
                    id="fileUpload"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </div>
              </div>

              {/* BUTTONS */}
              <div className="flex justify-end gap-3 mt-6">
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
