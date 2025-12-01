import { unstable_ViewTransition as ViewTransition } from "react";
import { Post } from '@/components/constents'
import React from 'react'
import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";

export default function BlogPage({post}: {post: Post}) {
    const {slug} = post;
  return (
    <ViewTransition>
      <article className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex justify-between items-center mb-8">
          <Link
            href="/blog"
            className="text-blue-500 hover:underline"
          >
            ← Back to blog
          </Link>
        </div>
        <div className="space-y-8">
          <div>
            <div className="">
              <ViewTransition name={`date-${slug}`}>
                <time className="text-gray-600">
                  {post.date}
                </time>
              </ViewTransition>
              <div>
                <ViewTransition name={`title-${slug}`}>
                  <h1 className="text-5xl font-bold tracking-tight my-6 inline-block">
                    {post.title}
                  </h1>
                </ViewTransition>
              </div>
            </div>

            {/* Thumbnail */}
            <div className="flex items-center justify-start">
              <ViewTransition name={`thumb-${post.slug}`}>
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-[40vw] h-[40vh] object-cover"
                />
              </ViewTransition>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-gray-600">Posted by</h2>
            <ViewTransition name={`authors-${slug}`}>
              <div className="flex flex-wrap gap-4">
                {post?.authors.map((author, i) => {
                  return (
                    <div
                      key={author.handle}
                      className="flex items-center gap-2"
                    >
                      <ViewTransition
                        key={i}
                        name={`avatar-${slug}-${author.handle}`}
                      >
                        <Avatar className="h-8 w-8">
                          <img src={author.avatar} />
                        </Avatar>
                      </ViewTransition>
                      <div className="flex flex-col text-sm">
                        <span>{author.name}</span>
                        <span className="text-gray-600">
                          {author.handle}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </ViewTransition>
          </div>

          <ViewTransition update="none">
            <ul className="space-y-4">
              {post.features &&
                post.features.map((feature) => (
                  <li key={feature.title}>
                    <Link
                      href="#"
                      className="text-blue-500 hover:underline"
                    >
                      {feature.title}
                    </Link>
                    : {feature.description}
                  </li>
                ))}
            </ul>

            <div className="prose max-w-none mt-8 whitespace-pre-wrap line-he text-md/1.75">
              {post.content}
            </div>

            <>
              {"image" in post && post.image ? (
                <div className="mt-8">
                  {/* @ts-ignore */}
                  <img
                    src={post.image}
                    className="w-full"
                  />
                </div>
              ) : null}
            </>
          </ViewTransition>
        </div>
      </article>
    </ViewTransition>
  )
}
