import React, { useCallback } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, RTE, Select } from "..";
import appwriteService from "../../appwrite/config";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function PostForm({ post }) {
  const { register, handleSubmit, watch, setValue, control, getValues } = useForm({
    defaultValues: {
      title: post?.title || "",
      slug: post?.$id || "",
      content: post?.content || "",
      status: post?.status || "active",
    },
  });

  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.userData);

  const slugTransform = useCallback((value) => {
    if (!value) return "";
    return value
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9\s]+/g, "-")
      .replace(/\s+/g, "-");
  }, []);

  React.useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "title") {
        setValue("slug", slugTransform(value.title), { shouldValidate: true });
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, slugTransform, setValue]);

  const submit = async (data) => {
    try {
      let fileId;
      if (data.image && data.image[0]) {
        const uploadedFile = await appwriteService.uploadFile(data.image[0]);
        if (uploadedFile) fileId = uploadedFile.$id;
        if (post?.featuredImage) await appwriteService.deleteFile(post.featuredImage);
      }

      if (post) {
        const updatedPost = await appwriteService.updatePost(post.$id, {
          ...data,
          featuredImage: fileId || post.featuredImage,
        });
        if (updatedPost) navigate(`/post/${updatedPost.$id}`);
      } else {
        const newPost = await appwriteService.createPost({
          ...data,
          userId: userData.$id,
          featuredImage: fileId,
        });
        if (newPost) navigate(`/post/${newPost.$id}`);
      }
    } catch (error) {
      console.error("Error saving post:", error);
      alert("Failed to save post. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="flex flex-wrap gap-4">
      {/* Left: Title, Slug, Content */}
      <div className="w-full lg:w-2/3 space-y-4">
        <Input label="Title" placeholder="Enter title" {...register("title", { required: true })} />
        <Input
          label="Slug"
          placeholder="Auto-generated from title"
          {...register("slug", { required: true })}
          onInput={(e) => setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true })}
        />
        <RTE label="Content" name="content" control={control} defaultValue={getValues("content")} />
      </div>

      {/* Right: Featured Image, Status, Submit */}
      <div className="w-full lg:w-1/3 space-y-4">
        <Input
          label="Featured Image"
          type="file"
          accept="image/png, image/jpg, image/jpeg, image/gif"
          {...register("image", { required: !post })}
        />

        {/* Preview current image */}
        {post?.featuredImage && (
          <div className="w-full">
            <img
              src={appwriteService.getFilePreview(post.featuredImage)}
              alt={post.title}
              className="rounded-lg w-full object-cover"
            />
          </div>
        )}

        <Select label="Status" options={["active", "inactive"]} {...register("status", { required: true })} />

        <Button type="submit" className={`w-full ${post ? "bg-green-500 hover:bg-green-600" : "bg-blue-500 hover:bg-blue-600"}`}>
          {post ? "Update Post" : "Create Post"}
        </Button>
      </div>
    </form>
  );
}
