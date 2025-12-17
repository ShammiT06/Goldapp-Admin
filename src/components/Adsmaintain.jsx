import { useState } from "react";

export default function CardsPage() {
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    image: "",
    imagePreview: "",
  });

  const [cards, setCards] = useState([]); 
  const handleSubmit = () => {
    if (!formData.image) {
      alert("Please upload an image");
      return;
    }


    setCards([...cards, formData.imagePreview]);

    setShowForm(false);

    
    setFormData({
      image: "",
      imagePreview: "",
    });
  };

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

  return (
    <>
      <div className="flex w-full h-screen bg-white">

        <div className="flex-1 p-10">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-medium">Cards</h2>

            <button
              className="border border-orange-400 px-4 py-1 rounded text-orange-500"
              onClick={() => setShowForm(true)}
            >
              Add Card
            </button>
          </div>

  
          <div className="grid grid-cols-3 gap-10 mt-4">
            {cards.map((img, index) => (
              <div
                key={index}
                className="h-[160px] border rounded-xl overflow-hidden"
              >
                <img src={img} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-[350px]">
            <h2 className="text-lg font-bold mb-4">Add New Card</h2>

            <input
              type="file"
              accept="image/*"
              className="w-full border p-2 mb-4"
              onChange={handleImageChange}
            />

            {formData.imagePreview && (
              <img
                src={formData.imagePreview}
                className="w-full h-40 object-cover rounded mb-4"
              />
            )}

            <div className="flex justify-between">
              <button
                className="bg-gray-400 text-white px-4 py-2 rounded"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>

              <button
                className="bg-blue-600 text-white px-4 py-2 rounded"
                onClick={handleSubmit}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
