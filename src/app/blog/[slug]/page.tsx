import { POSTS } from "@/components/constents";
import React from "react";
import BlogPage from "./blog-page";

export default async function page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = POSTS.find((item) => item.slug === slug);
  if (!post) {
    return <div>Post not found</div>;
  }
  return <BlogPage post={post}/>;
}

export function generateStaticParams() {
  return POSTS.map((post) => ({
    slug: post.slug,
  }));
}
