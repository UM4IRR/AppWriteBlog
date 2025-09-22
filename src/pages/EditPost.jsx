import React, { useEffect, useState } from "react";
import { Container, PostForm } from "../components";
import appwriteService from "../appwrite/config";
import { useNavigate, useParams } from "react-router-dom";

function EditPost() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const { slug } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPost = async () => {
      if (!slug) return navigate("/");

      try {
        const data = await appwriteService.getPost(slug);
        if (data) setPost(data);
        else navigate("/"); // Redirect if post not found
      } catch (error) {
        console.error("Error fetching post:", error);
        navigate("/"); // Redirect on error
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [slug, navigate]);

  if (loading) {
    return (
      <div className="w-full py-16 text-center text-gray-500">
        Loading post details...
      </div>
    );
  }

  if (!post) {
    return null; // Could also show "Post not found" message
  }

  return (
    <div className="py-10 bg-gray-50 min-h-screen">
      <Container>
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Edit Post
        </h1>
        <PostForm post={post} />
      </Container>
    </div>
  );
}

export default EditPost;
