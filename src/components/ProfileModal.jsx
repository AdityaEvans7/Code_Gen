import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { toast } from "react-toastify";

const CLOUDINARY_UPLOAD_PRESET = "user-profile"; 
const CLOUDINARY_CLOUD_NAME = "dxm28212z"; 

const ProfileModal = ({ closeModal }) => {
  const { user, logout, updateUserProfile } = useAuth();
  const [displayName, setDisplayName] = useState(user?.displayName || "");
  const [photoURL, setPhotoURL] = useState(user?.photoURL || "");
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Logged out successfully!");
      closeModal();
    } catch (err) {
      console.error(err);
      toast.error("Logout failed");
    }
  };

  const handleImageUpload = async (file) => {
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

    try {
      setLoading(true);
      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
        { method: "POST", body: formData }
      );
      const data = await res.json();
      setPhotoURL(data.secure_url);
      toast.success("Image uploaded successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Image upload failed!");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      await updateUserProfile({ displayName, photoURL });
      toast.success("Profile updated successfully!");
      closeModal();
    } catch (err) {
      console.error(err);
      toast.error("Failed to update profile");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
      <div className="bg-[#141319] p-6 rounded-2xl w-[90%] max-w-md relative shadow-lg border border-gray-800">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">Your Profile</h2>

        <div className="flex flex-col items-center mb-6">
          <div className="w-28 h-28 rounded-full overflow-hidden border-0 bg-gradient-to-r from-orange-400 via-orange-600 to-orange-900 p-1 mb-3">
            <img
              src={photoURL || "/default-avatar.png"}
              alt="Profile"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <label className="cursor-pointer text-orange-400 px-2 py-2 rounded-lg hover:brightness-110 transition">
            {loading ? "Uploading..." : "Update Photo"}
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageUpload(e.target.files[0])}
              className="hidden"
            />
          </label>
        </div>

        <input
          type="text"
          placeholder="Your Name"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          className="w-full p-3 mb-4 rounded-lg bg-[#1f1f2f] text-white focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
        />

        <p className="text-gray-300 mb-6 text-center">{user?.email}</p>

        <div className="flex justify-between gap-3">
          <button
            onClick={handleSave}
            disabled={loading}
            className="flex-1 border-0 bg-gradient-to-r from-orange-400 via-orange-600 to-orange-900 hover:brightness-110 text-white py-2 rounded-lg transition"
          >
            {loading ? "Saving..." : "Save Changes"}
          </button>
          <button
            onClick={handleLogout}
            className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg transition"
          >
            Logout
          </button>
        </div>

        <button
          onClick={closeModal}
          className="absolute top-3 right-3 text-white text-2xl font-bold hover:text-red-500 transition"
        >
          &times;
        </button>
      </div>
    </div>
  );
};

export default ProfileModal;
