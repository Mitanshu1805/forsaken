import React, { useState, useEffect } from "react";

const Preference = () => {
  const [formData, setFormData] = useState({
    tp: 0,
    sl: 0,
    leverage: "",
    lotSize: "",
  });
  const [showModal, setShowModal] = useState(false);

  // ✅ Load saved preferences on mount
  useEffect(() => {
    const savedData = localStorage.getItem("userPreferences");
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);

  // ✅ Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Save preferences to localStorage
  const handleSave = () => {
    localStorage.setItem("userPreferences", JSON.stringify(formData));
    setShowModal(true);
    setTimeout(() => setShowModal(false), 1500);
    // alert("Preferences saved successfully!");
  };

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-semibold text-center mb-6">Preference</h2>

      <div className="space-y-4">
        {[
          { label: "TP", name: "tp" },
          { label: "SL", name: "sl" },
          { label: "Leverage", name: "leverage" },
          { label: "Lot Size", name: "lotSize" },
        ].map((field) => (
          <div
            key={field.name}
            className="flex items-center justify-between border-b pb-2"
          >
            <label
              htmlFor={field.name}
              className="text-gray-700 font-medium w-1/3"
            >
              {field.label}
            </label>
            <input
              type="text"
              id={field.name}
              name={field.name}
              value={formData[field.name as keyof typeof formData]}
              onChange={handleChange}
              className="w-2/3 border rounded-md p-2 text-black focus:outline-none focus:ring focus:ring-blue-200"
              placeholder={`Enter ${field.label}`}
            />
          </div>
        ))}
      </div>

      <button
        onClick={handleSave}
        className="mt-6 w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
      >
        Save
      </button>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50 transition">
          <div className="bg-white p-6 rounded-xl shadow-lg text-center animate-fadeIn">
            <h3 className="text-lg font-semibold text-green-600">
              ✅ Preferences Saved!
            </h3>
          </div>
        </div>
      )}
    </div>
  );
};

export default Preference;
