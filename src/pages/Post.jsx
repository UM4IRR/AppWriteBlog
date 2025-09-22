import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import appwriteService from "../appwrite/config";
import { Button, Container } from "../components";
import parse from "html-react-parser";
import { useSelector } from "react-redux";

export default function Post() {
  const [post, setPost] = useState(null);
  const [imageUrl, setImageUrl] = useState(""); // <- store the image URL
  const { slug } = useParams();
  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.userData);

  const isAuthor = post && userData ? post.userId === userData.$id : false;

  useEffect(() => {
    if (slug) {
      appwriteService.getPost(slug).then(async (post) => {
        if (post) {
          setPost(post);

          // Get the URL of the featured image
          if (post.featuredImage) {
            try {
              const url = await appwriteService.getFileUrl(post.featuredImage);
              setImageUrl(url);
            } catch (err) {
              console.error("Failed to get file URL:", err);
              setImageUrl(""); // fallback
            }
          }
        } else {
          navigate("/");
        }
      });
    } else {
      navigate("/");
    }
  }, [slug, navigate]);

  const deletePost = async () => {
    try {
      const status = await appwriteService.deletePost(post.$id);
      if (status) {
        if (post.featuredImage) await appwriteService.deleteFile(post.featuredImage);
        navigate("/");
      }
    } catch (error) {
      console.error("Failed to delete post:", error);
    }
  };

  if (!post) return null;

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <Container>
        <div className="max-w-4xl mx-auto bg-white shadow-md rounded-xl overflow-hidden">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={post.title}
              className="w-full h-80 object-cover"
            />
          ) : (
            <div className="w-full h-80 bg-gray-200 flex items-center justify-center text-gray-500">
              No Image
            </div>
          )}

          <div className="p-6 relative">
            {isAuthor && (
              <div className="absolute top-6 right-6 flex gap-2">
                <Link to={`/edit-post/${post.$id}`}>
                  <Button bgColor="bg-green-500">Edit</Button>
                </Link>
                <Button bgColor="bg-red-500" onClick={deletePost}>
                  Delete
                </Button>
              </div>
            )}

            <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
            <div className="prose max-w-none">{parse(post.content)}</div>
          </div>
        </div>
      </Container>
    </div>
  );
}
