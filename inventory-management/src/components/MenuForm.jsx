import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import config from "../config";


const initialForm = {
  name: "",
  currency: "INR",
  price: "",
  category: "Coffee",
  description: "",
  image: null,
};

export default function MenuForm({ onMenuAdd, editingMenu, onCancelEdit }) {
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  const isEditing = Boolean(editingMenu);

  useEffect(() => {
    if (editingMenu) {
      setFormData({
        name: editingMenu.name ?? "",
        currency: editingMenu.currency ?? "INR",
        price: editingMenu.price ?? "",
        category: editingMenu.category ?? "Coffee",
        description: editingMenu.description ?? "",
        image: null,
      });
    } else {
      setFormData(initialForm);
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }, [editingMenu]);

  function handleChange(e) {
    const { name, value, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = new FormData();
    payload.append("name", formData.name);
    payload.append("currency", formData.currency);
    payload.append("price", formData.price);
    payload.append("category", formData.category);
    payload.append("description", formData.description);

    if (formData.image) {
      payload.append("image", formData.image);
    }

    const url = isEditing
      ? `${config.API_BASE_URL}/menu/${editingMenu._id}`
      : `${config.API_BASE_URL}/menu`;

    try {
      const res = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        body: payload,
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(
          result.message || result.error || "Failed to save menu",
        );
      }

      toast.success("Menu added successfully");
      setFormData(initialForm);
      fileInputRef.current.value = "";
      onMenuAdd();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-semibold text-[#2b1a12] mb-5">
          {isEditing ? "Edit Menu" : "Add New Menu"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block mt-2">Name:</label>
            <input
              name="name"
              type="text"
              placeholder="Americano"
              className="w-full border rounded-lg px-4 py-3"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block mt-2">Price:</label>
            <div className="flex gap-2">
              <select
                name="currency"
                className="border rounded-lg px-4 py-3"
                defaultValue="INR"
                value={formData.currency}
                onChange={handleChange}
              >
                <option>INR</option>
                <option>USD</option>
              </select>

              <input
                name="price"
                type="number"
                placeholder="50"
                className="w-full border rounded-lg px-4 py-3"
                value={formData.price}
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <label className="block mt-2">Category:</label>

            <select
              name="category"
              className="w-full border rounded-lg px-4 py-3"
              value={formData.category}
              onChange={handleChange}
            >
              <option>Coffee</option>
              <option>Tea</option>
              <option>Shakes</option>
            </select>
          </div>

          <div>
            <label className="block mt-2">Description:</label>
            <input
              name="description"
              type="text"
              placeholder="Hot Americano"
              className="w-full border rounded-lg px-4 py-3"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block mt-2">Image:</label>
            <input
              name="image"
              ref={fileInputRef}
              type="file"
              placeholder="add image"
              className="w-full border rounded-lg px-4 py-3"
              onChange={handleChange}
              accept="image/*"
            />
          </div>
        </div>

        <button
          type="submit"
          className="mt-5 rounded-lg bg-[#2b1a12] px-5 py-3 text-white disabled:opacity-50"
          disabled={loading}
        >
          {loading
            ? isEditing
              ? "Saving..."
              : "Adding..."
            : isEditing
              ? "Save Changes"
              : "Add Menu"}
        </button>

        {isEditing && (
          <button
            type="button"
            onClick={onCancelEdit}
            disabled={loading}
            className="ml-3 px-5 py-3 rounded-lg bg-gray-500 text-white"
          >
            Cancel
          </button>
        )}
      </form>
    </>
  );
}
