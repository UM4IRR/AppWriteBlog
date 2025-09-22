import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import appwriteService from "../appwrite/config";

function PostCard({ $id, title, featuredImage }) {
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    if (featuredImage) {
      appwriteService.getFileUrl(featuredImage)
        .then((url) => setImageUrl(url))
        .catch((err) => {
          console.error("Failed to get file URL:", err);
          setImageUrl(""); // fallback
        });
    }
  }, [featuredImage]);

  return (
    <Link to={`/post/${$id}`} className="group">
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200">
        <div className="w-full h-48 overflow-hidden">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            />
          ) : (
            <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-500">
              No Image
            </div>
          )}
        </div>
        <div className="p-4">
          <h2 className="text-lg font-semibold text-gray-800 truncate">{title}</h2>
        </div>
      </div>
    </Link>
  );
}

export default PostCard;
